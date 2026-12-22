# Suite E2E DemoBlaze - Playwright + POM + Allure

Suite de pruebas automatizadas E2E sobre [DemoBlaze](https://www.demoblaze.com/) aplicando el patrón Page Object Model (POM), generación de datos aleatorios para el registro y reportes con Allure.

## Estructura
- `pages/`: Page Objects (`HomePage`, `ProductPage`, `CartPage`, `OrderPage`, `LoginPage`, `SignUpPage`).
- `helpers/helpersTestData.ts`: Generador de usuarios aleatorios (`buildRandomUser`).
- `tests/`: 5 tests en total (casos positivos y 1 negativo). *El archivo `TotalTest.spec.ts` se conserva como respaldo en donde estan todos los test y están excluido mediante su nombre con .bak

- AddtoCard- El flujo de pruebas para agregar productos al carrito de compras.
- LoginPositivo-negativo- EL flujo de pruebas para un caso positivo de login y caso de prueba para un caso negativo con usuario y contraseña incorrectos.
- purchase-El siguiente caso de prueba lleva como objetivo la seleccion de productos la validacion en el carrito y el llenado del formulario esperando como respuesta la validacion de la compra.
- signup-aleatorios- Aqui diseñamos el caso de prueba para poder probar los 100 usuarios con una programcion de usuarios aleatorios.

## Ejecución
1. Instalar dependencias:
   ```bash
   npm install
   npx playwright install chromium
