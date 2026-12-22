from selenium.webdriver.common.by import By


class LoginLocators:
    LOGIN_NAV = (By.ID, "login2")
    USERNAME_INPUT = (By.ID, "loginusername")
    PASSWORD_INPUT = (By.ID, "loginpassword")
    SUBMIT_BUTTON = (By.XPATH, "//button[@onclick='logIn()']")
    WELCOME_USER = (By.ID, "nameofuser")
