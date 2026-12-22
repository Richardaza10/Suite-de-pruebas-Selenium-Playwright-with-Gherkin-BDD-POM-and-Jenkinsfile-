# language: es
Característica: Registro de usuario en DemoBlaze

  Escenario: Registro exitoso de un usuario
    Dado que la pagina abre el registro
    Cuando el usuario se registra
    Entonces el usuario ve el mensaje "Sign up successful."
