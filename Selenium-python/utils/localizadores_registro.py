from selenium.webdriver.common.by import By


class RegistrationLocators:
    SIGNUP_NAV = (By.ID, "signin2")
    USERNAME_INPUT = (By.ID, "sign-username")
    PASSWORD_INPUT = (By.ID, "sign-password")
    SUBMIT_BUTTON = (By.XPATH, "//button[@onclick='register()']")
