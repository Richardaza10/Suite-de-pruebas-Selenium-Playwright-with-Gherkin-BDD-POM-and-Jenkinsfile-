import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartLink: Locator;
  readonly cartRows: Locator;
  readonly totalPrice: Locator;
  readonly placerOrderButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartLink = page.getByRole('link', { name: 'Cart', exact: true });
    this.cartRows = page.locator('#tbodyid tr');
    this.totalPrice = page.locator('#totalp');
    this.placerOrderButton = page.getByRole('button', { name: 'Place Order' });
  }

  // Abre el carrito y espera a que cargue al menos una fila de producto
  async openCart() {
    await this.cartLink.click();
    await this.cartRows.first().waitFor({ state: 'visible' });
  }

  // Devuelve la lista de nombres de los productos en el carrito
  async getProductNames(): Promise<string[]> {
    const count = await this.cartRows.count();
    const names: string[] = [];

    for (let i = 0; i < count; i++) {
      // En cada fila (tr) de DemoBlaze, la segunda celda (td) nth(1) tiene el título
      const name = await this.cartRows.nth(i).locator('td').nth(1).innerText();
      names.push(name.trim());
    }

    return names;
  }

  // Devuelve el total numérico que muestra el carrito
  async getTotalAmount(): Promise<number> {
    await this.totalPrice.waitFor({ state: 'visible' });
    const text = await this.totalPrice.innerText();
    return Number(text.trim());
  }
  // abre el modal para realizar el pedido 
  async placeOrder(): Promise<void> {
    await this.placerOrderButton.click();
  }
}

