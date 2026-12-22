import{ Page,Locator } from '@playwright/test';

export class HomePage{
    readonly page: Page;
    readonly homeLink: Locator;
    readonly phonesCategory: Locator;
    readonly laptopsCategory: Locator;



    constructor(page: Page){
        this.page = page;
        this.homeLink = page.getByRole('link', { name: 'Home' });
        this.phonesCategory = page.getByRole('link', { name: 'Phones' });
        this.laptopsCategory = page.getByRole('link', { name: 'Laptops' });
    }

   // Método 1: volver a la página principal
  async goHome() {
    await this.homeLink.click();
  }

  // Método 2: filtrar por categoría (ej. 'Phones' o 'Laptops')
  async selectCategory(category: 'Phones' | 'Laptops') {
    if (category === 'Phones') {
      await this.phonesCategory.click();
    } else {
      await this.laptopsCategory.click();
    }
  }

  // Método 3: hacer clic en el producto por su nombre
  async selectProduct(productName: string) {
    const productLink = this.page.getByRole('link', { name: productName }).first();
    await productLink.waitFor({ state: 'visible' });
    await productLink.click();
  }
}





