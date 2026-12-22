import{Page,Locator} from '@playwright/test';

export class ProductPage{
    readonly page: Page;
    readonly addToCartButton: Locator;

    constructor(page: Page){
        this.page = page;
        this.addToCartButton = page.getByRole('link', { name: 'Add to cart' });
    }

    // Método 1: agregar el producto al carrito
    async addToCart(): Promise<string> {
    const dialogPromise = this.page.waitForEvent('dialog');
    await this.addToCartButton.click();

    const dialog = await dialogPromise;
    const message = dialog.message();
    await dialog.accept();
    return message;
    }

}