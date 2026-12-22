import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly loginLink: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly welcomeText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginLink = page.getByRole('link', { name: 'Log in' });
    this.usernameInput = page.locator('input[id="loginusername"]');
    this.passwordInput = page.locator('input[id="loginpassword"]');
    this.loginButton = page.getByRole('button', { name: 'Log in' });
    this.welcomeText = page.locator('#nameofuser');
  }

  // Método 1: abrir el modal de login y esperar que esté listo
  async open() {
    await this.loginLink.click();
    await this.usernameInput.waitFor({ state: 'visible' });
  }

  // Método 2: flujo positivo (espera sesión iniciada)
  async login(loginusername: string, loginpassword: string): Promise<string> {
    await this.usernameInput.fill(loginusername);
    await this.passwordInput.fill(loginpassword);
    await this.loginButton.click();
    await this.welcomeText.waitFor({ state: 'visible' });

    return await this.welcomeText.innerText();
  }

  // Método 3: flujo negativo (captura y acepta el alert sin esperar #nameofuser)
  async loginExpectingAlert(loginusername: string, loginpassword: string): Promise<string> {
    await this.usernameInput.fill(loginusername);
    await this.passwordInput.fill(loginpassword);

    const dialogPromise = this.page.waitForEvent('dialog');
    await this.loginButton.click();

    const dialog = await dialogPromise;
    const message = dialog.message();
    await dialog.accept();

    return message;
  }
}
