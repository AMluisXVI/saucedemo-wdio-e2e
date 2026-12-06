// Step definitions de la compra: el código que se ejecuta para cada frase de checkout.feature.
// Los steps no tienen selectores: piden la acción a un page object y hacen las comprobaciones.
import { When, Then } from '@wdio/cucumber-framework';
import InventoryPage from '../../pages/inventory.page.js';
import CartPage from '../../pages/cart.page.js';
import CheckoutPage from '../../pages/checkout.page.js';

// "Añado X al carrito".
When('I add {string} to the cart', (product) => InventoryPage.addToCart(product));

// "Abro el carrito".
When('I open the cart', () => InventoryPage.openCart());

// Comprueba que hay EXACTAMENTE 1 producto y que se llama como el comprado.
// Se cuenta primero porque la página de productos usa el mismo selector y tiene 6:
// así la aserción espera a estar en la página correcta antes de mirar el nombre.
async function expectOnlyItem(itemNames, product) {
    await expect(itemNames).toBeElementsArrayOfSize(1);
    await expect(itemNames).toHaveText([product]);
}

// "El carrito debería contener X".
Then('the cart should contain {string}', (product) => expectOnlyItem(CartPage.itemNames, product));

// "El resumen del pedido debería contener X".
Then('the order summary should contain {string}', (product) => expectOnlyItem(CheckoutPage.summaryItemNames, product));

// "Paso al checkout".
When('I proceed to checkout', () => CartPage.checkout());

// "Lleno el formulario con nombre, apellido y código postal".
When('I fill in the checkout information with {string}, {string} and {string}', (firstName, lastName, postalCode) =>
    CheckoutPage.fillInformation(firstName, lastName, postalCode));

// "Termino la compra".
When('I finish the checkout', () => CheckoutPage.finish());

// "Debería ver el mensaje X" → comprobación final de la compra.
Then('I should see the message {string}', async (message) => {
    await expect(CheckoutPage.completeHeader).toHaveText(message);
});
