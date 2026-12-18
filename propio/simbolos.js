// Puntos propios: los equipamientos son un círculo de color opaco con borde oscuro fino, igual que en las láminas.
// Los barrios del evento de 2026 conservan el anillo (relleno al 60 %, borde del mismo color y centro opaco).
const FORMAS = {
  circle: '<circle cx="12" cy="12" r="8"/>',
  square: '<rect x="4.5" y="4.5" width="15" height="15"/>',
  triangle: '<path d="M12 3.2 20.6 19.2H3.4Z"/>',
  diamond: '<path d="M12 2.8 21.2 12 12 21.2 2.8 12Z"/>',
  star: '<path d="M12 2 14.5 8.5 21.5 8.9 16.1 13.3 17.9 20.1 12 16.3 6.1 20.1 7.9 13.3 2.5 8.9 9.5 8.5Z"/>',
  pentagon: '<path d="M12 2.8 20.7 9.2 17.4 19.4 6.6 19.4 3.3 9.2Z"/>',
  cross: '<path d="M9 3.5h6v5.5h5.5v6H15v5.5H9V15H3.5V9H9Z"/>'
};

function svgSimbolo(forma, color, t, plano) {
  const f = FORMAS[forma] || FORMAS.circle;
  if (plano) return '<svg class="marca" viewBox="0 0 24 24" width="' + t + '" height="' + t + '" aria-hidden="true" focusable="false">' +
    '<g fill="' + color + '" stroke="#1A1A1A" stroke-width="2.2">' + f + '</g></svg>';
  return '<svg class="marca" viewBox="0 0 24 24" width="' + t + '" height="' + t + '" aria-hidden="true" focusable="false">' +
    '<g fill="none" stroke="#14232A" stroke-width="3.6" stroke-linejoin="round">' + f + '</g>' +
    '<g fill="' + color + '" fill-opacity=".6" stroke="' + color + '" stroke-width="1.8" stroke-linejoin="round">' + f + '</g>' +
    '<g fill="' + color + '" transform="translate(12 12) scale(.36) translate(-12 -12)">' + f + '</g></svg>';
}

function claseSimbolo(capa, clase) {
  const s = DATOS.simbolos[capa];
  return s.clases[clase] || s.clases['*'] || ['circle', '#14232A', 16];
}

function marcadorPropio(feature, latlng, capa, pane) {
  const s = DATOS.simbolos[capa];
  const [forma, color, t] = claseSimbolo(capa, s.campo ? feature.properties[s.campo] : '*');
  const p = feature.properties;
  const m = L.marker(latlng, {
    pane: pane,
    title: p.nombre || p.barrio || '',
    alt: p.nombre || p.barrio || '',
    icon: L.divIcon({className: 'punto-propio', iconSize: [t, t], html: svgSimbolo(forma, color, t, capa !== 'barrios_2026')})
  });
  m.setStyle = function () { return m; };      // el resalte de Qgis2web llama a setStyle
  return m;
}

// Dibuja los símbolos de la lista de capas (<span class="simb" data-capa data-clase>)
function pintaSimbolos(raiz) {
  (raiz || document).querySelectorAll('.simb:not(.listo)').forEach(function (e) {
    const [forma, color] = claseSimbolo(e.dataset.capa, e.dataset.clase);
    e.innerHTML = svgSimbolo(forma, color, 18, e.dataset.capa !== 'barrios_2026');
    e.classList.add('listo');
  });
}
