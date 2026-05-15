const form = document.getElementById("registroForm");
const resultado = document.getElementById("resultado");
const historial = document.getElementById("historial");
const storageKey = "registro-produccion-rural";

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
    `<strong>Cantidad:</strong> ${escapeHtml(datos.cantidad)} ${escapeHtml(datos.unidad)}`,
    `<strong>Dia:</strong> ${escapeHtml(datos.dia)}`,
    `<strong>Responsable:</strong> ${escapeHtml(datos.responsable)}`
  ].join("<br>");
}

function renderizarHistorial() {
  const registroGuardado = window.localStorage.getItem(storageKey);

  if (!registroGuardado) {
    historial.className = "message neutral";
    historial.innerHTML = "Aun no se ha guardado ningun registro validado en este navegador.";
    return;
  }

  try {
    const datos = JSON.parse(registroGuardado);
    const resumen = construirResumen(datos);
    const observaciones = datos.advertencias.length > 0
      ? `<br><br><strong>Observaciones:</strong><br>${datos.advertencias.map((mensaje) => `- ${escapeHtml(mensaje)}`).join("<br>")}`
      : "";

    historial.className = `message ${datos.estado === "exito" ? "exito" : "advertencia"}`;
    historial.innerHTML =
      `<strong>Guardado localmente:</strong> ${escapeHtml(datos.guardadoEn)}<br><br>${resumen}${observaciones}`;
  } catch (error) {
    historial.className = "message error";
    historial.innerHTML = "No fue posible leer el ultimo registro guardado. Puedes validar uno nuevo para reemplazarlo.";
  }
}

function guardarRegistro(datos, estado, advertencias) {
  const payload = {
    ...datos,
    estado,
    advertencias,
    guardadoEn: new Date().toLocaleString("es-CO")
  };

  window.localStorage.setItem(storageKey, JSON.stringify(payload));
  renderizarHistorial();
}

renderizarHistorial();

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
      "Cantidad no valida",
      "La cantidad debe ser un valor numerico para poder procesar el registro."
    );
    return;
  }

  if (cantidad <= 0) {
    mostrarMensaje(
      "error",
      "Cantidad invalida",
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
      "Fecha invalida",
      "El dia de registro no tiene un formato valido."
    );
    return;
  }

  if (fechaRegistro > hoy) {
    advertencias.push("La fecha esta en el futuro. Verifica si corresponde al dia correcto.");
  }

  if (cantidad >= 10000) {
    advertencias.push("La cantidad es inusualmente alta para un registro basico y conviene revisarla.");
  }

  if (producto.length < 3) {
    advertencias.push("El nombre del producto es muy corto y podria estar incompleto.");
  }

  const datos = {
    producto,
    cantidad: cantidadTexto,
    unidad,
    dia,
    responsable
  };

  const resumen = construirResumen(datos);

  if (advertencias.length > 0) {
    mostrarMensaje(
      "advertencia",
      "Registro valido con observaciones",
      `${advertencias.map((mensaje) => `- ${escapeHtml(mensaje)}`).join("<br>")}<br><br>${resumen}`
    );
    guardarRegistro(datos, "advertencia", advertencias);
    return;
  }

  mostrarMensaje(
    "exito",
    "Registro listo para reportar",
    `Todos los datos pasaron la validacion.<br><br>${resumen}`
  );
  guardarRegistro(datos, "exito", []);
});

form.addEventListener("reset", () => {
  window.setTimeout(() => {
    mostrarMensaje(
      "advertencia",
      "Formulario reiniciado",
      "Puedes ingresar un nuevo registro para volver a ejecutar el diagnostico."
    );
  }, 0);
});
