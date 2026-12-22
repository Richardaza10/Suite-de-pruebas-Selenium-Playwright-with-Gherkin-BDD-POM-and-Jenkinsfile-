import { Page, Locator } from '@playwright/test';

export class SignUpPage {
  readonly page: Page;
  readonly signUpLink: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly signUpButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.signUpLink = page.getByRole('link', { name: 'Sign up' });
    this.usernameInput = page.getByRole('textbox', { name: 'Username:' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password:' });
    this.signUpButton = page.getByRole('button', { name: 'Sign up' });
  }

  // Método 1: abrir el modal de registro
  async open() {
    await this.signUpLink.click();
  }

  // Método 2: llenar el formulario, enviar, aceptar alerta y devolver el mensaje
  async register(username: string, password: string): Promise<string> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);

    const dialogPromise = this.page.waitForEvent('dialog');
    await this.signUpButton.click();

    const dialog = await dialogPromise;
    const message = dialog.message();
    await dialog.accept();

    return message;
  }
}
