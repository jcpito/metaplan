/**
 * Archivo: metaplan.js
 * Propósito: Manejo dinámico de tarjetas tipo Metaplan mediante drag & drop
 * Extensión: Control de acceso para moderador y 7 usuarios con identificación
 * Autor original: Joachim (2016) | Documentado y ampliado por Julio César Pito Urbano
 * Última revisión: Abril 2025
 */

// Variables globales
window.__Const_Top = 120;
window.__z = 0;
window.__t = 0;
window.__l = 0;
window.__lvl = 0;
window.__d = 0;
window.__pointer = { x: 0, y: 0 };

// Control de acceso y almacenamiento
const USUARIOS_AUTORIZADOS = [
  { id: 'mod1', tipo: 'moderador' },
  { id: 'usr1', tipo: 'usuario' },
  { id: 'usr2', tipo: 'usuario' },
  { id: 'usr3', tipo: 'usuario' },
  { id: 'usr4', tipo: 'usuario' },
  { id: 'usr5', tipo: 'usuario' },
  { id: 'usr6', tipo: 'usuario' },
  { id: 'usr7', tipo: 'usuario' }
];

let usuarioActual = null;
let preguntasModerador = [];

function autenticarUsuario() {
  const id = prompt('Ingrese su identificador de usuario:');
  const user = USUARIOS_AUTORIZADOS.find(u => u.id === id);

  if (!user) {
    alert('Usuario no autorizado.');
    document.body.innerHTML = '<h1>Acceso denegado</h1>';
    return;
  }

  usuarioActual = user;
  alert(`Bienvenido ${user.tipo}: ${user.id}`);

  if (user.tipo === 'moderador') {
    for (let i = 0; i < 7; i++) {
      const pregunta = prompt(`Ingrese la pregunta ${i + 1}:`);
      if (pregunta) preguntasModerador.push(pregunta);
    }
    mostrarPreguntas();
  }
}

function mostrarPreguntas() {
  preguntasModerador.forEach((texto, index) => {
    const id = 'pregunta-' + (index + 1);
    const tarjeta = `<div id="${id}" class="post">
      <span class="tbar"/>
      <div class="content">${texto}</div>
      <ul class="childs"/>
      <div class="toggle"/>
    </div>`;
    $('#karten').append(tarjeta);
    addDragAndDropFunctions('#' + id);
  });
}

function guardarResultadoFinal() {
  if (usuarioActual.tipo !== 'moderador') {
    alert('Solo el moderador puede guardar el resultado.');
    return;
  }

  const resultado = [];
  $('#karten .post').each(function () {
    const texto = $(this).find('.content').html().replace(/<br>/g, '\n');
    resultado.push(texto);
  });

  const blob = new Blob([JSON.stringify(resultado, null, 2)], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'resultado_metaplan.json';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

$(document).ready(function () {
  autenticarUsuario();
  init();

  if (usuarioActual?.tipo === 'moderador') {
    const botonGuardar = $('<button>Guardar Resultado</button>');
    botonGuardar.on('click', guardarResultadoFinal);
    $('body').append(botonGuardar);
  }
});
