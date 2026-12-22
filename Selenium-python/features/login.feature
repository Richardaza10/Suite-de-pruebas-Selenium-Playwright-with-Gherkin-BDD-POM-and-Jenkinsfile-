# language: es
Característica: Inicio de sesión en DemoBlaze

  Escenario: Inicio de sesión exitoso con credenciales válidas
    Dado que el usuario abre el modal de inicio de sesión
    Cuando el usuario ingresa su usuario y contraseña válidos
    Entonces el usuario ve el mensaje de bienvenida con su nombre de usuario
