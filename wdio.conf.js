// Configuración de WebdriverIO: qué navegadores usar, dónde están las pruebas,
// cuánto esperar, qué informes generar y qué hacer antes/después de cada paso.

// Módulo de Node para trabajar con archivos (lo usamos para borrar una carpeta).
import fs from 'node:fs';

// Chrome y Edge pueden mostrar un aviso de "contraseña filtrada" ("Change your password")
// que tapa la página y bloquea los clics tras el login. Estas preferencias lo desactivan.
const prefs = {
    credentials_enable_service: false,
    'profile.password_manager_enabled': false,
    'profile.password_manager_leak_detection': false,
};

// Una "capability" por navegador: describe qué navegador abrir y con qué ajustes.
const browsers = {
    chrome: { browserName: 'chrome', 'goog:chromeOptions': { prefs } },
    edge: { browserName: 'MicrosoftEdge', 'ms:edgeOptions': { prefs } },
    firefox: { browserName: 'firefox' },
};

// Qué navegadores ejecutar. Se elige con la variable de entorno BROWSER (ej. BROWSER=chrome,firefox).
// Si no existe, se usan Chrome y Edge, que es lo que pide la tarea. split(',') convierte el texto en lista.
const selected = (process.env.BROWSER ?? 'chrome,edge').split(',');

export const config = {
    // 'local': el código de las pruebas corre en procesos de Node de esta máquina.
    runner: 'local',
    // Dónde están las pruebas: todos los archivos .feature de la carpeta features.
    specs: ['./features/**/*.feature'],
    // Convierte cada nombre elegido en su capability. Si el nombre no existe, avisa al empezar.
    capabilities: selected.map((name) => {
        if (!browsers[name]) throw new Error(`Unknown BROWSER "${name}". Use: ${Object.keys(browsers).join(', ')}`);
        return browsers[name];
    }),
    // Máximo de navegadores abiertos a la vez (2 archivos x 3 navegadores = 6).
    maxInstances: 6,

    // Dirección base de la tienda: así basta con browser.url('/').
    baseUrl: 'https://www.saucedemo.com',
    // WebdriverIO solo muestra avisos y errores propios, no cada detalle interno.
    logLevel: 'warn',
    // Excepciones: nuestro logger ('saucedemo') muestra INFO; geckodriver (Firefox) solo errores,
    // porque imprime avisos internos sin importancia.
    logLevels: { saucedemo: 'info', geckodriver: 'error' },
    // Tiempo máximo (ms) que se espera a un elemento o a que se cumpla una aserción: 10 segundos.
    waitforTimeout: 10000,

    // Las pruebas se escriben en Gherkin y las ejecuta Cucumber.
    framework: 'cucumber',
    cucumberOpts: {
        // Dónde están los step definitions (el código de cada frase).
        require: ['./features/step-definitions/*.js'],
        // Tiempo máximo de un paso completo (60 s), para que nada se quede colgado.
        timeout: 60000,
    },

    // Informes: 'spec' en la terminal y 'allure' para la web. Con estas opciones Allure
    // muestra los pasos Given/When/Then y no los comandos internos de WebdriverIO.
    reporters: [
        'spec',
        ['allure', { outputDir: 'allure-results', useCucumberStepReporter: true, disableWebdriverStepsReporting: true }],
    ],

    // Antes de empezar: borra los resultados anteriores para que el informe solo muestre esta ejecución.
    onPrepare: () => fs.rmSync('allure-results', { recursive: true, force: true }),
    // Después de cada paso: si falló, toma una captura. Allure la adjunta sola al paso.
    afterStep: async (step, scenario, result) => {
        if (!result.passed) await browser.takeScreenshot();
    },
    // Después de cada escenario: deja el navegador limpio para el siguiente.
    // SauceDemo guarda la sesión en una cookie y el carrito en localStorage.
    afterScenario: async () => {
        await browser.deleteCookies();
        await browser.execute(() => localStorage.clear());
    },
};
