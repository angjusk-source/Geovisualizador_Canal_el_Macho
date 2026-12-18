// Cuaderno de capítulos: cada capítulo enciende sus capas, encuadra el mapa y explica las cifras del estudio (DATOS, en datos.js).
(function () {
  const C = DATOS.cifras;
  const capa = function (k) { return window[DATOS.capas[k]]; };
  const fondo = function (k) { return window[DATOS.fondos[k]]; };
  const celular = window.matchMedia('(max-width: 860px)');

  map.options.zoomSnap = .25;                // encuadres más justos
  fondo('esri').setOpacity(.62);              // imagen aclarada sobre el papel: los rellenos se leen mejor
  fondo('osm').setOpacity(.85);
  L.control.scale({imperial: false, position: 'bottomright'}).addTo(map);

  // ------------------------------------------------------------ leyendas
  const LINEAS = {
    sector: [['Límite del sector', 'border-top:3px solid #E00000']],
    canal: [['Canal El Macho', 'border-top:4px solid #0B3EE3'], ['Otro cauce', 'border-top:2px solid #0B3EE3']],
    red_vial: [['Vía colectora', 'border-top:4px solid #FFD966;box-shadow:0 0 0 1px #333'], ['Vía local', 'border-top:3px solid #fff;box-shadow:0 0 0 1px #333'],
               ['Vía de servicio', 'border-top:2px solid #BDBDBD;box-shadow:0 0 0 1px #333'], ['Sendero o camino de tierra', 'border-top:2px dashed #6b4f35']],
    curvas: [['Curva cada 1 m', 'border-top:1px solid #5a3d22'], ['Curva índice cada 5 m', 'border-top:2.5px solid #2b1d12']],
    cauce: [['Cauce principal de la cuenca', 'border-top:3px dashed #0B3EE3']],
    influencia: [['Límite entre áreas de influencia', 'border-top:3px dashed #7A00FF']],
    radio_escuela: [['A 500 m de una escuela', 'border-top:2px dashed #0057FF']],
    radio_centro: [['A 1 500 m de un centro de salud', 'border-top:2.5px dashed #FF0033']]
  };
  function hex2rgba(c, a) { const n = parseInt(c.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')'; }
  function muestra(c) { return '<span class="muestra" style="background:' + hex2rgba(c, .6) + ';border-color:#1A1A1A"></span>'; }
  function leyenda(k) {
    let h = '';
    if (DATOS.leyendas[k]) DATOS.leyendas[k].forEach(function (x) { h += '<li>' + muestra(x[1]) + x[0] + '</li>'; });
    else if (DATOS.simbolos[k]) {
      const s = DATOS.simbolos[k];
      Object.keys(s.clases).forEach(function (cl) { h += '<li>' + svgSimbolo(s.clases[cl][0], s.clases[cl][1], 18) + (cl === '*' ? DATOS.titulos[k] : cl) + '</li>'; });
    } else if (LINEAS[k]) LINEAS[k].forEach(function (x) { h += '<li><span class="linea" style="' + x[1] + '"></span>' + x[0] + '</li>'; });
    else if (k === 'edificaciones') h = '<li><span class="muestra" style="background:rgba(40,40,40,.43);border-color:#1a1a1a"></span>Edificación</li>';
    else if (k === 'cuenca') h = '<li><span class="muestra" style="background:rgba(0,87,255,.1);border-color:#1A1A1A"></span>Cuenca de aporte</li>';
    else if (k === 'puntos_control') h = '<li><span class="muestra" style="background:#fff;border-color:#111;border-radius:50%;width:11px;height:11px"></span>Coincide con la imagen</li>' +
                                         '<li><span class="muestra" style="background:#111;border-color:#fff;border-radius:50%;width:11px;height:11px"></span>No coincide</li>';
    return h;
  }
  function bloqueLeyenda(capas) {
    let h = '<h4 class="titulo-leyenda">En el mapa</h4><ul class="leyenda">';
    capas.forEach(function (k) {
      const items = leyenda(k);
      const varias = (items.match(/<li>/g) || []).length > 1;
      h += (varias ? '<li class="sub">' + DATOS.titulos[k] + '</li>' : '') + items;
    });
    return h + '</ul>';
  }
  function cifras(lista) {
    return '<div class="cifras">' + lista.map(function (x) {
      return '<div class="cifra' + (x[3] ? ' alerta' : '') + '"><strong>' + x[0] + (x[1] ? '<small>' + x[1] + '</small>' : '') + '</strong><span>' + x[2] + '</span></div>';
    }).join('') + '</div>';
  }
  function barra(filas, iColor, iPct, titulo) {
    return '<div class="barra" role="img" aria-label="' + titulo + '">' + filas.map(function (f) {
      return '<i style="flex:' + f[iPct] + ' 0 0;background:' + hex2rgba(f[iColor], .75) + '" title="' + f[0] + '"></i>';
    }).join('') + '</div>';
  }

  // ------------------------------------------------------------ capítulos
  const usos = DATOS.usos, sus = DATOS.susceptibilidad;
  const pct = function (k) { const u = usos.find(function (x) { return x[0] === k; }); return u ? u[2] : '0'; };
  const HOSP = ['Muy alta', 'Alta', 'Media', 'Baja', 'Muy baja'];
  const CAPITULOS = [
    {id: 'sector', corto: 'Sector', capas: ['manzanas', 'red_vial', 'canal', 'sector', 'equipamientos'], extra: ['edificaciones'], vista: 'sector',
     html: function () {
       return '<p class="kicker">01 · El sector</p><h2>Dos orillas del canal</h2>' +
         '<p>El estudio abarca ' + C.area + ' ha a ambos lados del canal El Macho, en el norte de Machala (El Oro). Al norte llega hasta el borde de una plantación de banano y, al sur, hasta las canchas del barrio. Es un límite aproximado, trazado para el estudio, no un límite catastral.</p>' +
         cifras([[C.pob, 'hab', 'habitantes estimados'], [C.viv, '', 'viviendas estimadas'], [C.edif, '', 'edificaciones dentro del límite'], [C.dens, 'hab/ha', 'densidad bruta'],
                 [C.mz, '', 'manzanas y ' + C.franjas + ' franjas de margen'], [C.canal_km.replace(' km', ''), 'km', 'de canal dentro del sector']]) +
         '<p class="nota">No hay datos del censo por manzana. La población se estimó con las huellas de edificación de Microsoft, calibradas con un conteo de viviendas en una muestra de 58 edificaciones sobre la imagen satelital, y ' + C.hog + ' personas por hogar (INEC, Censo 2022). La cifra tiende a quedarse corta, porque la fuente omite algunas casas.</p>';
     }},
    {id: 'suelo', corto: 'Suelo', capas: ['uso_suelo', 'canal', 'sector', 'equipamientos'], extra: ['cobertura', 'puntos_control'], reemplaza: {cobertura: 'uso_suelo'}, vista: 'sector',
     html: function () {
       return '<p class="kicker">02 · Uso del suelo</p><h2>Vivienda, banano y lotes vacíos</h2>' +
         '<p>La vivienda ocupa cerca de un tercio del sector (' + pct('Residencial') + ' %). El norte es una plantación de banano (' + pct('Agrícola') + ' %) y entre las casas quedan muchos lotes sin edificar (' + pct('Lote sin edificar') + ' %).</p>' +
         barra(usos, 3, 4, 'Reparto del uso del suelo') +
         '<table class="datos"><tr><th>Uso</th><th class="n">ha</th><th class="n">%</th></tr>' +
         usos.map(function (u) { return '<tr><td>' + muestra(u[3]) + (u[0] === 'Agrícola' ? 'Agrícola (banano)' : u[0]) + '</td><td class="n">' + u[1] + '</td><td class="n">' + u[2] + '</td></tr>'; }).join('') +
         '<tr><td><b>Total</b></td><td class="n"><b>' + C.area + '</b></td><td class="n"><b>100</b></td></tr></table>' +
         '<div class="recuadro"><h3>Cobertura con Sentinel-2</h3><p>Aparte, una clasificación de imágenes Sentinel-2 en tres clases de cobertura logró una exactitud global de ' + C.exac + ' % y un índice kappa de ' + C.kappa + ' (acuerdo moderado), comprobada con ' + C.pc + ' puntos de control sobre la imagen de alta resolución.</p></div>';
     }},
    {id: 'canal', corto: 'Canal', capas: ['altura_canal', 'canal', 'sector', 'equipamientos'], extra: ['curvas', 'edificaciones'], vista: 'sector',
     html: function () {
       return '<p class="kicker">03 · Relieve y canal</p><h2>¿Cuánto más alto que el canal?</h2>' +
         '<p>El terreno del sector está entre ' + C.cota_min + ' y ' + C.cota_max + ' msnm (mediana ' + C.cota_med + '). Ninguna parte queda por debajo de los 4,5 msnm que la guía señala como zona baja (' + C.bajo45 + ' ha). Por eso aquí se mide la altura de cada lugar sobre el canal: mientras menos metros, mayor susceptibilidad a un desborde.</p>' +
         barra(sus, 4, 5, 'Reparto de la altura sobre el canal') +
         '<table class="datos"><tr><th>Susceptibilidad</th><th class="n">ha</th><th class="n">%</th><th class="n">Hab.</th></tr>' +
         sus.map(function (s) { return '<tr><td>' + muestra(s[4]) + s[0] + ' <span style="color:var(--tinta-2)">(' + s[1] + ')</span></td><td class="n">' + s[2].replace(' ha', '') + '</td><td class="n">' + s[3] + '</td><td class="n">' + s[6] + '</td></tr>'; }).join('') + '</table>' +
         cifras([[C.pob_alta, 'hab', 'viven a menos de 1 m sobre el canal', true], [C.edif_alta, '', 'edificaciones en susceptibilidad alta', true]]) +
         '<div class="recuadro"><h3>Octubre de 2026</h3><p>Los días 24 y 25 de octubre de 2026 el canal El Macho se desbordó tras más de seis horas de lluvia, con la marea alta frenando la salida del agua (Diario Extra; KCH FM). Los barrios afectados aguas abajo están a la misma altura que este sector (' + C.barrios_cota + ' msnm): el problema es el desborde del canal, no la cota del terreno.</p></div>' +
         '<p class="nota">Es un indicador de susceptibilidad, no una simulación de inundación. El modelo de elevación (ANADEM) tiene celdas de 30 m y un error vertical de un metro o más; el canal se ubicó con su eje de OpenStreetMap, con cota de referencia de ' + C.canal_ref + ' msnm dentro del sector.</p>';
     }},
    {id: 'cuenca', corto: 'Cuenca', capas: ['cuenca', 'cauce', 'canal', 'sector', 'barrios_2026'], extra: [], vista: 'cuenca',
     html: function () {
       return '<p class="kicker">04 · Cuenca</p><h2>De dónde viene el agua</h2>' +
         '<p>La cuenca que drena hacia el sector, medida hasta su salida, tiene ' + C.cu_area + ' km². Es alargada y casi plana: el cauce principal recorre ' + C.cu_cauce + ' km con una pendiente media de ' + C.cu_pcauce + ' %, y el agua tarda unas ' + C.cu_tch + ' horas en llegar desde el punto más lejano.</p>' +
         cifras([[C.cu_area, 'km²', 'área de la cuenca de aporte'], [C.cu_tc, 'min', 'tiempo de concentración (Kirpich)'], [C.cu_kc, '', 'coeficiente de compacidad: forma alargada'],
                 [C.cu_sector, '%', 'de la cuenca es el sector'], [C.cu_cmin + '–' + C.cu_cmax, 'msnm', 'cotas de la cuenca'], [C.cu_pend, '%', 'pendiente media de la cuenca']]) +
         '<div class="recuadro"><h3>Barrios afectados en 2026</h3><p>Los puntos rojos son barrios nombrados por la prensa en octubre de 2026, ubicados por un lugar del mismo nombre en OpenStreetMap. Todos están aguas abajo, fuera de esta cuenca. Las Kattyas, Leonor Aguilar, La Puentecita y Las Palmeras no tienen un lugar identificable y no se muestran.</p></div>' +
         '<p class="nota">En un terreno urbano tan plano, con alcantarillas que el modelo no ve, la delimitación es aproximada: con otros modelos de elevación sale entre ' + C.cu_min + ' y ' + C.cu_max + ' km².</p>';
     }},
    {id: 'servicios', corto: 'Servicios', vista: 'escuelas', sub: 'escuelas',
     subs: {
       escuelas: {capas: ['manzanas_escuela', 'radio_escuela', 'radio_centro', 'sector', 'escuelas', 'salud'], extra: [], vista: 'escuelas'},
       hospitales: {capas: ['anillos_hospital', 'manzanas_hospital', 'influencia', 'sector', 'salud'], extra: [], vista: 'hospitales'}
     },
     html: function (sub) {
       const bot = '<div class="conmutador" role="group" aria-label="Servicio"><button data-sub="escuelas" aria-pressed="' + (sub === 'escuelas') + '">Escuela y centro de salud</button>' +
                   '<button data-sub="hospitales" aria-pressed="' + (sub === 'hospitales') + '">Hospital general</button></div>';
       if (sub === 'escuelas') return '<p class="kicker">05 · Servicios</p><h2>La escuela cerca, el centro de salud lejos</h2>' + bot +
         '<p>El ' + C.esc500 + ' % de las viviendas tiene una escuela o colegio a 500 m o menos; el Colegio de Bachillerato El Oro está dentro del sector. En cambio, solo el ' + C.cs1500 + ' % tiene un centro de salud a 1 500 m o menos: el más cercano, el Centro de Salud Velasco Ibarra (tipo C), está a ' + C.cs_cercano + ' km del sector.</p>' +
         cifras([[C.esc500, '%', 'de las viviendas a 500 m o menos de una escuela'], [C.esc_media, 'm', 'distancia media a la escuela más cercana'],
                 [C.cs1500, '%', 'de las viviendas a 1 500 m o menos de un centro de salud', true], [C.cs_media, 'km', 'distancia media al centro de salud más cercano']]) +
         '<div class="recuadro"><h3>Área verde</h3><p>El sector tiene ' + C.verde + ' m² de área verde pública: ' + C.verde_hab + ' m² por habitante, frente a los 9 m² que recomienda la OMS. Contando las canchas, ' + C.verde_rec + ' m² por habitante.</p></div>' +
         '<p class="nota">Distancias en línea recta, ponderadas por las viviendas estimadas. Escuelas, colegios y centros de salud de OpenStreetMap.</p>';
       const filas = HOSP.map(function (n) {
         const x = DATOS.hospital_niveles[n];
         return '<tr><td>' + muestra(x[3]) + n + ' <span style="color:var(--tinta-2)">(' + x[0] + ')</span></td><td class="n">' + x[1] + '</td><td class="n">' + x[2] + '</td></tr>';
       }).join('');
       return '<p class="kicker">05 · Servicios</p><h2>Lejos del hospital</h2>' + bot +
         '<p>La norma de referencia del curso fija 2 000 m como distancia máxima a un hospital general. Ninguna manzana la cumple. El Hospital General Teófilo Dávila, el más cercano para ' + C.td_n + ' manzanas, queda a entre ' + C.td_min + ' y ' + C.td_max + ' km; el Hospital General del IESS, el más cercano para las ' + C.iess_n + ' del sureste, a entre ' + C.iess_min + ' y ' + C.iess_max + ' km. Distancias hasta la puerta de emergencia.</p>' +
         cifras([[C.iab, '', 'Índice de Accesibilidad Barrial (IAB); menos de 3 es deficiente'], [C.h2000, 'hab', 'a 2 000 m o menos de un hospital general', true], [C.h_media, 'km', 'distancia media al hospital más cercano']]) +
         '<table class="datos"><tr><th>Nivel</th><th class="n">Puntaje</th><th class="n">Hab.</th></tr>' + filas + '</table>' +
         '<p class="nota">Distancias en línea recta desde cada manzana hasta la puerta de emergencia de cada hospital. IAB = Σ(población × puntaje) / población total. Niveles y distancias del reto de accesibilidad del curso, por analogía con la Ordenanza 3457 del Distrito Metropolitano de Quito.</p>';
     }},
    {id: 'fuentes', corto: 'Fuentes', capas: ['sector', 'canal'], extra: [], vista: 'sector',
     html: function () {
       return '<p class="kicker">06 · Datos y créditos</p><h2>De dónde sale cada dato</h2><ul class="fuentes">' +
         '<li><b>Imagen satelital:</b> Esri World Imagery (Vantor), consultada en diciembre de 2026.</li>' +
         '<li><b>Calles, canal, escuelas y centros de salud:</b> OpenStreetMap (ODbL), descargado en diciembre de 2026. En OpenStreetMap el canal figura como «Estero Salinas».</li>' +
         '<li><b>Edificaciones:</b> Microsoft Global ML Building Footprints, versión de 2026 (ODbL).</li>' +
         '<li><b>Elevación:</b> ANADEM v1 (Laipelt et al., 2024; CC BY 4.0) y, para comparar, Copernicus GLO-30.</li>' +
         '<li><b>Cobertura del suelo:</b> Sentinel-2 L2A (programa Copernicus), mediana de 12 fechas despejadas entre diciembre de 2025 y agosto de 2026.</li>' +
         '<li><b>Población:</b> INEC, Censo de Población y Vivienda 2022 (' + C.hog + ' personas por hogar en El Oro).</li>' +
         '<li><b>Desborde de octubre de 2026:</b> Diario Extra (25 y 26 de octubre) y KCH FM (25 de octubre).</li>' +
         '<li><b>Hospitales:</b> ubicación de OpenStreetMap, contrastada con las direcciones del Ministerio de Salud Pública y del IESS.</li>' +
         '<li><b>Límite, equipamientos del sector y áreas verdes:</b> digitalización del equipo sobre la imagen satelital.</li></ul>' +
         '<p class="nota">Sistema de referencia de los datos: WGS 84 / UTM zona 17 Sur (EPSG:32717). El mapa web se muestra en Web Mercator. Elaborado con QGIS 3.40, GRASS GIS 8.4 y Qgis2web (Leaflet).</p>' +
         '<div class="recuadro"><h3>Proyecto integrador de Geomática</h3><p>Quinto nivel · Carrera de Ingeniería Civil · Universidad Técnica de Machala, diciembre de 2026.<br>' +
         '<b>Autores:</b> Joyce Britany Rivera Cabrera (análisis geoespacial) y Johan Riera (cartografía y web).<br><b>Docente:</b> Dr. Carlos E. Sánchez-Mendieta.</p></div>';
     }}
  ];

  // ------------------------------------------------------------ armado del cuaderno
  const aside = document.createElement('aside');
  aside.id = 'cuaderno';
  aside.setAttribute('aria-label', 'Capítulos del geovisualizador');
  aside.innerHTML =
    '<header class="cabecera"><div class="sellos"><img src="propio/utmach.png" alt="Escudo de la Universidad Técnica de Machala"><img src="propio/fic.png" alt="Escudo de la Facultad de Ingeniería Civil">' +
    '<span>Universidad Técnica de Machala<br>Ingeniería Civil · Geomática</span></div>' +
    '<p class="antetitulo">Geovisualizador urbano</p><h1>Canal <em>El Macho</em></h1><p class="bajada">Sector norte de Machala, El Oro · diciembre de 2026</p>' +
    '<button id="plegar" aria-expanded="true" aria-controls="cuerpo">Datos</button></header>' +
    '<nav class="capitulos" role="tablist">' + CAPITULOS.map(function (c, i) {
      return '<button role="tab" id="tab-' + c.id + '" aria-controls="cuerpo" aria-selected="false" data-i="' + i + '"><b>0' + (i + 1) + '</b><span>' + c.corto + '</span></button>';
    }).join('') + '</nav>' +
    '<div id="cuerpo" role="tabpanel" tabindex="0"></div>' +
    '<footer class="pie"><b>Joyce Britany Rivera Cabrera · Johan Riera</b><br>Docente: Dr. Carlos E. Sánchez-Mendieta · UTMACH</footer>';
  document.body.appendChild(aside);
  const cuerpo = document.getElementById('cuerpo');
  const plegar = document.getElementById('plegar');
  map.invalidateSize();

  function enciende(lista) {
    Object.keys(DATOS.capas).forEach(function (k) {
      const l = capa(k);
      if (lista.indexOf(k) >= 0) { if (!map.hasLayer(l)) map.addLayer(l); } else if (map.hasLayer(l)) map.removeLayer(l);
    });
  }
  function encuadra(v) {
    const b = DATOS.vistas[v];
    const abajo = celular.matches ? aside.getBoundingClientRect().height : 0;
    map.flyToBounds(b, {paddingTopLeft: [20, 20], paddingBottomRight: [20, abajo + 20], duration: .8});
  }
  let actual = 0, sub = 'escuelas';
  function abre(i, sinVuelo) {
    actual = i;
    const c = CAPITULOS[i];
    const def = c.subs ? c.subs[sub] : c;
    document.querySelectorAll('.capitulos button').forEach(function (b, j) { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; });
    let h = (i === 0 ? '<p class="pista">Toca una manzana, una línea o un punto del mapa para ver sus datos. El botón de capas, arriba a la derecha, enciende o apaga cualquier capa.</p>' : '') + c.html(sub);
    if (def.extra.length) h += '<h4 class="titulo-leyenda">Sumar al mapa</h4><div class="opciones">' + def.extra.map(function (k) {
      return '<label><input type="checkbox" data-capa="' + k + '">' + DATOS.titulos[k] + '</label>';
    }).join('') + '</div>';
    h += bloqueLeyenda(def.capas.concat(def.extra));
    cuerpo.innerHTML = h;
    cuerpo.scrollTop = 0;
    enciende(def.capas);
    cuerpo.querySelectorAll('.opciones input').forEach(function (x) {
      x.addEventListener('change', function () {
        const l = capa(x.dataset.capa), otra = def.reemplaza && def.reemplaza[x.dataset.capa];
        if (x.checked) map.addLayer(l); else map.removeLayer(l);
        if (otra) { if (x.checked) map.removeLayer(capa(otra)); else map.addLayer(capa(otra)); }      // una tapa a la otra
      });
    });
    cuerpo.querySelectorAll('.conmutador button').forEach(function (b) {
      b.addEventListener('click', function () { sub = b.dataset.sub; abre(actual); });
    });
    if (!sinVuelo) encuadra(def.vista);
  }
  function hoja(abierta) {
    aside.classList.toggle('plegado', !abierta);
    document.body.classList.toggle('hoja-plegada', !abierta);
    plegar.setAttribute('aria-expanded', abierta);
  }
  document.querySelectorAll('.capitulos button').forEach(function (b) {
    b.addEventListener('click', function () { if (celular.matches) hoja(true); abre(+b.dataset.i); });
    b.addEventListener('keydown', function (e) {
      const n = CAPITULOS.length; let j = null;
      if (e.key === 'ArrowRight') j = (actual + 1) % n; else if (e.key === 'ArrowLeft') j = (actual + n - 1) % n;
      if (j !== null) { e.preventDefault(); abre(j); document.getElementById('tab-' + CAPITULOS[j].id).focus(); }
    });
  });
  plegar.addEventListener('click', function () { hoja(aside.classList.contains('plegado')); });

  // ventanas emergentes: nombre de la capa arriba
  map.on('popupopen', function (e) {
    const src = e.popup._source; let titulo = '';
    if (src && src._eventParents) Object.keys(src._eventParents).forEach(function (id) {
      const n = src._eventParents[id].options && src._eventParents[id].options.layerName;
      Object.keys(DATOS.capas).forEach(function (k) { if (DATOS.capas[k] === n) titulo = DATOS.titulos[k]; });
    });
    function ponTitulo() {
      const nodo = e.popup._contentNode;
      if (titulo && nodo && !nodo.querySelector('.ficha-capa')) nodo.insertAdjacentHTML('afterbegin', '<p class="ficha-capa">' + titulo + '</p>');
    }
    ponTitulo();
    if (celular.matches) { hoja(false); setTimeout(function () {
      e.popup.update(); ponTitulo();
      const r = e.popup.getElement().getBoundingClientRect(), m = map.getContainer().getBoundingClientRect();
      const dy = Math.min(0, r.top - m.top - 70);          // arriba a la derecha está el botón de capas
      let dx = Math.min(0, r.left - m.left - 58);           // a la izquierda están los botones del mapa
      if (!dx && r.right > m.right - 8) dx = r.right - m.right + 8;
      if (dx || dy) map.panBy([dx, dy]);
    }, 320); }
  });

  pintaSimbolos(document.querySelector('.leaflet-control-layers'));
  map.on('overlayadd baselayerchange', function () { pintaSimbolos(document.querySelector('.leaflet-control-layers')); });
  const conHash = /^#\d+\//.test(location.hash);
  abre(0, conHash);
  if (!conHash) map.fitBounds(DATOS.vistas.sector, {paddingBottomRight: [20, celular.matches ? aside.getBoundingClientRect().height + 20 : 20], paddingTopLeft: [20, 20]});
})();
