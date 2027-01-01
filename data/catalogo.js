/* =====================================================================
   CATÁLOGO DEL PORTAFOLIO
   Aquí se registra TODO el material. Para agregar algo nuevo:
   1) Copia una entrada parecida y cambia sus datos, o
   2) Usa la página "Registrar" del sitio: genera la entrada lista para pegar.
   Fechas en formato AAAA-MM-DD.
   ===================================================================== */
window.PORTAFOLIO = {
  autor: {
    nombre: "Angel Daniel Cueva Quispe",
    carrera: "Medicina Humana · 4.º ciclo",
    universidad: "Universidad Nacional de Moquegua",
    semestre: "2026-II"
  },

  /* ---------- CURSOS ---------- */
  cursos: [
    { id: "bioquimica", nombre: "Bioquímica Médica", color: "#002060", grupo: "Grupo A",
      docentes: "Dr. Clinton Oliver Ugarte Espinoza · Blga. Judith Melanie Coaquira Quispe",
      descripcion: "Prácticas de laboratorio: métodos enzimáticos, espectrofotometría y su interpretación clínica." },
    { id: "epidemiologia", nombre: "Epidemiología", color: "#2e75b6", grupo: "Grupo C",
      docentes: "Dra. Idania Edith Mamani Pilco",
      descripcion: "Diseños de estudio, medidas de asociación e impacto, lectura crítica." },
    { id: "nutricion", nombre: "Nutrición", color: "#1f7a52", grupo: "Grupo A",
      docentes: "", descripcion: "Prácticas e informes de nutrición." },
    { id: "inmunologia", nombre: "Inmunología e Inmunopatología", color: "#5b34b5", grupo: "",
      docentes: "", descripcion: "Informes grupales e inmunopatología." },
    { id: "anatomia", nombre: "Anatomía Humana II", color: "#b3184a", grupo: "",
      docentes: "", descripcion: "Material de estudio y repaso." },
    { id: "primeros-auxilios", nombre: "Primeros Auxilios y Emergencias", color: "#c55a11", grupo: "Grupo B",
      docentes: "", descripcion: "Protocolos y práctica de emergencias." }
  ],

  /* ---------- PRÁCTICAS ---------- */
  practicas: [
    {
      id: "bq-p09", curso: "bioquimica", numero: 9, fecha: "2026-11-18",
      titulo: "Perfil lipídico II",
      subtitulo: "Fraccionamiento de HDL y LDL, riesgo cardiovascular y criterios de obesidad clínica",
      portada: "material/bioquimica/p09/portada.jpg",
      resumen: "Con los sueros de la práctica 8, congelados, separamos las lipoproteínas por precipitación selectiva: los polianiones con Mg²⁺ precipitan las que tienen apo B y en el sobrenadante queda lo que se mide. Calculamos el HDL-c y el LDL-c por diferencia, los comparamos con las ecuaciones de Friedewald y de regresión, y aplicamos los nuevos criterios de obesidad clínica.",
      ideas: [
        ["Experimento 1", "HDL-c · 500 µL suero + 50 µL precipitante · 40 min a 2–10 °C · 3000 rpm · estándar 50 mg/dL · 505 nm"],
        ["Experimento 2", "LDL-c · 200 µL suero + 100 µL precipitante · 15 min a 20–25 °C · sobrenadante = HDL + VLDL · LDL = CT − sobrenadante"],
        ["Experimento 3", "LDL-c calculado: Friedewald (CT − HDL − TG/5) y regresión (0,974·CT − 0,160·TG − 0,968·HDL + 5,361)"],
        ["Experimento 4", "IMC solo criba; el exceso de grasa se confirma con cintura, ICC o ICT (Comisión de Lancet, 2025)"]
      ],
      formula: '<div class="formula">HDL-c = <span class="frac"><span>A muestra</span><span>A estándar</span></span> × 50 &nbsp;&nbsp;·&nbsp;&nbsp; LDL = CT − HDL − <span class="frac"><span>TG</span><span>5</span></span></div>',
      video: { archivo: "material/bioquimica/p09/video/Video_P09_Perfil_lipidico_II.mp4", youtube: "", duracion: "3 minutos y medio" },
      simulador: "fraccionamiento",
      simTitulo: "Mismo colesterol total, distinto riesgo",
      simLead: "Mueve el colesterol total, los triglicéridos y la absorbancia del HDL; o cambia a la pestaña de obesidad clínica.",
      informe: {
        archivos: [
          ["Informe completo (Word)", "material/bioquimica/p09/informe/Informe_P09_Perfil_lipidico_II_COMPLETO.docx"],
          ["Versión para escribir a mano (Word)", "material/bioquimica/p09/informe/Informe_P09_Perfil_lipidico_II_PARA_MANO.docx"]
        ],
        vista: ["material/bioquimica/p09/informe/vista/p-01.jpg", "material/bioquimica/p09/informe/vista/p-04.jpg",
                "material/bioquimica/p09/informe/vista/p-08.jpg", "material/bioquimica/p09/informe/vista/p-11.jpg"]
      },
      esquemas: [
        ["LDL aterogénica y HDL antiaterogénica", "De la LDL oxidada a la célula espumosa; la HDL retira colesterol.", "material/bioquimica/p09/esquemas/pared-arterial.mp4"],
        ["Precipitación selectiva del HDL", "Polianión + Mg²⁺ + apo B: sedimentan LDL y VLDL.", "material/bioquimica/p09/esquemas/precipitacion-hdl.mp4"],
        ["Precipitación de la LDL", "Solo precipita la LDL; en el sobrenadante quedan HDL y VLDL.", "material/bioquimica/p09/esquemas/precipitacion-ldl.mp4"],
        ["Lectura a 505 nm", "Mi muestra y el estándar: HDL-c = (0,413 / 0,329) × 50.", "material/bioquimica/p09/esquemas/espectrofotometro.mp4"],
        ["Del IMC al diagnóstico", "IMC, confirmación del exceso de grasa y obesidad clínica o preclínica.", "material/bioquimica/p09/esquemas/imc-diagnostico.mp4"]
      ],
      galeria: [
        ["mesa-materiales.jpg", "Mesa de trabajo"],
        ["reactivos-precipitantes.jpg", "Colesterol líquido y precipitantes de HDL y LDL"],
        ["micropipetas.jpg", "Micropipetas, puntas y tubos"],
        ["suero-precipitante.jpg", "500 µL de suero + 50 µL de precipitante"],
        ["mezcla-sin-invertir.jpg", "Mezcla sin invertir el tubo"],
        ["bano-maria.jpg", "Incubación en baño maría a 37 °C"],
        ["tubos-rosados.jpg", "Batería tras la reacción: problema rosado, blanco pálido"],
        ["lectura-estandar-hdl.jpg", "Estándar de HDL: A = 0,329"],
        ["lecturas-hdl.jpg", "Lecturas de HDL a 505 nm"],
        ["lecturas-ldl.jpg", "Lecturas del sobrenadante de LDL"],
        ["bateria-rotulada.jpg", "Batería de tubos rotulados"]
      ],
      /* Resultados anonimizados: "Yo" es mi muestra. hdl/ldl: [muestra, absorbancia(, CT, TG de la práctica 8)]; antropo: [muestra, sexo, peso kg, talla m, cintura cm, cadera cm] */
      resultados: {
        tipo: "fraccionamiento",
        hdl: { estandar: 0.329, conc: 50, datos: [["Yo",0.413],["V1",0.289],["V2",0.324],["V3",0.492]] },
        ldl: { estandar: 0.374, conc: 100, datos: [["Yo",0.358,160.77,67.13],["V1",0.134,150.83,328.67],["V2",0.123,202.21,134.27],["V3",0.110,167.96,125.87]] },
        antropo: [["Yo","M",69,1.68,81,90],["V2","M",72,1.71,90,96],["V4","M",63,1.73,81,95],["V5","F",78,1.71,94,111],["V6","F",79,1.58,82,105]]
      },
      casos: "fraccionamiento-lipidico",
      flashcards: "fraccionamiento-lipidico"
    },
    {
      id: "bq-p08", curso: "bioquimica", numero: 8, fecha: "2026-11-13",
      titulo: "Perfil lipídico I",
      subtitulo: "Determinación cuantitativa de colesterol total y triglicéridos en suero",
      portada: "material/bioquimica/p08/portada.jpg",
      resumen: "Obtuvimos suero por venopunción y centrifugación (4500 rpm, 5 min) y medimos los triglicéridos (GPO-PAP) y el colesterol total (CHOD-PAP) por métodos enzimático-colorimétricos de punto final. En ambos se forma quinonimina, de color rosado, cuya absorbancia es proporcional a la concentración.",
      ideas: [
        ["Muestra", "Venopunción → tubo sin anticoagulante → reposo 8 min → centrifugar 4500 rpm · 5 min → suero"],
        ["Experimento 1", "Triglicéridos · GPO-PAP · lectura a 505 nm · estándar 200 mg/dL"],
        ["Experimento 2", "Colesterol total · CHOD-PAP · lectura a 546 nm (en la práctica, 505 nm) · estándar 200 mg/dL"],
        ["Cálculo", "C = (A muestra / A estándar) × 200 · VLDL = TG / 5"]
      ],
      video: { archivo: "material/bioquimica/p08/video/Video_P08_Perfil_lipidico.mp4", youtube: "" },
      simulador: "perfil-lipidico",
      informe: {
        archivos: [
          ["Informe completo (Word)", "material/bioquimica/p08/informe/Informe_P08_Perfil_lipidico_COMPLETO.docx"],
          ["Versión para escribir a mano (Word)", "material/bioquimica/p08/informe/Informe_P08_Perfil_lipidico_PARA_MANO.docx"]
        ],
        vista: ["material/bioquimica/p08/informe/vista/p-01.jpg", "material/bioquimica/p08/informe/vista/p-02.jpg",
                "material/bioquimica/p08/informe/vista/p-07.jpg", "material/bioquimica/p08/informe/vista/p-13.jpg"]
      },
      esquemas: [
        ["¿Qué hay en el suero?", "Del tubo centrifugado a una lipoproteína por dentro.", "material/bioquimica/p08/esquemas/suero.mp4"],
        ["Del lípido al color rosado", "Reacciones GPO-PAP y CHOD-PAP hasta la quinonimina.", "material/bioquimica/p08/esquemas/reaccion.mp4"],
        ["Centrifugación", "4500 rpm · 5 min: suero, gel y coágulo.", "material/bioquimica/p08/esquemas/centrifuga.mp4"],
        ["¿Cómo lee el espectrofotómetro?", "Blanco, estándar y muestra; ley de Lambert-Beer.", "material/bioquimica/p08/esquemas/espectro.mp4"],
        ["La LPL descarga los triglicéridos", "VLDL → IDL → LDL en el capilar.", "material/bioquimica/p08/esquemas/transporte.mp4"]
      ],
      galeria: [
        ["mesa-materiales.jpg", "Micropipetas, ligaduras y descartador"],
        ["gradilla-tubos.jpg", "Tubos de vidrio rotulados"],
        ["espectrofotometro.jpg", "Espectrofotómetro GENESYS 150"],
        ["bano-maria.jpg", "Baño maría a 37 °C"],
        ["venopuncion.jpg", "Venopunción: bisel hacia arriba, 15–30°"],
        ["retiro-jeringa.jpg", "Retiro de la jeringa con aguja 21G"],
        ["bateria-tg.jpg", "Batería de tubos de triglicéridos"],
        ["incubacion.jpg", "Incubación en baño maría"],
        ["lectura-cubeta.jpg", "Cubeta en el espectrofotómetro"],
        ["pantalla-tg.jpg", "Lecturas ABS(505) de triglicéridos"],
        ["blanco-ct.jpg", "Blanco de colesterol: amarillo pálido"],
        ["estandar-ct.jpg", "Estándar de colesterol: rosado"],
        ["cubetas.jpg", "Cubetas de 1 cm"],
        ["lectura-ct.jpg", "Lectura de colesterol total"]
      ],
      /* Resultados anonimizados: "Yo" es mi muestra; el resto, voluntarios numerados */
      resultados: {
        tg: { estandar: 0.143, datos: [["V1",0.119],["V2",0.235],["V3",0.173],["V4",0.081],["V5",0.070],["Yo",0.048],["V6",0.116],["V7",0.058],["V8",0.096],["V9",0.038],["V10",0.090]] },
        ct: { estandar: 0.362, datos: [["V8",0.366],["V9",0.494],["V1",-0.025],["Yo",0.291],["V4",0.294],["V2",0.273],["V11",0.243],["V3",0.317],["V10",0.304],["V7",0.257],["V5",0.318]] }
      },
      casos: "perfil-lipidico",
      flashcards: "perfil-lipidico"
    }
  ],

  /* ---------- MATERIAL (biblioteca) ----------
     tipo: informe | video | simulador | esquema | casos | flashcards | presentacion | canva | documento | enlace */
  materiales: [
    { titulo: "Arcanos de guardia · juego de cartas en línea", curso: "bioquimica", tipo: "enlace", fecha: "2026-12-31",
      url: "arcanos/", descripcion: "Órganos, virus y remedios para jugar con amigos. Pon tu nombre y entra, sin cuenta." },
    { titulo: "Informe P09 · Perfil lipídico II (completo)", curso: "bioquimica", practica: "bq-p09", tipo: "informe", fecha: "2026-11-21",
      url: "material/bioquimica/p09/informe/Informe_P09_Perfil_lipidico_II_COMPLETO.docx", descripcion: "Word editable con ecuaciones, esquemas dibujados, figura de artículo y gráficos." },
    { titulo: "Informe P09 · versión para escribir a mano", curso: "bioquimica", practica: "bq-p09", tipo: "informe", fecha: "2026-11-22",
      url: "material/bioquimica/p09/informe/Informe_P09_Perfil_lipidico_II_PARA_MANO.docx", descripcion: "Mismo diseño, con cuadriculado para completar a mano." },
    { titulo: "Video · Perfil lipídico II", curso: "bioquimica", practica: "bq-p09", tipo: "video", fecha: "2026-11-22",
      url: "practica.html?id=bq-p09#video", descripcion: "3 min 24 s · narración, esquemas animados y resultados." },
    { titulo: "Simulador · fracciones del colesterol y obesidad clínica", curso: "bioquimica", practica: "bq-p09", tipo: "simulador", fecha: "2026-11-22",
      url: "practica.html?id=bq-p09#simulador", descripcion: "HDL, LDL (Friedewald y regresión), no-HDL, CT/HDL, IMC, ICC e ICT." },
    { titulo: "Esquemas animados P09", curso: "bioquimica", practica: "bq-p09", tipo: "esquema", fecha: "2026-11-22",
      url: "practica.html?id=bq-p09#esquemas", descripcion: "Pared arterial, precipitación de HDL y LDL, espectrofotómetro e IMC." },
    { titulo: "Casos clínicos · HDL, LDL y obesidad", curso: "bioquimica", practica: "bq-p09", tipo: "casos", fecha: "2026-11-22",
      url: "practica.html?id=bq-p09#casos", descripcion: "6 casos con retroalimentación." },
    { titulo: "Flashcards · perfil lipídico II", curso: "bioquimica", practica: "bq-p09", tipo: "flashcards", fecha: "2026-11-22",
      url: "practica.html?id=bq-p09#flashcards", descripcion: "16 tarjetas para repasar." },
    { titulo: "Informe P08 · Perfil lipídico I (completo)", curso: "bioquimica", practica: "bq-p08", tipo: "informe", fecha: "2026-11-14",
      url: "material/bioquimica/p08/informe/Informe_P08_Perfil_lipidico_COMPLETO.docx", descripcion: "Word editable con ecuaciones, esquemas y gráficos." },
    { titulo: "Informe P08 · versión para escribir a mano", curso: "bioquimica", practica: "bq-p08", tipo: "informe", fecha: "2026-11-14",
      url: "material/bioquimica/p08/informe/Informe_P08_Perfil_lipidico_PARA_MANO.docx", descripcion: "Mismo diseño, con cuadriculado para completar a mano." },
    { titulo: "Video · Perfil lipídico I", curso: "bioquimica", practica: "bq-p08", tipo: "video", fecha: "2026-11-15",
      url: "practica.html?id=bq-p08#video", descripcion: "4 min · narración, esquemas animados y resultados." },
    { titulo: "Simulador de perfil lipídico", curso: "bioquimica", practica: "bq-p08", tipo: "simulador", fecha: "2026-11-15",
      url: "practica.html?id=bq-p08#simulador", descripcion: "Absorbancia → TG, VLDL y colesterol total, con clasificación." },
    { titulo: "Esquemas animados P08", curso: "bioquimica", practica: "bq-p08", tipo: "esquema", fecha: "2026-11-15",
      url: "practica.html?id=bq-p08#esquemas", descripcion: "Suero, reacción de Trinder, centrífuga, espectrofotómetro y LPL." },
    { titulo: "Casos clínicos · dislipidemias", curso: "bioquimica", practica: "bq-p08", tipo: "casos", fecha: "2026-11-15",
      url: "practica.html?id=bq-p08#casos", descripcion: "6 casos con retroalimentación." },
    { titulo: "Flashcards · perfil lipídico", curso: "bioquimica", practica: "bq-p08", tipo: "flashcards", fecha: "2026-11-15",
      url: "practica.html?id=bq-p08#flashcards", descripcion: "16 tarjetas para repasar." }
  ]
};
