# Validador de Produccion Rural

Mini-solucion web desarrollada para la actividad de la semana 9 sobre pruebas, depuracion inicial y herramientas de diagnostico del entorno.

## Estructura del proyecto

```text
artefacto-diagnostico-web/
├── README.md
├── DOCUMENTACION_APARTE.md
├── REFLEXION_FINAL.md
├── index.html
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Como ejecutar

1. Abrir la carpeta `artefacto-diagnostico-web` en VS Code.
2. Ejecutar `index.html` en un navegador.
3. Opcionalmente usar Live Server para ver los cambios en tiempo real.

## Funcionalidades implementadas

- Formulario para registrar producto, cantidad, unidad de medida, dia y responsable.
- Validacion de campos vacios.
- Conversion y validacion numerica de la cantidad.
- Bloqueo de cantidades menores o iguales a cero.
- Advertencias cuando la cantidad es inusual, la fecha esta en el futuro o el nombre del producto parece incompleto.
- Mensajes visuales de error, advertencia y exito.
- Resumen final del registro cuando los datos son validos.
- Guardado local del ultimo registro validado para conservar el diagnostico al recargar la pagina.

## Pruebas realizadas

- Caso 1: formulario vacio.
  Resultado esperado: mensaje de error por campos obligatorios.
- Caso 2: cantidad con valor negativo.
  Resultado esperado: mensaje de error por cantidad invalida.
- Caso 3: cantidad con texto no numerico.
  Resultado esperado: mensaje de error por formato numerico.
- Caso 4: cantidad muy alta, por ejemplo `15000`.
  Resultado esperado: advertencia por cifra inusual.
- Caso 5: registro completo con datos coherentes.
  Resultado esperado: mensaje de exito con resumen del registro.
- Caso 6: validar un registro correcto y recargar la pagina.
  Resultado esperado: el panel `Ultimo registro validado` debe conservar la informacion almacenada en el navegador.

## Revision en navegador

- Abrir la consola con `F12` o `Ctrl + Shift + I`.
- Validar varios escenarios y comprobar que no aparezcan errores en rojo.

## Documentacion adicional

- [Documentacion de la mejora](./DOCUMENTACION_APARTE.md)
- [Reflexion final de 250 palabras](./REFLEXION_FINAL.md)
