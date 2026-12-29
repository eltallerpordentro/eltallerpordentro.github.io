// Locales del mapa "Repuestos y herramientas cerca tuyo". Datos públicos (Instagram, web o Google Maps de cada local), 28-dic-2026.
// tipo: "repuestos" (naranja) o "herramientas" (azul).
// destacado: auspiciante que paga publicidad. Sale SIEMPRE primero, con borde y la palabra "Publicidad".
// verificado: SOLO true si nosotros comprobamos dirección, teléfono y que vende para el 147 (visita o llamada). Nunca por pagar.
// direccion: la que publica el local. Si no publica dirección, aprox: true (coordenadas de su ciudad, sin botón "Cómo llegar").
// online: true y sin lat/lng → no publica ciudad: va en la lista "Venta online".
// whatsapp: 549 + área + número, sin 0 ni 15. Si no hay, se usa ig, tiktok o web.
window.DEMO = false;
window.RUBROS = { radiador: "Radiador", electro: "Electro y bulbo", termostato: "Termostato", carburador: "Carburador", nafta: "Bomba de nafta", bateria: "Batería", alternador: "Alternador y burro", encendido: "Platinos y bujías", embrague: "Embrague", caja: "Caja y semiejes", aceites: "Aceites y filtros" };
window.LOCALES = [
  // Auspiciantes
  { nombre: "Casa González", tipo: "repuestos", tambienHerramientas: true, destacado: true, ciudad: "San Patricio del Chañar, Neuquén", direccion: "Complejo El Chocón 675", lat: -38.63125, lng: -68.29715, web: "https://spch.com.ar", envios: true, general: true, vende: "Repuestos y herramientas para el 147. Venta online." },
  { nombre: "Casa González", tipo: "repuestos", tambienHerramientas: true, destacado: true, ciudad: "San Patricio del Chañar, Neuquén", direccion: "Arroyo Covunco 166", lat: -38.63585, lng: -68.29525, web: "https://spch.com.ar", envios: true, general: true, vende: "Repuestos y herramientas para el 147. Venta online." },

  // Repuestos con dirección publicada
  { nombre: "Repuestos Sur Fiat", tipo: "repuestos", ciudad: "Berazategui", direccion: "Av. 21 3935", lat: -34.7732, lng: -58.2131, whatsapp: "5491126792514", general: true },
  { nombre: "Repuestos para Fiat Plaza", tipo: "repuestos", ciudad: "Berazategui", direccion: "Av. Mitre 982", lat: -34.7556, lng: -58.2089, whatsapp: "5491168846507", general: true },
  { nombre: "Fiat MP", tipo: "repuestos", ciudad: "Florencio Varela", direccion: "José Arenales 1651", lat: -34.7831, lng: -58.2611, whatsapp: "5491125028639", envios: true, general: true },
  { nombre: "Repuestos Fiat San Martín", tipo: "repuestos", ciudad: "Florencio Varela", direccion: "Av. San Martín 1425", lat: -34.7901, lng: -58.2790, tel: "+541142370962", general: true },
  { nombre: "Repuestos Fiat Capri", tipo: "repuestos", ciudad: "Bernal", direccion: "Zapiola 1789", lat: -34.7266, lng: -58.3044, tel: "+541142523958", general: true },
  { nombre: "Vallera Fiat", tipo: "repuestos", ciudad: "Bernal", direccion: "Av. Dardo Rocha 599", lat: -34.7163, lng: -58.2959, tel: "+541160699176", general: true },
  { nombre: "La Fiat (Bruno) de San Justo", tipo: "repuestos", ciudad: "San Justo", direccion: "Av. Pres. Arturo Illia 3024", lat: -34.67938, lng: -58.56795, ig: "lafiatdesanjusto", web: "https://www.lafiatdesanjusto.com.ar", general: true, vende: "Repuestos Fiat, originales y alternativos." },
  { nombre: "Sciarresi Repuestos", tipo: "repuestos", ciudad: "San Nicolás de los Arroyos", direccion: "Av. Savio 368", lat: -33.34206, lng: -60.21377, whatsapp: "5493364302444", general: true, vende: "Repuestos de todas las marcas, más de 45 años." },
  { nombre: "Fersanz Autoparts", tipo: "repuestos", ciudad: "Ciudadela", direccion: "Av. Gaona 4520", lat: -34.63523, lng: -58.55288, whatsapp: "5491144490312", envios: true, general: true, vende: "Repuestos y accesorios del automotor." },
  { nombre: "Fiat Mendoza Peugeot", tipo: "repuestos", ciudad: "Mendoza", direccion: "Av. José Vicente Zapata 392", lat: -32.89586, lng: -68.83502, ig: "repuestosfiatpeugeotmdz", general: true, vende: "Repuestos Fiat y Peugeot, más de 40 años." },
  { nombre: "Abarth Repuestos Fiat", tipo: "repuestos", ciudad: "Lanús", direccion: "Av. San Martín 1640", lat: -34.69025, lng: -58.40247, whatsapp: "5491128761221", envios: true, general: true, vende: "Solo autopartes Fiat, Jeep y Mopar." },
  { nombre: "Fiat Casa Nova", tipo: "repuestos", ciudad: "Isidro Casanova", direccion: "Av. Juan Manuel de Rosas 7199", lat: -34.70690, lng: -58.58574, whatsapp: "5491146252437", envios: true, general: true, vende: "Repuestos y accesorios Fiat, 50 años en el rubro." },
  { nombre: "Repuestos Fiat Komar", tipo: "repuestos", ciudad: "Lomas del Mirador", direccion: "Av. Mosconi 122", lat: -34.65777, lng: -58.52725, whatsapp: "5491132121834", general: true, vende: "Repuestos Fiat, Renault y Jeep." },
  { nombre: "Fiaturin", tipo: "repuestos", ciudad: "Mar del Plata", direccion: "Av. Jacinto Peralta Ramos 598", lat: -38.02303, lng: -57.57593, whatsapp: "542234476144", envios: true, general: true, vende: "Repuestos Fiat originales." },
  { nombre: "LG Autopartes Fiat", tipo: "repuestos", ciudad: "Morón", direccion: "Bv. Juan Manuel de Rosas 37", lat: -34.64191, lng: -58.62304, whatsapp: "5491137824859", general: true, vende: "Venta de repuestos Fiat." },
  { nombre: "MS Autopartes", tipo: "repuestos", ciudad: "Gerli", direccion: "H. Yrigoyen 1722", lat: -34.69208, lng: -58.38954, whatsapp: "5491158341584", envios: true, general: true, vende: "Repuestos Fiat, Peugeot y Citroën." },

  // Repuestos sin dirección publicada (ubicación aproximada: su ciudad)
  { nombre: "Arena Repuestos", tipo: "repuestos", ciudad: "Hurlingham", aprox: true, lat: -34.59334, lng: -58.63784, whatsapp: "5491161775514", envios: true, vende: "Suspensión: bujes, bieletas y cazoletas." },
  { nombre: "JL Martín", tipo: "repuestos", ciudad: "Córdoba", aprox: true, lat: -31.41669, lng: -64.18342, whatsapp: "5493513975699", general: true, vende: "Repuestos Chevrolet y Fiat, más de 20 años." },
  { nombre: "Warnes Ya", tipo: "repuestos", ciudad: "Ciudad de Buenos Aires", aprox: true, lat: -34.60956, lng: -58.38879, whatsapp: "5491162894990", envios: true, general: true, vende: "Tiene una sección especial para el 147." },
  { nombre: "DP Hidráulica", tipo: "repuestos", ciudad: "Ciudad de Buenos Aires", aprox: true, lat: -34.60956, lng: -58.38879, whatsapp: "5491169970595", envios: true, vende: "Tren delantero." },
  { nombre: "Leiva Autopartes", tipo: "repuestos", ciudad: "San Martín", aprox: true, lat: -34.57716, lng: -58.53772, whatsapp: "5491125060506", general: true, vende: "Especialistas en Fiat." },
  { nombre: "Autosport Repuestos y Servicios", tipo: "repuestos", ciudad: "Mar del Plata", aprox: true, lat: -37.99762, lng: -57.54821, whatsapp: "5492235295963", general: true, vende: "Motor, carrocería y tren delantero." },
  { nombre: "Fiat RG Repuestos", tipo: "repuestos", ciudad: "Bell Ville", aprox: true, lat: -32.63007, lng: -62.68888, tiktok: "fiat.rg.repuestos", envios: true, general: true, vende: "Repuestos Fiat." },
  { nombre: "fiatrepuestos", tipo: "repuestos", ciudad: "Tunuyán", aprox: true, lat: -33.58129, lng: -69.01543, tiktok: "fiatrepuestos", general: true, vende: "Repuestos Fiat." },

  // Repuestos que no publican ciudad: venta online
  { nombre: "Fiat Berna", tipo: "repuestos", online: true, ig: "fiatberna", general: true, vende: "Repuestos Fiat, 43 años. Atención presencial y online." },
  { nombre: "BairesFiat", tipo: "repuestos", online: true, ig: "bairesfiat", envios: true, general: true, vende: "Autopartes Fiat originales, más de 18 años." },
  { nombre: "Vikingo Parts", tipo: "repuestos", online: true, whatsapp: "5491131417760", envios: true, vende: "Autopartes usadas (ley 25.761)." },
  { nombre: "QuadradoParts", tipo: "repuestos", online: true, whatsapp: "5491172356352", vende: "Autopartes y repuestos." },

  // Herramientas
  { nombre: "JE Ferretería", tipo: "herramientas", ciudad: "Glew", direccion: "Av. Hipólito Yrigoyen 20013", lat: -34.87927, lng: -58.38998, web: "https://www.ferreteriaje.com.ar", ig: "jeglew.oficial", vende: "Máquinas y herramientas: Lusqtoff, Bosch, Einhell, Dremel." },
  { nombre: "Lamon Repuestos & Herramientas", tipo: "herramientas", tambienRepuestos: true, ciudad: "Trenque Lauquen", direccion: "Av. Pte. J. D. Perón 1368", lat: -35.94464, lng: -62.73061, web: "https://ferreterialamon.mitiendanube.com", envios: true, vende: "Ferretería industrial, herramientas y repuestos, 35 años." },
  { nombre: "Ferromar", tipo: "herramientas", ciudad: "Miramar y Mar del Plata", aprox: true, lat: -38.27043, lng: -57.83880, ig: "ferromar.ferreteriaindustrial", envios: true, vende: "Ferretería industrial: maquinaria e insumos." },
  { nombre: "Taller Total", tipo: "herramientas", ciudad: "Rosario", aprox: true, lat: -32.95936, lng: -60.66170, web: "https://www.tallertotal.com.ar", envios: true, vende: "Equipamiento y herramientas para talleres, más de 25 años." },
  { nombre: "MJ Tools", tipo: "herramientas", ciudad: "San Fernando", aprox: true, lat: -34.44719, lng: -58.57015, whatsapp: "5491171540502", envios: true, vende: "Herramientas de mecánica automotriz." },
  { nombre: "BFL Herramientas", tipo: "herramientas", online: true, web: "https://www.herramientasbfl.com", envios: true, vende: "Distribuidora para talleres y gomerías, más de 40 años." },
  { nombre: "PF Ferretería", tipo: "herramientas", online: true, whatsapp: "5491162731353", envios: true, vende: "Herramientas eléctricas y manuales, más de 80 años." },
  { nombre: "Herramientas Argentinas", tipo: "herramientas", online: true, whatsapp: "5493468597351", vende: "Equipamiento para talleres." },
  { nombre: "Ferresur", tipo: "herramientas", online: true, whatsapp: "5491151255013", vende: "Ferretería y tienda online." }
];
window.CIUDADES = { "Berazategui": [-34.7639, -58.2110], "Florencio Varela": [-34.7965, -58.2760], "Zona sur (Quilmes)": [-34.7206, -58.2546], "Lanús": [-34.7036, -58.3953], "Ciudad de Buenos Aires": [-34.6083, -58.3712], "Zona norte (San Isidro)": [-34.4708, -58.5286], "Zona oeste (Morón)": [-34.6534, -58.6198], "La Matanza (San Justo)": [-34.6826, -58.5605], "La Plata": [-34.9215, -57.9545], "Mar del Plata": [-38.0, -57.55], "Bahía Blanca": [-38.7183, -62.2663], "San Nicolás": [-33.3342, -60.2108], "Trenque Lauquen": [-35.9700, -62.7300], "Rosario": [-32.9477, -60.6305], "Santa Fe": [-31.6611, -60.7097], "Córdoba": [-31.4167, -64.1836], "Río Cuarto": [-33.1232, -64.3493], "Paraná": [-31.7319, -60.5238], "Mendoza": [-32.8895, -68.8458], "San Juan": [-31.5375, -68.5364], "Neuquén": [-38.9516, -68.0591], "Tucumán": [-26.8303, -65.2038], "Salta": [-24.7892, -65.4103], "Resistencia": [-27.4514, -58.9867], "Posadas": [-27.3671, -55.8961], "Comodoro Rivadavia": [-45.8641, -67.4966] };
