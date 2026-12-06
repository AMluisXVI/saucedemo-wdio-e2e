// Page object de la página de login: dónde está cada elemento y qué se puede hacer en ella.
import { log } from '../support/logger.js';

class LoginPage {
    // Selectores CSS. Son "getters": el elemento se busca en la página cada vez que se usa,
    // así nunca apuntamos a un elemento viejo.
    get usernameInput() { return $('[data-test="username"]'); }
    get passwordInput() { return $('[data-test="password"]'); }
    get loginButton() { return $('[data-test="login-button"]'); }
    get errorMessage() { return $('[data-test="error"]'); }

    // Abre la página de login ('/' se suma a la baseUrl de wdio.conf.js).
    async open() {
        log.info('Opening login page');
        await browser.url('/');
    }

    // Escribe usuario y contraseña y pulsa el botón Login.
    async login(username, password) {
        log.info(`Logging in as "${username}"`);
        await this.usernameInput.setValue(username);
        await this.passwordInput.setValue(password);
        await this.loginButton.click();
    }
}

// Exporta una sola instancia ya creada (patrón Singleton): todos los steps usan la misma.
export default new LoginPage();
