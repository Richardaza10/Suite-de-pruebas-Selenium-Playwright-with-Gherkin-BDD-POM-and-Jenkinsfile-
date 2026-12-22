import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
 
 
 
 
 test('Agregar un celular y un portátil al carrito', async ({ page }) => {
  // 1. Creamos los objetos de cada página
  const homePage = new HomePage(page);
  const productPage = new ProductPage(page);

  // 2. Ir a la página principal de DemoBlaze
  await page.goto('https://www.demoblaze.com/');

  //  Agrega el primer articulo celular
  await homePage.selectCategory('Phones');
  await homePage.selectProduct('Samsung galaxy s6');

  const msgPhone = await productPage.addToCart();
  expect(msgPhone).toContain('Product added');
 
  await homePage.goHome();

  // Agrega el segundo articulo laptop
  await homePage.selectCategory('Laptops');
  await homePage.selectProduct('Sony vaio i5');

  const msgLaptop = await productPage.addToCart();
  expect(msgLaptop).toContain('Product added');
  })
 