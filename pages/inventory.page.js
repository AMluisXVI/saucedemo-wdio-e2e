// Page object de la página de productos (inventario).
import { log } from '../support/logger.js';

class InventoryPage {
    // Título de la página ("Products").
    get title() { return $('[data-test="title"]'); }
    // Todas las tarjetas de producto ($$ devuelve todos los elementos que coinciden).
    get items() { return $$('[data-test="inventory-item"]'); }
    // Icono del carrito, arriba a la derecha.
    get cartLink() { return $('[data-test="shopping-cart-link"]'); }

    // Añade al carrito el producto con ese nombre visible (ej. "Sauce Labs Backpack").
    async addToCart(productName) {
        log.info(`Adding "${productName}" to the cart`);
        // Espera a que la página cargue; $$ no espera por sí solo.
        await this.title.waitForDisplayed();
        // Recorre las tarjetas y se queda con la que tiene ese nombre.
        const item = await this.items.find(
            async (el) => (await el.$('[data-test="inventory-item-name"]').getText()) === productName,
        );
        // Si no existe, falla con un mensaje claro en vez de un error genérico.
        if (!item) throw new Error(`Product "${productName}" not found on the inventory page`);
        // Pulsa el botón "Add to cart" de ESA tarjeta. ^= significa "empieza por".
        await item.$('button[data-test^="add-to-cart"]').click();
    }

    // Abre el carrito.
    async openCart() {
        log.info('Opening the cart');
        await this.cartLink.click();
    }
}

export default new InventoryPage();
