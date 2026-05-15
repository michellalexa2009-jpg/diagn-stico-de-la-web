# Validador de Producción Rural

Mini-solución web desarrollada para la actividad de la semana 9 sobre pruebas, depuración inicial y herramientas de diagnóstico del entorno.

## Estructura del proyecto

```text
artefacto-diagnostico-web/
├── README.md
├── index.html
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Cómo ejecutar

1. Abrir la carpeta `artefacto-diagnostico-web` en VS Code.
2. Ejecutar `index.html` en un navegador.
3. Opcionalmente usar Live Server para ver los cambios en tiempo real.

## Funcionalidades implementadas

- Formulario para registrar producto, cantidad, unidad de medida, día y responsable.
- Validación de campos vacíos.
- Conversión y validación numérica de la cantidad.
- Bloqueo de cantidades menores o iguales a cero.
- Advertencias cuando la cantidad es inusual, la fecha está en el futuro o el nombre del producto parece incompleto.
- Mensajes visuales de error, advertencia y éxito.
- Resumen final del registro cuando los datos son válidos.

## Pruebas realizadas

- Caso 1: formulario vacío.
  Resultado esperado: mensaje de error por campos obligatorios.
- Caso 2: cantidad con valor negativo.
  Resultado esperado: mensaje de error por cantidad inválida.
- Caso 3: cantidad con texto no numérico.
  Resultado esperado: mensaje de error por formato numérico.
- Caso 4: cantidad muy alta, por ejemplo `15000`.
  Resultado esperado: advertencia por cifra inusual.
- Caso 5: registro completo con datos coherentes.
  Resultado esperado: mensaje de éxito con resumen del registro.

## Revisión en navegador

- Abrir la consola con `F12` o `Ctrl + Shift + I`.
- Validar varios escenarios y comprobar que no aparezcan errores en rojo.

## Reflexión final

**¿Qué error fue más difícil de detectar durante el desarrollo?**  
El más delicado fue diferenciar entre un error real y una advertencia, porque algunos datos pueden ser válidos aunque merezcan revisión.

**¿Qué herramienta te ayudó más a revisar el funcionamiento del proyecto?**  
La consola del navegador fue la herramienta más útil porque permite detectar fallos de JavaScript de forma inmediata.

**¿Por qué es importante validar los datos antes de procesarlos?**  
Porque evita guardar información incorrecta, reduce errores en reportes y mejora la confiabilidad del sistema.

**¿Qué diferencia encontraste entre un error visible y un error lógico?**  
El error visible se nota en la interfaz o en la consola, mientras que el error lógico ocurre cuando el sistema funciona pero entrega un resultado incorrecto.

**¿Cómo podrías mejorar este artefacto en una siguiente versión?**  
Agregaría almacenamiento local, historial de registros y validaciones más específicas según el tipo de producto y unidad.

**¿Cómo se relaciona esta actividad con la creación de páginas web reales?**  
Se relaciona directamente porque en proyectos reales también es necesario validar formularios, prevenir datos incorrectos y documentar cómo funciona la solución.
