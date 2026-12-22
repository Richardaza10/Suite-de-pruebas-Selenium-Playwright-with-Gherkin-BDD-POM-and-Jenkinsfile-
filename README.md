# Reto 2 - Automatización Web DemoBlaze (Selenium + Playwright + Jenkins)

Monorepo de pruebas automatizadas end-to-end sobre **DemoBlaze**, orquestado mediante un pipeline declarativo de **Jenkins** (`Jenkinsfile`) con consolidación de reportes en formato **JUnit XML**.

## Estructura del repositorio

```text
Reto 2/
├── docs/
│   └── build-green.png   # Evidencia de ejecución exitosa en Jenkins
├── Jenkinsfile                     # Pipeline declarativo CI/CD
├── .gitignore
├── README.md
├── Selenium-python/                # Pruebas funcionales con Behave (BDD/Gherkin) y Selenium
│   ├── features/
│   ├── requirements.txt
│   └── .venv/                      # Entorno virtual local (ignorado en Git)
└── PlayWright-Ts/                  # Pruebas E2E con Playwright y TypeScript
    ├── tests/
    │   ├── addToCard.spec.ts
    │   └── purchase.spec.ts
    ├── package.json
    └── package-lock.json
```

## Cobertura de pruebas
Selenium + Behave (Selenium-python): flujos de registro e inicio de sesión.
Playwright + TypeScript (PlayWright-Ts): agregar productos al carrito (addToCard.spec.ts) y flujo de compra (purchase.spec.ts).

## Pipeline en Jenkins (Jenkinsfile)

El pipeline ejecuta dos etapas secuenciales y publica los resultados en post.always mediante junit:

Selenium - Behave (Registro y Login): ejecuta Behave y exporta XML en Selenium-python/reports/selenium/*.xml.
Playwright - TS (Carrito y Compra): instala dependencias con npm ci y corre los specs seleccionados en Chromium y Firefox, exportando XML en PlayWright-Ts/reports/playwright/*.xml.

## Ejecución local de pruebas
### 1. Selenium + Behave
cd "Selenium-python"
python -m venv .venv
.\.venv\Scripts\pip install -r requirements.txt
.\.venv\Scripts\python.exe -m behave --junit --junit-directory reports/selenium
### 2. Playwright + TypeScript
cd "PlayWright-Ts"
npm ci
npx playwright test tests/addToCard.spec.ts tests/purchase.spec.ts --project=chr