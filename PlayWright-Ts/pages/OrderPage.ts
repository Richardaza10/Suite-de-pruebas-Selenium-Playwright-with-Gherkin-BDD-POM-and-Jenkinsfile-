import{Page, Locator} from '@playwright/test';

export class OrderPage{
    readonly page: Page;
    readonly nameInput: Locator;
    readonly countryInput: Locator;
    readonly cityInput: Locator
    readonly creditCardInput: Locator;
    readonly monthInput: Locator;
    readonly yearInput: Locator;
    readonly purchaseButton: Locator;
    readonly confirmationTitle: Locator;
    readonly okButton: Locator;

    constructor(page: Page){
        //localizadores de los campos del modal de pedido
        this.page = page;
        this.nameInput = page.locator('#name');
        this.countryInput = page.locator('#country');
        this.cityInput = page.locator('#city');
        this.creditCardInput = page.locator('#card');
        this.monthInput = page.locator('#month');
        this.yearInput = page.locator('#year');
        // Botón de compra en el modal de pedido
        this.purchaseButton = page.getByRole('button', { name: 'Purchase' });
        // Localizador del título de confirmación
        this.confirmationTitle = page.getByRole('heading', { name: 'Thank you for your purchase!' });
        // Botón OK en el modal de confirmación
        this.okButton = page.getByRole('button', { name: 'OK' });

    }

    //flujo 6 : diligenciar formulario 

    async fillOrderForm(
        name: string, 
        country: string, 
        city: string, 
        creditCard: string, 
        month: string, 
        year: string
    ) {
        await this.nameInput.waitFor({ state: 'visible' });
        await this.nameInput.fill(name);
        await this.countryInput.fill(country);
        await this.cityInput.fill(city);
        await this.creditCardInput.fill(creditCard);
        await this.monthInput.fill(month);
        await this.yearInput.fill(year);
    }
        //flujo 7 hacer click en purcharse y cerrar modal de confirmacion
        async clickPurchaseButton() {
        await this.purchaseButton.waitFor({ state: 'visible' });
        await this.purchaseButton.click();
        
    }
    //flujo 7 cerrar modal de confirmacion
        async closeConfirmation(){
        await this.confirmationTitle.waitFor({ state: 'visible' });
        await this.okButton.click();
        }

}