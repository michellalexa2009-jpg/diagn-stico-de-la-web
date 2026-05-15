const form = document.getElementById("registroForm");
const resultado = document.getElementById("resultado");

function escapeHtml(texto) {
  const reemplazos = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  };

  return String(texto).replace(/[&<>\"']/g, (caracter) => reemplazos[caracter]);
}

function mostrarMensaje(tipo, titulo, detalles) {
  resultado.className = `message ${tipo}`;
  resultado.innerHTML = `<strong>${titulo}</strong><br>${detalles}`;
}

function construirResumen(datos) {
  return [
    `<strong>Producto:</strong> ${escapeHtml(datos.producto)}`,
    `<strong>Cantidad:</strong> ${datos.cantidad} ${escapeHtml(datos.unidad)}`,
    `<strong>Día:</strong> ${escapeHtml(datos.dia)}`,
    `<strong>Responsable:</strong> ${escapeHtml(datos.responsable)}`
  ].join("<br>");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const producto = document.getElementById("producto").value.trim();
  const cantidadTexto = document.getElementById("cantidad").value.trim();
  const unidad = document.getElementById("unidad").value.trim();
  const dia = document.getElementById("dia").value.trim();
  const responsable = document.getElementById("responsable").value.trim();

  if (!producto || !cantidadTexto || !unidad || !dia || !responsable) {
    mostrarMensaje(
      "error",
      "Faltan datos obligatorios",
      "Todos los campos deben completarse antes de validar el registro."
    );
    return;
  }

  const cantidad = Number(cantidadTexto);
  if (Number.isNaN(cantidad)) {
    mostrarMensaje(
      "error",
      "Cantidad no válida",
      "La cantidad debe ser un valor numérico para poder procesar el registro."
    );
    return;
  }

  if (cantidad <= 0) {
    mostrarMensaje(
      "error",
      "Cantidad inválida",
      "La cantidad debe ser mayor que cero. Los valores negativos o nulos no son aceptados."
    );
    return;
  }

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const fechaRegistro = new Date(`${dia}T00:00:00`);
  const esFechaValida = !Number.isNaN(fechaRegistro.getTime());
  const advertencias = [];

  if (!esFechaValida) {
    mostrarMensaje(
      "error",
      "Fecha inválida",
      "El día de registro no tiene un formato válido."
    );
    return;
  }

  if (fechaRegistro > hoy) {
    advertencias.push("La fecha está en el futuro. Verifica si corresponde al día correcto.");
  }

  if (cantidad >= 10000) {
    advertencias.push("La cantidad es inusualmente alta para un registro básico y conviene revisarla.");
  }

  if (producto.length < 3) {
    advertencias.push("El nombre del producto es muy corto y podría estar incompleto.");
  }

  const datos = { producto, cantidad, unidad, dia, responsable };
  const resumen = construirResumen(datos);

  if (advertencias.length > 0) {
    mostrarMensaje(
      "advertencia",
      "Registro válido con observaciones",
      `${advertencias.map((mensaje) => `- ${escapeHtml(mensaje)}`).join("<br>")}<br><br>${resumen}`
    );
    return;
  }

  mostrarMensaje(
    "exito",
    "Registro listo para reportar",
    `Todos los datos pasaron la validación.<br><br>${resumen}`
  );
});

form.addEventListener("reset", () => {
  window.setTimeout(() => {
    mostrarMensaje(
      "advertencia",
      "Formulario reiniciado",
      "Puedes ingresar un nuevo registro para volver a ejecutar el diagnóstico."
    );
  }, 0);
});
