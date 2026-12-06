// Page object del checkout. Agrupa sus tres pantallas: formulario, resumen y confirmación.
import { log } from '../support/logger.js';

class CheckoutPage {
    // Pantalla 1: formulario con los datos del comprador.
    get firstNameInput() { return $('[data-test="firstName"]'); }
    get lastNameInput() { return $('[data-test="lastName"]'); }
    get postalCodeInput() { return $('[data-test="postalCode"]'); }
    get continueButton() { return $('[data-test="continue"]'); }
    // Pantalla 2: resumen del pedido (productos y botón Finish).
    get summaryItemNames() { return $$('[data-test="inventory-item-name"]'); }
    get finishButton() { return $('[data-test="finish"]'); }
    // Pantalla 3: confirmación ("Thank you for your order!").
    get completeHeader() { return $('[data-test="complete-header"]'); }

    // Llena el formulario y pulsa Continue (pasa al resumen).
    async fillInformation(firstName, lastName, postalCode) {
        log.info(`Filling checkout information: ${firstName} ${lastName}, ${postalCode}`);
        await this.firstNameInput.setValue(firstName);
        await this.lastNameInput.setValue(lastName);
        await this.postalCodeInput.setValue(postalCode);
        await this.continueButton.click();
    }

    // Pulsa Finish para terminar la compra.
    async finish() {
        log.info('Finishing checkout');
        await this.finishButton.click();
    }
}

export default new CheckoutPage();
