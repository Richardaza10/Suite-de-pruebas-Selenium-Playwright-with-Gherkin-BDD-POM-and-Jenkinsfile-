pipeline {
    agent any

    stages {
        stage('Selenium - Behave (Registro y Login)') {
            steps {
                dir('Selenium-python') {
                    bat '''
                        .venv\\Scripts\\python.exe -m behave --junit --junit-directory reports/selenium
                    '''
                }
            }
        }

        stage('Playwright - TS (Carrito y Compra)') {
            steps {
                dir('PlayWright-Ts') {
                    bat '''
                        call npm ci
                        if not exist reports\\playwright mkdir reports\\playwright
                        npx playwright test tests/addToCard.spec.ts tests/purchase.spec.ts --project=chromium --project=firefox --reporter=junit > reports\\playwright\\results.xml
                    '''
                }
            }
        }
    }

    post {
        always {
            junit allowEmptyResults: true, testResults: 'Selenium-python/reports/selenium/*.xml, PlayWright-Ts/reports/playwright/*.xml'
        }
    }
}
