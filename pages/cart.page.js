// Page object del carrito.
import { log } from '../support/logger.js';

class CartPage {
    // Nombres de los productos que hay en el carrito.
    get itemNames() { return $$('[data-test="inventory-item-name"]'); }
    // Botón "Checkout" para pasar a pagar.
    get checkoutButton() { return $('[data-test="checkout"]'); }

    // Pasa al checkout.
    async checkout() {
        log.info('Proceeding to checkout');
        await this.checkoutButton.click();
    }
}

export default new CartPage();
