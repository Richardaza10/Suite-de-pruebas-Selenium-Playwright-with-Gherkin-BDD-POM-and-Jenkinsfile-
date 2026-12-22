import time
from behave import given, when, then
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait
from utils.localizadores_registro import RegistrationLocators


@given("que la pagina abre el registro")
def step_abrir_registro(context):
    context.driver.get("https://www.demoblaze.com/index.html")
    wait = WebDriverWait(context.driver, 10)
    wait.until(EC.element_to_be_clickable(RegistrationLocators.SIGNUP_NAV)).click()
    wait.until(EC.visibility_of_element_located(RegistrationLocators.USERNAME_INPUT))


@when("el usuario se registra")
def step_registrar_usuario(context):
    wait = WebDriverWait(context.driver, 10)
    random_suffix = int(time.time())

    username_input = wait.until(EC.presence_of_element_located(RegistrationLocators.USERNAME_INPUT))
    username_input.clear()
    username_input.send_keys(f"richardaza+{random_suffix}@mail.com")

    password_input = wait.until(EC.presence_of_element_located(RegistrationLocators.PASSWORD_INPUT))
    password_input.clear()
    password_input.send_keys("password123")

    wait.until(EC.element_to_be_clickable(RegistrationLocators.SUBMIT_BUTTON)).click()

    alert = wait.until(EC.alert_is_present())
    context.alert_text = alert.text
    alert.accept()


@then('el usuario ve el mensaje "{mensaje_esperado}"')
def step_validar_registro(context, mensaje_esperado):
    assert context.alert_text == mensaje_esperado, (
        f"Esperaba '{mensaje_esperado}', pero llego '{context.alert_text}'"
    )
