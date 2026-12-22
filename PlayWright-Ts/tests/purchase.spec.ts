import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { OrderPage } from '../pages/OrderPage';

test('Flujo 7: Diligenciar formulario de pedido y confirmar', async ({ page }) => {
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const orderPage = new OrderPage(page);
    
    await page.goto('https://www.demoblaze.com/');
    
    // Precondición: agregar los 2 productos 
    await homePage.selectCategory('Phones');
    await homePage.selectProduct('Samsung galaxy s6');
    await productPage.addToCart();
    
    await homePage.goHome();
    await homePage.selectCategory('Laptops');
    await homePage.selectProduct('Sony vaio i5');
    await productPage.addToCart();
    
    // Acción y validación del flujo 6 y 7: diligenciar formulario de pedido y confirmar
    await cartPage.openCart();
    await cartPage.placeOrder();
    
    // Diligenciar el formulario de pedido
    await orderPage.fillOrderForm(
        'Ricardo Daza Hernandez',
        'Colombia',
        'Bogotá',
        '1234 5678 9012 3456',
        '12',
        '2026'
      );
      // 7. Finalizar la compra y validar que aparecerá el mensaje de confirmación.
      await orderPage.clickPurchaseButton();
      await expect(orderPage.confirmationTitle).toBeVisible();
      await orderPage.closeConfirmation();
    });