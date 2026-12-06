// Step definitions del login: el código que se ejecuta para cada frase de login.feature.
// {string} es un hueco que atrapa el texto entre comillas y lo pasa a la función.
import { Given, When, Then } from '@wdio/cucumber-framework';
import LoginPage from '../../pages/login.page.js';
import InventoryPage from '../../pages/inventory.page.js';

// "Estoy en la página de login" → abre la página.
Given('I am on the login page', () => LoginPage.open());

// "Entro como X con contraseña Y" → escribe los datos y pulsa Login.
When('I log in as {string} with password {string}', (username, password) => LoginPage.login(username, password));

// "El login debería salir bien" → dos comprobaciones: la URL es la del inventario
// Y el título dice "Products". Con una sola señal podría haber un falso positivo.
Then('the login should succeed', async () => {
    await expect(browser).toHaveUrl(expect.stringContaining('/inventory.html'));
    await expect(InventoryPage.title).toHaveText('Products');
});

// "El login debería fallar con este mensaje" → sale el mensaje exacto
// Y el usuario NO entró al inventario.
Then('the login should fail with {string}', async (message) => {
    await expect(LoginPage.errorMessage).toHaveText(message);
    await expect(browser).not.toHaveUrl(expect.stringContaining('/inventory.html'));
});
