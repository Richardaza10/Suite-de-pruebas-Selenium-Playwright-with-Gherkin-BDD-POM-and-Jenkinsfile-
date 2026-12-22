from behave import given, when, then
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait
from utils.localizadores_login import LoginLocators


@given("que el usuario abre el modal de inicio de sesión")
def step_abrir_modal_login(context):
    context.driver.get("https://www.demoblaze.com/index.html")
    wait = WebDriverWait(context.driver, 10)
    wait.until(EC.element_to_be_clickable(LoginLocators.LOGIN_NAV)).click()
    wait.until(EC.visibility_of_element_located(LoginLocators.USERNAME_INPUT))


@when("el usuario ingresa su usuario y contraseña válidos")
def step_ingresar_credenciales_login(context):
    wait = WebDriverWait(context.driver, 10)
    usuario = getattr(context, "test_username", "Ricardo Daza Hernandez")
    clave = getattr(context, "test_password", "Password123")

    user_input = wait.until(EC.presence_of_element_located(LoginLocators.USERNAME_INPUT))
    user_input.clear()
    user_input.send_keys(usuario)

    pass_input = wait.until(EC.presence_of_element_located(LoginLocators.PASSWORD_INPUT))
    pass_input.clear()
    pass_input.send_keys(clave)

    wait.until(EC.element_to_be_clickable(LoginLocators.SUBMIT_BUTTON)).click()


@then("el usuario ve el mensaje de bienvenida con su nombre de usuario")
def step_validar_bienvenida_login(context):
    wait = WebDriverWait(context.driver, 10)
    usuario = getattr(context, "test_username", "test")

    welcome_el = wait.until(EC.visibility_of_element_located(LoginLocators.WELCOME_USER))
    wait.until(lambda d: usuario.lower() in welcome_el.text.lower())
    assert usuario.lower() in welcome_el.text.lower(), (
        f"Esperaba '{usuario}' en '{welcome_el.text}'"
    )
