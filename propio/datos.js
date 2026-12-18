// Cifras del estudio (tabla «indicadores» del GeoPackage), nombres de las capas y vistas del mapa
const DATOS = {
 "hospital_niveles": {
  "Muy alta": [
   "≤ 1 250 m",
   "5",
   "0",
   "#0057FF"
  ],
  "Alta": [
   "1 251–2 000 m",
   "4",
   "0",
   "#00C8FF"
  ],
  "Media": [
   "2 001–3 500 m",
   "3",
   "2 448",
   "#FFD000"
  ],
  "Baja": [
   "3 501–5 000 m",
   "2",
   "0",
   "#FF6A00"
  ],
  "Muy baja": [
   "> 5 000 m",
   "1",
   "0",
   "#B8B8B8"
  ]
 },
 "capas": {
  "cuenca": "layer_Cuencadeaporte_2",
  "anillos_hospital": "layer_Distanciaaunhospitalgeneral_3",
  "cobertura": "layer_CoberturadelsueloSentinel2_4",
  "uso_suelo": "layer_Usodelsuelo_5",
  "altura_canal": "layer_Alturasobreelcanal_6",
  "manzanas": "layer_Manzanaspoblacinestimada_7",
  "manzanas_hospital": "layer_Manzanasporaccesibilidadalhospital_8",
  "manzanas_escuela": "layer_Manzanaspordistanciaalaescuela_9",
  "edificaciones": "layer_Edificaciones_10",
  "curvas": "layer_Curvasdenivel_11",
  "influencia": "layer_Lmiteentrereasdeinfluencia_12",
  "radio_centro": "layer_A1500mdeuncentrodesalud_13",
  "radio_escuela": "layer_A500mdeunaescuela_14",
  "cauce": "layer_Cauceprincipaldelacuenca_15",
  "red_vial": "layer_Redvial_16",
  "canal": "layer_CanalElMachoycauces_17",
  "sector": "layer_Lmitedelsector_18",
  "puntos_control": "layer_Puntosdecontrol_19",
  "barrios_2026": "layer_Barriosafectadosenoctubrede2026_20",
  "escuelas": "layer_Escuelasycolegios_21",
  "salud": "layer_Hospitalesycentrosdesalud_22",
  "equipamientos": "layer_Equipamientosdelsector_23"
 },
 "fondos": {
  "osm": "layer_CallesOpenStreetMap_0",
  "esri": "layer_ImagensatelitalEsri_1"
 },
 "titulos": {
  "cuenca": "Cuenca de aporte",
  "anillos_hospital": "Distancia a un hospital general",
  "cobertura": "Cobertura del suelo (Sentinel-2)",
  "uso_suelo": "Uso del suelo",
  "altura_canal": "Altura sobre el canal",
  "manzanas": "Manzanas: población estimada",
  "manzanas_hospital": "Manzanas por accesibilidad al hospital",
  "manzanas_escuela": "Manzanas por distancia a la escuela",
  "edificaciones": "Edificaciones",
  "curvas": "Curvas de nivel",
  "influencia": "Límite entre áreas de influencia",
  "radio_centro": "A 1 500 m de un centro de salud",
  "radio_escuela": "A 500 m de una escuela",
  "cauce": "Cauce principal de la cuenca",
  "red_vial": "Red vial",
  "canal": "Canal El Macho y cauces",
  "sector": "Límite del sector",
  "puntos_control": "Puntos de control",
  "barrios_2026": "Barrios afectados en octubre de 2026",
  "escuelas": "Escuelas y colegios",
  "salud": "Hospitales y centros de salud",
  "equipamientos": "Equipamientos del sector"
 },
 "vistas": {
  "sector": [
   [
    -3.262406,
    -79.933414
   ],
   [
    -3.254522,
    -79.921604
   ]
  ],
  "cuenca": [
   [
    -3.295723,
    -79.95102
   ],
   [
    -3.252786,
    -79.899074
   ]
  ],
  "hospitales": [
   [
    -3.286905,
    -79.959412
   ],
   [
    -3.249641,
    -79.916748
   ]
  ],
  "escuelas": [
   [
    -3.268646,
    -79.939618
   ],
   [
    -3.248286,
    -79.915399
   ]
  ]
 },
 "cifras": {
  "area": "55,43",
  "pob": "2 448",
  "viv": "765",
  "edif": "633",
  "huellas_res": "583",
  "dens": "44,2",
  "dens_neta": "53,9",
  "hog": "3,2",
  "equip": "9",
  "canal_km": "1,31 km",
  "mz": "64",
  "franjas": "10",
  "exac": "71,1",
  "kappa": "0,57",
  "pc": "90",
  "cota_min": "7,2",
  "cota_med": "9,2",
  "cota_max": "11,7",
  "bajo45": "0",
  "canal_ref": "7,20–7,88",
  "barrios_cota": "7,9–10,0",
  "cu_area": "12,12",
  "cu_per": "21,71",
  "cu_kc": "1,76",
  "cu_kf": "0,18",
  "cu_cauce": "8,21",
  "cu_tc": "297",
  "cu_tch": "5",
  "cu_pend": "1,74",
  "cu_pcauce": "0,092",
  "cu_sector": "4,1",
  "cu_min": "4,84",
  "cu_max": "60,55",
  "cu_cmin": "3,5",
  "cu_cmax": "23,2",
  "iab": "3,00",
  "h2000": "0",
  "td_n": 57,
  "iess_n": 17,
  "td_min": "2,40",
  "td_max": "3,50",
  "iess_min": "2,81",
  "iess_max": "3,46",
  "h_media": "2,90",
  "esc500": "62,6",
  "esc_media": "432",
  "cs1500": "8,3",
  "cs_media": "1,74",
  "cs800": "0",
  "cs_cercano": "1,42",
  "verde": "943",
  "verde_hab": "0,39",
  "verde_rec": "3,09",
  "verde_oms": "22 032",
  "pob_alta": "643",
  "edif_alta": "188"
 },
 "usos": [
  [
   "Residencial",
   "17,98",
   "32,4",
   "#F63100",
   32.43
  ],
  [
   "Agrícola",
   "12,15",
   "21,9",
   "#FFC400",
   21.92
  ],
  [
   "Vía",
   "8,95",
   "16,1",
   "#747577",
   16.14
  ],
  [
   "Lote sin edificar",
   "8,30",
   "15,0",
   "#F2D7B0",
   14.97
  ],
  [
   "Industrial",
   "4,30",
   "7,8",
   "#A0007A",
   7.75
  ],
  [
   "Equipamiento",
   "1,91",
   "3,4",
   "#0057FF",
   3.44
  ],
  [
   "Cauce",
   "1,04",
   "1,9",
   "#00A2FF",
   1.88
  ],
  [
   "Recreativo",
   "0,66",
   "1,2",
   "#00D8C8",
   1.19
  ],
  [
   "Área verde",
   "0,09",
   "0,2",
   "#08B842",
   0.17
  ],
  [
   "Comercial",
   "0,06",
   "0,1",
   "#FF2BD6",
   0.11
  ]
 ],
 "susceptibilidad": [
  [
   "Alta",
   "0–1 m",
   "18,69 ha",
   "33,7",
   "#E8001C",
   33.7,
   "643",
   "188"
  ],
  [
   "Media",
   "1–2 m",
   "25,85 ha",
   "46,6",
   "#FF9900",
   46.6,
   "1 610",
   "402"
  ],
  [
   "Baja",
   "2–3 m",
   "7,28 ha",
   "13,1",
   "#FFE81A",
   13.1,
   "195",
   "43"
  ],
  [
   "Muy baja",
   "> 3 m",
   "3,61 ha",
   "6,5",
   "#1F6BFF",
   6.5,
   "0",
   "0"
  ]
 ],
 "simbolos": {
  "equipamientos": {
   "campo": "tipo",
   "clases": {
    "Educación": [
     "circle",
     "#0057FF",
     18
    ],
    "Farmacia": [
     "circle",
     "#FF0033",
     18
    ],
    "Seguridad": [
     "circle",
     "#FF9500",
     18
    ],
    "Culto": [
     "circle",
     "#7A00FF",
     18
    ],
    "Comercio": [
     "circle",
     "#FF2BD6",
     18
    ],
    "Recreación": [
     "circle",
     "#00D8C8",
     18
    ],
    "Industrial": [
     "circle",
     "#5A5A5A",
     18
    ]
   }
  },
  "salud": {
   "campo": "tipo",
   "clases": {
    "Hospital general": [
     "circle",
     "#FF0033",
     21
    ],
    "Centro de salud": [
     "circle",
     "#FF9500",
     17
    ]
   }
  },
  "escuelas": {
   "campo": null,
   "clases": {
    "*": [
     "circle",
     "#0057FF",
     14
    ]
   }
  },
  "barrios_2026": {
   "campo": null,
   "clases": {
    "*": [
     "circle",
     "#FF0033",
     20
    ]
   }
  }
 },
 "leyendas": {
  "uso_suelo": [
   [
    "Residencial",
    "#F63100"
   ],
   [
    "Comercial",
    "#FF2BD6"
   ],
   [
    "Equipamiento",
    "#0057FF"
   ],
   [
    "Industrial",
    "#A0007A"
   ],
   [
    "Recreativo",
    "#00D8C8"
   ],
   [
    "Área verde",
    "#08B842"
   ],
   [
    "Agrícola (banano)",
    "#FFC400"
   ],
   [
    "Lote sin edificar",
    "#F2D7B0"
   ],
   [
    "Vía",
    "#747577"
   ],
   [
    "Cauce",
    "#00A2FF"
   ]
  ],
  "cobertura": [
   [
    "Sin vegetación (construido, suelo desnudo o agua)",
    "#FF5A00"
   ],
   [
    "Vegetación baja o dispersa",
    "#D4F000"
   ],
   [
    "Vegetación densa (árboles y cultivo)",
    "#008C2E"
   ]
  ],
  "altura_canal": [
   [
    "Alta · 0–1 m sobre el canal",
    "#E8001C"
   ],
   [
    "Media · 1–2 m sobre el canal",
    "#FF9900"
   ],
   [
    "Baja · 2–3 m sobre el canal",
    "#FFE81A"
   ],
   [
    "Muy baja · más de 3 m sobre el canal",
    "#1F6BFF"
   ]
  ],
  "manzanas": [
   [
    "Sin población",
    "#B8B8B8"
   ],
   [
    "Hasta 50 hab/ha",
    "#E6D4FF"
   ],
   [
    "50–100 hab/ha",
    "#B98BFF"
   ],
   [
    "100–150 hab/ha",
    "#8236FF"
   ],
   [
    "Más de 150 hab/ha",
    "#4B00B3"
   ]
  ],
  "manzanas_hospital": [
   [
    "Muy alta (≤ 1 250 m)",
    "#0057FF"
   ],
   [
    "Alta (1 251–2 000 m)",
    "#00C8FF"
   ],
   [
    "Media (2 001–3 500 m)",
    "#FFD000"
   ],
   [
    "Baja (3 501–5 000 m)",
    "#FF6A00"
   ]
  ],
  "anillos_hospital": [
   [
    "Muy alta (≤ 1 250 m)",
    "#0057FF"
   ],
   [
    "Alta (1 251–2 000 m)",
    "#00C8FF"
   ],
   [
    "Media (2 001–3 500 m)",
    "#FFD000"
   ],
   [
    "Baja (3 501–5 000 m)",
    "#FF6A00"
   ]
  ],
  "manzanas_escuela": [
   [
    "≤ 500 m",
    "#0057FF"
   ],
   [
    "500–1 000 m",
    "#FFD000"
   ],
   [
    "> 1 000 m",
    "#FF2A00"
   ]
  ]
 }
};
