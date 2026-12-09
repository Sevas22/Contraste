/**
 * Undécima tanda de artículos del blog (semana del 2026-12-09).
 *
 * Diciembre es temporada de planeación: las marcas cierran el presupuesto del
 * año siguiente ahora. La tanda está armada alrededor de eso y de los huecos
 * que quedaban en el blog:
 *
 *   · Calendario comercial 2027: la consulta de la temporada, y la clase de
 *     artículo que una agencia puede poseer en su plaza. Long tail de
 *     planeación, que es cuando se decide a quién se contrata.
 *   · Barranquilla: cuarta ciudad de la serie, después de Medellín, Bogotá y
 *     Cali. El cliente corrigió en noviembre que la cobertura real son las
 *     nueve principales ciudades del país, así que la Costa entra.
 *   · Farmacias y droguerías: canal nuevo en el blog, con reglas propias y
 *     consultas sin responder en español.
 *   · Datos personales: el diferencial de esta tanda. Casi nadie lo escribe y
 *     es de lo primero que pregunta un área de mercadeo antes de firmar.
 *   · Informe de activación: long tail transaccional, en la línea de la
 *     tanda 9.
 *
 * CUIDADO CON LO LEGAL. El artículo de datos personales cita la Ley 1581 de
 * 2012 y el Decreto 1377 de 2013 —ambos verificados contra el Gestor
 * Normativo de Función Pública— y se queda en lo que esas normas dicen de
 * forma explícita: autorización previa, expresa e informada; finalidad
 * declarada; datos sensibles aparte. NO se inventan plazos, tarifas, umbrales
 * del RNBD ni procedimientos ante la SIC, porque cambian y las fuentes
 * encontradas se contradicen entre sí. El artículo dice de forma expresa que
 * no es asesoría legal.
 *
 * Lo mismo con farmacias: la publicidad de medicamentos y de productos con
 * registro sanitario tiene reglas propias, y el texto remite al área
 * regulatoria de la marca en vez de interpretarlas.
 *
 * FECHAS DE 2027 verificadas: Jueves Santo 25 y Viernes Santo 26 de marzo;
 * 1 de enero viernes; 1 de mayo sábado; diez lunes festivos. El resto
 * (Día de la Madre, Día del Padre, Amor y Amistad, Halloween, Black Friday)
 * sale de la convención colombiana aplicada a ese calendario. El Carnaval de
 * Barranquilla NO se fecha: es móvil y no hubo fuente que lo confirmara.
 *
 * Sobre Barranquilla: NO se atribuye a Contraste ninguna activación concreta
 * en la ciudad. Se describe cómo se opera la plaza y se apoya en la cobertura
 * que el propio cliente declaró. Los únicos casos propios citados siguen
 * siendo los de Antioquia, que están publicados en Instagram.
 *
 * Carga: node db/seed-posts-conexion.mjs --tanda=11 --escribir --publicar
 * Después: node db/enlaces-relacionados.mjs --escribir
 */

const L = {
  ig: 'https://www.instagram.com/agencia_contraste/',
  ley1581: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981',
  decreto1377: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=53646',
  // Nichos
  bebidas: '/marketing-btl-para-bebidas-degustacion-y-experiencia',
  inmobiliario: '/marketing-btl-inmobiliario-mas-leads-y-ventas',
  consumo: '/marketing-btl-consumo-masivo-mas-trafico-y-ventas',
  tecnologia: '/activaciones-btl-tecnologia-alto-impacto',
  faq: '/preguntas-frecuentes',
  contacto: '/#contacto',
  // Fundacionales
  queEsBtl: '/blog/que-es-btl-significado-y-ejemplos',
  ejemplos: '/blog/activaciones-de-marca-ejemplos-btl-antioquia',
  centros: '/blog/activaciones-btl-centros-comerciales-y-ferias',
  estrategias: '/blog/estrategias-btl-activaciones-con-resultados',
  queHace: '/blog/que-hace-una-agencia-btl',
  costos: '/blog/cuanto-cuesta-una-activacion-btl',
  equipo: '/blog/promotoras-e-impulsadoras-equipo-de-calle',
  leads: '/blog/del-lead-a-la-venta-despues-de-la-activacion',
  agenciaFirmar: '/blog/que-pedirle-a-una-agencia-btl-antes-de-firmar',
  // Canales y formatos
  degustaciones: '/blog/degustaciones-y-sampling-en-punto-de-venta',
  tat: '/blog/trade-marketing-en-canal-tradicional-tat',
  retail: '/blog/activaciones-btl-en-supermercados-y-retail',
  merchandising: '/blog/visual-merchandising-en-punto-de-venta',
  auditoria: '/blog/auditoria-de-punto-de-venta',
  pop: '/blog/material-pop-que-es-y-como-auditarlo',
  street: '/blog/street-marketing-y-marketing-de-guerrilla',
  roadshow: '/blog/roadshow-de-marca-que-es-y-cuando-conviene',
  mecanicas: '/blog/mecanicas-promocionales-btl',
  universidades: '/blog/activaciones-btl-en-universidades',
  patrocinio: '/blog/activacion-de-patrocinio',
  // Calendario y temporada
  finDeAno: '/blog/activaciones-btl-de-fin-de-ano',
  regreso: '/blog/activaciones-btl-regreso-a-clases',
  campanas: '/blog/campanas-btl-del-brief-a-la-calle',
  // Ciudades y territorio
  medellin: '/blog/agencia-btl-en-medellin',
  bogota: '/blog/agencia-btl-en-bogota',
  cali: '/blog/agencia-btl-en-cali',
  municipios: '/blog/activaciones-btl-en-municipios-de-antioquia',
  permisos: '/blog/permisos-para-activaciones-en-espacio-publico',
  puntos: '/blog/como-elegir-los-puntos-de-una-activacion',
  // Comercial
  contratar: '/blog/como-contratar-una-agencia-btl',
  cotizacion: '/blog/cotizacion-de-activacion-btl',
  cuantas: '/blog/cuantas-promotoras-necesita-una-activacion',
  errores: '/blog/errores-en-activaciones-btl',
  metricas: '/blog/como-medir-una-activacion-btl-sin-metricas-de-vanidad',
  digital: '/blog/btl-y-marketing-digital-como-se-potencian',
  // Esta tanda
  calendario: '/blog/calendario-comercial-2027-para-activaciones-btl',
  barranquilla: '/blog/agencia-btl-en-barranquilla',
  farmacias: '/blog/activaciones-btl-en-farmacias-y-droguerias',
  datosPersonales: '/blog/datos-personales-en-una-activacion-btl',
  informe: '/blog/informe-de-una-activacion-btl-que-debe-incluir',
}

export const posts = [
  /* ── 1 ─────────────────────────────────────────────────────────── */
  {
    slug: 'calendario-comercial-2027-para-activaciones-btl',
    publishedAt: '2026-12-09',
    title: 'Calendario comercial 2027 para activaciones BTL',
    excerpt:
      'Las fechas que mueven el consumo en Colombia el año que viene, mes a mes, y con cuánta antelación hay que empezar a montar cada una. Incluye los huecos del calendario, que suelen ser el mejor negocio.',
    metaDescription:
      'Calendario comercial 2027 en Colombia: qué mueve el consumo cada mes, cuándo arrancar cada activación BTL y dónde están los huecos del año.',
    coverUrl: '/media/blog/impulso-en-centro-comercial.jpg',
    location: 'Medellín, Antioquia',
    niches: ['consumo-masivo', 'bebidas'],
    keywords: [
      'calendario comercial 2027',
      'activaciones BTL 2027',
      'fechas comerciales Colombia',
      'planeación de campañas BTL',
      'agencia BTL',
    ],
    body: `Diciembre es cuando se decide el año siguiente. Los presupuestos se cierran ahora y, en la práctica, la diferencia entre una campaña que llega a tiempo al punto de venta y una que llega tarde casi nunca es el dinero: es haber mirado el calendario con tres meses de ventaja.

Esto no es una lista de festivos. Es el calendario desde el que se planea una operación de calle: qué mueve el consumo cada mes en Colombia, cuándo hay que empezar a montar y dónde están los huecos que casi nadie usa.

## Lo que manda más que las efemérides

Antes de las fechas, tres cosas que pesan más que cualquier celebración:

- **Las quincenas.** El consumo se concentra alrededor del 15 y del 30. La misma activación, en el mismo punto y con el mismo equipo, rinde la mitad un día 22.
- **Las primas.** Junio y diciembre cambian la capacidad de compra de medio país durante dos o tres semanas. Son las dos ventanas en que una marca puede jugar por encima de su precio habitual.
- **Los puentes.** 2027 trae diez lunes festivos. Cada uno vacía la ciudad y llena las carreteras y los centros comerciales de paso: según el producto, eso es una oportunidad o un día perdido.

## Primer semestre

**Enero: regreso a clases.** El grueso del país vuelve entre la última semana de enero y la primera de febrero. Mueve útiles, uniformes, loncheras, transporte y tecnología, y es una de las temporadas con mecánica más clara. Está desarrollado en [Activaciones BTL de regreso a clases](${L.regreso}).

**Febrero: Carnaval y cero festivos.** El Carnaval de Barranquilla es de fecha móvil —va atado a la Semana Santa— y arrastra consumo en toda la Costa durante varias semanas. Fuera del Caribe, febrero es un mes sin festivos nacionales y con la ciudad trabajando a ritmo completo: ideal para activaciones de rutina en punto de venta.

**Marzo: Semana Santa.** En 2027 cae en marzo, con Jueves Santo el 25 y Viernes Santo el 26. Es viaje, destino y canal tradicional en municipios; el retail de ciudad se enfría. Si la marca vive en tienda de barrio, es un gran mes. Ver [Trade marketing en canal tradicional](${L.tat}).

**Abril: el mes en blanco.** Como la Semana Santa se corre a marzo, 2027 deja abril sin festivos nacionales. Un mes entero de operación continua, sin la saturación de marcas que hay en octubre o noviembre.

**Mayo: Día de la Madre.** Segundo domingo del mes, el 9 en 2027. Es el pico comercial más fuerte del primer semestre en Colombia y arrastra categorías que no son obvias: belleza, electrodomésticos, restaurantes, telefonía.

**Junio: Día del Padre, prima y vacaciones.** Tercer domingo, el 20 en 2027. Llega con la prima de mitad de año y con el arranque de vacaciones escolares, así que el flujo se mueve de los corredores de oficina a los centros comerciales y a los destinos.

## Segundo semestre

**Julio: vacaciones.** Público familiar, con tiempo y sin prisa. Es el mes de las mecánicas largas: experiencias, retos, cosas que piden que la gente se quede. El marco está en [Estrategias BTL](${L.estrategias}).

**Agosto: ferias de ciudad.** La Feria de las Flores en Medellín y las fiestas locales de otras plazas concentran público en la calle de una forma que ningún centro comercial reproduce. Es territorio de [street marketing](${L.street}) y de [activación de patrocinio](${L.patrocinio}).

**Septiembre: Amor y Amistad.** Tercer sábado, el 18 en 2027. Mueve regalo de precio medio, confitería, licores y restaurantes. Septiembre tampoco tiene festivo nacional, así que el mes rinde completo.

**Octubre: Halloween.** El 31, que en 2027 cae domingo, lo que en la práctica estira la temporada a todo el fin de semana. Es la fecha con más disfraz, más decoración y más competencia por el mismo espacio.

**Noviembre: Black Friday y Cyberlunes.** El Black Friday cae el viernes siguiente al cuarto jueves de noviembre: el 26 en 2027. Es el mes donde más se nota si lo físico y lo digital están coordinados o van por su cuenta, que es justo lo que trabajamos en [BTL y marketing digital](${L.digital}).

**Diciembre: alumbrados, prima y Navidad.** El mes de más tráfico y más saturación del año. Todo cuesta más y todo compite con todo. Lo que funciona y lo que no está en [Activaciones BTL de fin de año](${L.finDeAno}).

![Montaje de temporada en la fachada de un punto de venta: inflables y banderas que se producen con semanas de antelación, no la víspera.](/media/blog/fachada-con-inflables.jpg)

## Con cuánta antelación hay que arrancar

El calendario de fechas es la mitad. La otra mitad es el calendario de montaje, que va hacia atrás:

- **Espacios en centros comerciales:** meses. Las mejores ubicaciones de diciembre se negocian a mitad de año. Ver [Activaciones en centros comerciales y ferias](${L.centros}).
- **Permisos de espacio público:** es el trámite más impredecible de toda la operación y el que más campañas retrasa. Ver [Permisos para activaciones en espacio público](${L.permisos}).
- **Producción de material:** semanas, y se alarga en temporada alta porque todos los proveedores están cargados. Ver [Material POP](${L.pop}).
- **Equipo:** seleccionar y formar promotoras toma más de lo que la gente calcula, y en diciembre el personal bueno ya está comprometido. Ver [Cuántas promotoras necesita una activación](${L.cuantas}).

Regla práctica: para una temporada grande, el brief debería estar cerrado ocho semanas antes. Cómo se arma, en [Campañas BTL: del brief a la calle](${L.campanas}).

## Los huecos del calendario

Lo que casi nadie aprovecha: febrero, abril y septiembre de 2027 no tienen festivos nacionales. Son meses de operación continua, con menos marcas peleando por el mismo espacio, tarifas más razonables y disponibilidad real de puntos y de equipo.

Para una marca que necesita presencia sostenida —y no un pico— esos meses rinden más por peso invertido que diciembre. La lógica de elegir cuándo y dónde está en [Cómo elegir los puntos de una activación](${L.puntos}).

## De calendario a plan

Tres pasos, en este orden:

1. **Elige dos o tres fechas, no diez.** Un calendario con doce activaciones de un día es ruido; con tres bien montadas se construye algo.
2. **Define qué tiene que pasar en cada una.** Prueba de producto, captura de datos, rotación en el punto: cada objetivo pide una mecánica distinta. Ver [Mecánicas promocionales BTL](${L.mecanicas}).
3. **Pon fecha de arranque, no sólo de ejecución.** La fecha que importa en la agenda es cuándo empieza el montaje.

¿Estás armando el plan de 2027? [Cuéntanos qué fechas tienes en la mira](${L.contacto}) y te decimos qué hace falta para llegar a tiempo.

## Fuentes

- [Instagram de Contraste Agencia](${L.ig})
- [Preguntas frecuentes](${L.faq})`,
    faqs: [
      {
        q: '¿Cuáles son las fechas comerciales más fuertes en Colombia?',
        a: 'El Día de la Madre en mayo y la temporada de diciembre son los dos picos mayores. Detrás vienen Amor y Amistad en septiembre, el regreso a clases de enero, el Día del Padre en junio, Halloween y el Black Friday de noviembre. A eso hay que sumarle las quincenas y las primas de junio y diciembre, que mueven el consumo más que varias efemérides juntas.',
      },
      {
        q: '¿Cuándo cae la Semana Santa en 2027?',
        a: 'En marzo: Jueves Santo el 25 y Viernes Santo el 26. Es un cambio relevante para planear, porque en 2025 y 2026 cayó en abril, y hace que abril de 2027 se quede sin festivos nacionales.',
      },
      {
        q: '¿Con cuánta antelación hay que planear una activación BTL?',
        a: 'Para una temporada grande, el brief debería estar cerrado unas ocho semanas antes. Los espacios en centros comerciales se negocian con meses de anticipación, los permisos de espacio público son impredecibles y la producción de material se alarga en temporada alta porque los proveedores están cargados.',
      },
      {
        q: '¿Conviene activar en los meses sin festivos?',
        a: 'Suele rendir más por peso invertido. Febrero, abril y septiembre de 2027 no tienen festivos nacionales: son meses de operación continua, con menos marcas compitiendo por el mismo espacio, tarifas más razonables y disponibilidad real de puntos y de personal.',
      },
      {
        q: '¿Cuántas activaciones debería tener un plan anual?',
        a: 'Pocas y bien montadas. Un calendario con doce activaciones de un día se diluye; con dos o tres temporadas bien ejecutadas se construye recordación y se puede medir qué pasó. La cantidad depende del presupuesto por punto, no al revés.',
      },
    ],
  },

  /* ── 2 ─────────────────────────────────────────────────────────── */
  {
    slug: 'agencia-btl-en-barranquilla',
    publishedAt: '2026-12-10',
    title: 'Agencia BTL en Barranquilla: activar en la Costa',
    excerpt:
      'La Costa no es el interior con más calor: cambian el horario, el canal, el tono y hasta la logística del material. Qué hay que entender de Barranquilla antes de montar una activación allí.',
    metaDescription:
      'Cómo se opera una activación BTL en Barranquilla: canales, horarios, calendario del Caribe, perfil del equipo y qué cuesta distinto en la Costa.',
    coverUrl: '/media/blog/promotoria-volanteo-punto-de-venta.jpg',
    location: 'Barranquilla, Atlántico',
    niches: ['consumo-masivo', 'bebidas'],
    keywords: [
      'agencia BTL Barranquilla',
      'activaciones BTL Barranquilla',
      'marketing BTL Costa Caribe',
      'agencias BTL',
      'activaciones de marca',
    ],
    body: `Barranquilla es la plaza donde más rápido se cae una campaña diseñada en otra ciudad. No por el presupuesto ni por el montaje: por el ritmo. Los horarios, el tono y el canal funcionan distinto, y una activación que ignora eso se nota desde el primer turno.

Esta es la cuarta plaza de la serie, después de [Medellín](${L.medellin}), [Bogotá](${L.bogota}) y [Cali](${L.cali}).

## Qué hay que entender de la plaza

**El calor organiza el día.** No es un detalle de confort: define a qué hora hay gente en la calle, cuánto dura un turno sin que el equipo se desgaste, cómo se conserva el producto en una degustación y qué material aguanta montado al sol. Las franjas útiles son más tempranas y más tardías que en el interior.

**El canal tradicional pesa muchísimo.** La tienda de barrio no es un complemento del retail moderno: en buena parte de la ciudad y del Atlántico es el canal principal. Operar aquí sin ruta de tiendas es dejar fuera a medio mercado. Está en [Trade marketing en canal tradicional](${L.tat}).

**La calle está viva y acepta la interrupción.** Lo que en otras plazas se siente invasivo, aquí se recibe bien si viene con gracia. Es terreno natural del [street marketing](${L.street}), siempre que el tono sea el de la ciudad y no una traducción.

**El calendario tiene su propio eje.** El Carnaval concentra actividad, patrocinio y consumo durante semanas, con una intensidad que no se parece al calendario comercial del resto del país. Planear la Costa con el calendario de Bogotá es planear mal. El resto del año está en [Calendario comercial 2027](${L.calendario}).

## Cómo se opera

El método no cambia —lo explicamos en [Campañas BTL: del brief a la calle](${L.campanas})— pero hay cuatro ajustes que no son opcionales:

1. **Equipo de la ciudad.** No gente trasladada: gente de ahí. El acento, el trato y el conocimiento del barrio abren conversaciones que un equipo de fuera tarda el doble en abrir. Ver [Promotoras e impulsadoras](${L.equipo}).
2. **Horarios reales, no los del manual.** Turnos partidos, arranque temprano y recuperación de la tarde. Un turno corrido de ocho horas al sol no produce ocho horas de contactos.
3. **Logística del material con holgura.** Si la producción sale del interior, el transporte añade días y riesgo. Lo que allá se resuelve en una mañana, aquí se decide con una semana de margen.
4. **Plan de clima.** Calor, humedad y aguaceros cortos. Todo lo que se monte a cielo abierto necesita un plan B escrito antes, no improvisado el día.

![Botarga y bandera de marca en calle. En plazas donde el espacio público se usa de verdad, la interrupción funciona si el tono es el de la ciudad.](/media/blog/botarga-y-bandera-en-calle.jpg)

## Los canales

- **Retail moderno**, con las reglas de cadena de siempre: negociación de espacio, protocolo de montaje y ventanas fijas. Ver [Activaciones BTL en supermercados y retail](${L.retail}).
- **Canal tradicional**, trabajado por ruta y con relación previa con el tendero. Es lo que más rinde en consumo masivo.
- **Centros comerciales**, que concentran el flujo con aire acondicionado, un factor que en el Caribe cambia el comportamiento de compra. Ver [Activaciones en centros comerciales y ferias](${L.centros}).
- **Espacio público**, con los permisos que fija cada autoridad local. Ver [Permisos para activaciones en espacio público](${L.permisos}).
- **Zonas universitarias**, con público joven y rutinas previsibles. Ver [Activaciones BTL en universidades](${L.universidades}).

## Qué cuesta distinto aquí

Si la marca opera desde Bogotá o Medellín, tres partidas cambian respecto al presupuesto del interior:

- **Traslado y almacenamiento de material.** Mover una estructura al Caribe y guardarla entre jornadas tiene un costo que no aparece en una cotización hecha para el interior.
- **Reposición.** Lo que se daña en ruta no se reemplaza el mismo día, así que hay que producir con margen.
- **Conservación de producto.** En degustaciones de alimentos o bebidas, la cadena de frío deja de ser un detalle. Ver [Degustaciones y sampling en punto de venta](${L.degustaciones}).

Lo que mueve el resto del presupuesto está en [Cuánto cuesta una activación BTL](${L.costos}), y cómo leer una propuesta, en [Cotización de activación BTL](${L.cotizacion}).

## Operar la Costa desde fuera

Se puede, y es lo normal: la mayoría de las marcas que activan en Barranquilla no tienen oficina allí. Lo que no funciona es coordinarlo a distancia sin equipo propio en la ciudad.

La forma que sí funciona es la misma de cualquier operación regional: dirección y método centralizados, ejecución local. Es la lógica con la que se cubren los [municipios de Antioquia](${L.municipios}) y la que sostiene cualquier [roadshow de marca](${L.roadshow}) de varias ciudades.

Contraste opera en las nueve principales ciudades del país, y la Costa entra en ese alcance con la misma estructura: equipo de la zona, supervisión propia y un solo informe para toda la campaña. Qué debe traer ese informe está en [Informe de una activación BTL](${L.informe}).

¿Tienes una campaña para Barranquilla o para la Costa? [Cuéntanos el objetivo](${L.contacto}) y te decimos cómo se arma.

## Fuentes

- [Instagram de Contraste Agencia](${L.ig})
- [Preguntas frecuentes](${L.faq})`,
    faqs: [
      {
        q: '¿Qué cambia al activar una marca en Barranquilla?',
        a: 'El horario, el canal y el tono. El calor define las franjas útiles y la duración de los turnos, el canal tradicional pesa más que en el interior, la calle acepta mejor la interrupción si el tono es el de la ciudad, y el Carnaval reordena el calendario del primer semestre.',
      },
      {
        q: '¿Se puede operar una activación en la Costa desde Bogotá o Medellín?',
        a: 'Sí, y es lo habitual. Lo que no funciona es coordinarla a distancia sin equipo en la ciudad. La fórmula es dirección y método centralizados con ejecución local: personal de la zona, supervisión propia y un solo informe para toda la campaña.',
      },
      {
        q: '¿Cuesta más activar en Barranquilla que en el interior?',
        a: 'Cambian tres partidas si la producción sale del interior: el traslado y almacenamiento del material, la reposición de lo que se daña en ruta —que no se reemplaza el mismo día— y la conservación del producto en degustaciones. El resto del presupuesto se comporta igual que en cualquier plaza.',
      },
      {
        q: '¿Qué canal funciona mejor en Barranquilla?',
        a: 'Para consumo masivo, el canal tradicional trabajado por ruta, porque la tienda de barrio concentra buena parte de la compra. El retail moderno y los centros comerciales funcionan bien para mecánicas con montaje, y el espacio público para alcance, con los permisos que fije la autoridad local.',
      },
      {
        q: '¿Cuándo conviene activar en la Costa?',
        a: 'El Carnaval concentra actividad y consumo durante varias semanas del primer semestre, con una intensidad propia del Caribe. Fuera de eso valen las fechas del calendario nacional —quincenas, primas de junio y diciembre, temporada escolar—, pero con horarios ajustados al clima.',
      },
    ],
  },

  /* ── 3 ─────────────────────────────────────────────────────────── */
  {
    slug: 'activaciones-btl-en-farmacias-y-droguerias',
    publishedAt: '2026-12-11',
    title: 'Activaciones BTL en farmacias y droguerías',
    excerpt:
      'Es el canal donde la gente llega con una necesidad concreta y le hace caso a quien está detrás del mostrador. Eso cambia la mecánica, el perfil del equipo y lo que se puede y no se puede decir.',
    metaDescription:
      'Cómo se activan marcas en farmacias y droguerías en Colombia: cadenas frente a independientes, mecánicas que funcionan y los límites de lo que se puede decir.',
    coverUrl: '/media/blog/exhibicion-de-marca-en-isla.jpg',
    location: 'Medellín, Antioquia',
    niches: ['consumo-masivo'],
    keywords: [
      'activaciones BTL farmacias',
      'BTL droguerías',
      'impulso en farmacias',
      'trade marketing farmacias',
      'agencia BTL',
    ],
    body: `La farmacia es el único canal masivo donde la gente entra con una necesidad concreta, pregunta y le hace caso a la respuesta. No llega a mirar: llega a resolver algo. Eso cambia por completo la mecánica, porque la conversión no depende de llamar la atención sino de estar presente en el momento en que alguien pide un consejo.

Si vienes de activar en supermercado, conviene leer primero [Activaciones BTL en supermercados y retail](${L.retail}): las reglas se parecen, pero el comportamiento del comprador no.

## Por qué este canal es distinto

**La compra es resolutiva.** El recorrido es corto y dirigido. Una mecánica que pide tres minutos de juego no cabe aquí; una que resuelve una duda en treinta segundos, sí.

**Hay un tercero que decide.** El dependiente, el auxiliar o el regente influye en la elección más que cualquier pieza gráfica. Una marca que no trabaja con esa persona está comprando visibilidad para que la recomendación favorezca a otra.

**El surtido es más denso.** En pocos metros caben decenas de referencias de la misma categoría. La [exhibición](${L.merchandising}) importa más que en cualquier otro canal, y perder el espacio bueno equivale a desaparecer.

**La repetición es alta.** La gente vuelve a la misma droguería del barrio. Una presencia sostenida rinde más que una activación grande de un solo día.

## Cadenas y droguerías independientes

Son dos canales que se trabajan distinto:

**Cadenas.** Negociación central, protocolo de montaje, calendario de espacios y reportes de rotación. Se parece al retail moderno: todo se acuerda arriba y se ejecuta igual en cada punto. Da escala y datos, y cuesta lo que cuesta un acuerdo nacional.

**Droguerías independientes y de barrio.** Se trabajan una por una, por ruta y con relación previa, igual que el [canal tradicional](${L.tat}). Más lento de montar, mucho más barato por punto y con una ventaja que las cadenas no dan: el dependiente conoce a su clientela por el nombre.

Para la mayoría de las marcas la respuesta no es elegir, sino repartir: cadenas para cobertura y datos, independientes para profundidad en zonas concretas. Cómo se decide eso está en [Cómo elegir los puntos de una activación](${L.puntos}).

![Aplicación de producto sobre la piel de una clienta: en dermocosmética y cuidado personal, la prueba en punto es la mecánica que mejor convierte.](/media/blog/aplicacion-de-producto-a-cliente.jpg)

## Qué funciona

- **Asesoría en punto.** Una persona formada que resuelve dudas reales de la categoría —piel, cuidado personal, suplementos— convierte mucho mejor que una promotora que recita beneficios. El perfil está en [Promotoras e impulsadoras](${L.equipo}).
- **Demostración y prueba.** En dermocosmética y cuidado personal, probar el producto sobre la piel es la mecánica con mejor conversión del canal.
- **Sampling de prueba real.** Muestras de tamaño suficiente para que el producto se use varias veces. Una muestra que no alcanza para notar el efecto no genera recompra. Ver [Degustaciones y sampling](${L.degustaciones}).
- **Capacitación al personal del punto.** Lo más rentable y lo que menos se hace. Media hora con el equipo de la droguería rinde durante meses, porque esa persona va a recomendar algo todos los días.
- **Material de exhibición pensado para espacio pequeño.** Nada de estructuras: piezas que caben en mostrador o en góndola sin pelearse con el surtido. Ver [Material POP](${L.pop}).

## Los límites: lo que no se puede decir

Esta es la diferencia más importante frente a cualquier otro canal, y la que más problemas genera cuando se ignora.

La publicidad de medicamentos y de productos con registro sanitario tiene reglas propias en Colombia, y lo que una marca puede afirmar sobre su producto —efectos, indicaciones, comparaciones— está acotado por esa normativa y por el registro concreto de cada referencia. Un cosmético, un suplemento y un medicamento de venta libre no admiten el mismo discurso, aunque compartan estante.

En la práctica, esto significa tres cosas:

1. **El guion se valida con el área regulatoria de la marca antes de salir a calle**, no después. No es un trámite: es lo que evita que una promotora prometa algo que el producto no puede prometer.
2. **El equipo se forma sobre ese guion**, con instrucción explícita de qué no decir y de cuándo remitir a un profesional de la salud.
3. **Nadie improvisa consejo clínico.** Una activación informa sobre el producto; no diagnostica ni recomienda tratamientos.

Los requisitos exactos dependen de la categoría y del registro de cada producto, así que la validación la hace el área regulatoria o legal de la marca. No es algo que una agencia deba interpretar por su cuenta.

## Cómo se mide

Las métricas del canal son más duras que en otros sitios, y eso juega a favor:

- **Rotación por punto antes y después.** El dato existe, sobre todo en cadena.
- **Conversión por contacto**, no contactos a secas. Ver [Cómo medir una activación BTL](${L.metricas}).
- **Recompra**, que en este canal es la métrica que importa: el producto se evalúa en casa, no en el mostrador.
- **Estado de la exhibición en el tiempo**, que se verifica con [auditoría de punto de venta](${L.auditoria}).

Y si la mecánica captura datos de quien prueba el producto, conviene revisar antes [Datos personales en una activación](${L.datosPersonales}): en categorías de salud y bienestar es fácil terminar pidiendo datos sensibles sin darse cuenta.

¿Tienes una marca que vive en farmacia y quieres que se mueva en el punto? [Cuéntanos qué categoría es](${L.contacto}) y armamos la mecánica.

## Fuentes

- [Instagram de Contraste Agencia](${L.ig})
- [Preguntas frecuentes](${L.faq})`,
    faqs: [
      {
        q: '¿Qué tiene de distinto activar una marca en farmacias?',
        a: 'Que la compra es resolutiva y hay un tercero que influye: el dependiente o regente recomienda, y su opinión pesa más que cualquier pieza gráfica. Además el recorrido es corto, el surtido es denso en pocos metros y la gente repite droguería, así que la presencia sostenida rinde más que un evento grande de un día.',
      },
      {
        q: '¿Conviene trabajar cadenas o droguerías independientes?',
        a: 'Lo habitual es repartir. Las cadenas dan cobertura, protocolo y datos de rotación, con una negociación central. Las independientes se trabajan por ruta, cuestan una fracción por punto y aportan algo que la cadena no da: un dependiente que conoce a su clientela y recomienda.',
      },
      {
        q: '¿Qué mecánicas funcionan mejor en este canal?',
        a: 'La asesoría en punto con personal formado en la categoría, la demostración o prueba del producto —especialmente en dermocosmética—, el sampling con muestra suficiente para generar recompra y la capacitación al personal de la droguería, que es lo más rentable y lo que menos se hace.',
      },
      {
        q: '¿Hay límites a lo que se puede decir sobre el producto?',
        a: 'Sí. La publicidad de medicamentos y de productos con registro sanitario tiene reglas propias, y lo que se puede afirmar depende de la categoría y del registro de cada referencia. El guion se valida con el área regulatoria o legal de la marca antes de salir a calle, y el equipo se forma sobre qué no decir y cuándo remitir a un profesional de la salud.',
      },
      {
        q: '¿Cómo se mide una activación en farmacias?',
        a: 'Con rotación por punto antes y después, conversión por contacto en lugar de contactos a secas, recompra —que es la métrica real del canal, porque el producto se evalúa en casa— y verificación del estado de la exhibición en el tiempo mediante auditoría de punto de venta.',
      },
    ],
  },

  /* ── 4 ─────────────────────────────────────────────────────────── */
  {
    slug: 'datos-personales-en-una-activacion-btl',
    publishedAt: '2026-12-12',
    title: 'Datos personales en una activación: qué exige la ley',
    excerpt:
      'En muchas campañas la base de datos es el entregable que más vale, y es también donde más fácil se incumple. Qué pide la ley colombiana, quién responde y cómo se hace bien en calle.',
    metaDescription:
      'Captura de datos personales en activaciones BTL en Colombia: qué exige la Ley 1581 de 2012, quién responde entre marca y agencia, y cómo hacerlo bien.',
    coverUrl: '/media/blog/asesoria-de-marca-en-punto.jpg',
    location: 'Medellín, Antioquia',
    niches: ['consumo-masivo', 'inmobiliario'],
    keywords: [
      'datos personales activación BTL',
      'habeas data Colombia',
      'Ley 1581 de 2012',
      'captura de datos en eventos',
      'base de datos activación',
    ],
    body: `En buena parte de las campañas, la base de datos es el entregable que más vale. En vivienda, en servicios y en tecnología, a veces es el único que la marca va a usar durante meses después de que se desmonte el stand.

Y es, a la vez, donde más fácil se incumple: un formulario mal redactado, un celular pedido sin decir para qué o una lista que circula por chat entre tres personas convierten un activo en un problema.

**Esto no es asesoría legal.** Es lo que una marca y una agencia necesitan tener claro antes de salir a calle, con las normas citadas para que cada quien lo valide con su área jurídica.

## Qué dice la ley

El marco general es la [Ley 1581 de 2012](${L.ley1581}), reglamentada parcialmente por el [Decreto 1377 de 2013](${L.decreto1377}), que después quedó compilado en el Decreto 1074 de 2015. De ahí salen cuatro reglas que afectan directamente lo que pasa en una mesa de activación:

**1. Hace falta autorización, y tiene apellidos.** La ley define la autorización como el consentimiento *previo, expreso e informado* del titular. No es una casilla escondida ni un «al participar aceptas»: la persona tiene que saber que está entregando sus datos y decir que sí.

**2. Se pide a más tardar en el momento de recoger los datos.** No después, cuando ya están en la hoja de cálculo. En calle eso significa que la autorización vive en el mismo formulario donde se escribe el dato.

**3. Hay que decir qué se recoge y para qué.** La finalidad se informa al momento de pedir los datos. Y si más adelante la marca quiere usarlos para otra cosa, necesita una autorización nueva: la de un sorteo no cubre la base de telemercadeo del año siguiente.

**4. Nada de medios engañosos.** El decreto prohíbe de forma expresa recoger datos mediante medios engañosos o fraudulentos. Una mecánica que pide el documento «para validar» algo que no se valida entra justo ahí.

Y un punto aparte: los **datos sensibles** —los que revelan salud, origen étnico, convicciones, datos biométricos y similares— tienen un régimen más estricto, y ninguna actividad puede condicionarse a que la persona los entregue. En una activación esto importa más de lo que parece: una encuesta de salud en una marca de bienestar, una foto tratada como dato biométrico o una pregunta sobre condición física no son campos inocentes.

## Quién responde: la marca o la agencia

La ley distingue dos papeles, y conviene dejarlos por escrito antes de la campaña:

- **El responsable del tratamiento** decide para qué se usan los datos. En una activación, normalmente es la marca.
- **El encargado del tratamiento** los procesa por cuenta del responsable. Ese suele ser el rol de la agencia: captura, digitaliza y entrega.

Que la agencia sea quien está en la mesa no traslada la responsabilidad. Por eso el contrato debería decir de forma explícita quién es quién, con qué finalidad se recogen los datos, cómo se entregan y qué pasa con las copias cuando la campaña termina.

Hay además un **Registro Nacional de Bases de Datos** ante la Superintendencia de Industria y Comercio. A quién obliga y en qué plazos depende de la norma vigente y ha cambiado varias veces, así que es exactamente la clase de dato que hay que confirmar con el área legal de la marca y con la propia Superintendencia, no con un blog.

![Mesa de activación con producto y material de registro. La autorización de tratamiento de datos vive en el mismo formulario donde se escribe el dato.](/media/blog/mesa-de-producto-en-activacion.jpg)

## Cómo se hace bien en calle

Lo que convierte las reglas en operación:

- **La autorización, visible y en el mismo formulario.** Redactada en español normal, no en letra de seis puntos. Si la persona no la lee, tampoco está informada.
- **Pedir sólo lo que se va a usar.** Cada campo de más baja la tasa de diligenciamiento y aumenta el riesgo. Si la marca no va a llamar, el teléfono sobra. Si no va a enviar nada físico, la dirección sobra.
- **Cuidado con el documento de identidad.** Se pide cuando hay una razón real —un sorteo con entrega de premio, por ejemplo—, no por costumbre.
- **Menores de edad.** Tienen tratamiento especial y no se resuelve con un formulario igual al de adultos. Si la mecánica apunta a niños, hay que diseñarla con el área legal desde el principio. Es un punto que aparece seguido en [activaciones de regreso a clases](${L.regreso}).
- **Digital en lugar de papel.** Un formulario en tableta o por código QR deja registro de la aceptación, evita el error de transcripción y hace la entrega más limpia. Encaja con lo que contamos en [BTL y marketing digital](${L.digital}).
- **Una sola vía de entrega.** La base va de la agencia a la marca por un canal acordado, y las copias de trabajo se borran. Fotos de planillas circulando en chats es el incumplimiento más común que se ve en calle.
- **El equipo sabe explicarlo.** Una promotora que puede responder «¿para qué quieren mi correo?» en una frase clara consigue más registros, no menos. Está en la línea de lo que trabajamos en [Promotoras e impulsadoras](${L.equipo}).

## Los errores que más se repiten

1. **Pedir datos sin mecánica que los justifique.** Si la persona no entiende qué gana, el dato llega falso. Media base con correos inventados no es una base.
2. **Usar la base para algo distinto de lo que se dijo.** Es el incumplimiento más frecuente y el más fácil de evitar.
3. **No definir quién borra qué.** Terminada la campaña, las copias intermedias se quedan en computadores y teléfonos de gente que ya no trabaja en el proyecto.
4. **Medir la captura por volumen.** Dos mil registros sin consentimiento claro valen menos que trescientos bien hechos. Es la misma lógica de [medir sin métricas de vanidad](${L.metricas}).

## Qué pedirle a la agencia

Cuatro cosas concretas, antes de firmar:

1. El **texto de autorización** que va a usar en el formulario, para que lo revise el área legal de la marca.
2. El **protocolo de captura**: en qué soporte, quién lo custodia durante la jornada y cómo viaja.
3. La **forma y el plazo de entrega** de la base, y el compromiso de borrado de copias.
4. La **formación del equipo** sobre qué puede y qué no puede decir al pedir los datos.

Lo demás que conviene exigir antes de contratar está en [Qué pedirle a una agencia BTL antes de firmar](${L.agenciaFirmar}) y en [Cómo contratar una agencia BTL](${L.contratar}). Y cómo debe llegar la base al cierre, en [Informe de una activación BTL](${L.informe}).

¿Tu campaña depende de la base de datos que salga de la calle? [Cuéntanos la mecánica](${L.contacto}) y la armamos para que el dato sirva y esté bien pedido.

## Fuentes

- [Ley 1581 de 2012 — Gestor Normativo, Función Pública](${L.ley1581})
- [Decreto 1377 de 2013 — Gestor Normativo, Función Pública](${L.decreto1377})
- [Preguntas frecuentes](${L.faq})`,
    faqs: [
      {
        q: '¿Se pueden pedir datos personales en una activación BTL?',
        a: 'Sí, con autorización del titular. La Ley 1581 de 2012 la define como un consentimiento previo, expreso e informado, que debe pedirse a más tardar en el momento de recoger los datos, informando qué se recoge y con qué finalidad. En calle eso significa que la autorización va en el mismo formulario donde se escribe el dato.',
      },
      {
        q: '¿Quién responde por la base de datos, la marca o la agencia?',
        a: 'La ley distingue entre el responsable del tratamiento, que decide para qué se usan los datos —normalmente la marca—, y el encargado, que los procesa por su cuenta, que suele ser la agencia. Que la agencia esté en la mesa no traslada la responsabilidad, por eso conviene dejar ambos papeles por escrito en el contrato.',
      },
      {
        q: '¿Se puede usar después la base para otra campaña?',
        a: 'No con la misma autorización. La finalidad se informa al recoger los datos, y si la marca quiere usarlos para algo distinto necesita una autorización nueva. La de un sorteo no cubre una base de telemercadeo posterior.',
      },
      {
        q: '¿Qué datos no conviene pedir en una activación?',
        a: 'Los que no se van a usar, porque cada campo de más baja el diligenciamiento y aumenta el riesgo. El documento de identidad sólo cuando hay una razón real, como la entrega de un premio. Y los datos sensibles tienen régimen especial: ninguna actividad puede condicionarse a que la persona los entregue.',
      },
      {
        q: '¿Qué hay que pedirle a la agencia sobre el manejo de datos?',
        a: 'El texto de autorización que usará en el formulario, para que lo revise el área legal de la marca; el protocolo de captura y custodia durante la jornada; la forma, el plazo de entrega de la base y el compromiso de borrado de copias; y la formación del equipo sobre qué puede decir al pedir los datos.',
      },
    ],
  },

  /* ── 5 ─────────────────────────────────────────────────────────── */
  {
    slug: 'informe-de-una-activacion-btl-que-debe-incluir',
    publishedAt: '2026-12-13',
    title: 'Informe de una activación BTL: qué debe incluir',
    excerpt:
      'El cierre de una campaña no es un álbum de fotos bonitas. Qué tiene que entregar una agencia cuando termina la operación, en qué plazo y cómo pedirlo desde el brief para que llegue completo.',
    metaDescription:
      'Qué debe incluir el informe de una activación BTL: cifras por punto, evidencia, base de datos, incidencias y recomendaciones, y en qué plazo se entrega.',
    coverUrl: '/media/blog/inflable-de-marca-en-punto-de-venta.jpg',
    location: 'Medellín, Antioquia',
    niches: ['consumo-masivo', 'tecnologia'],
    keywords: [
      'informe de activación BTL',
      'reporte de activación de marca',
      'resultados de una activación',
      'medición BTL',
      'agencia BTL',
    ],
    body: `Hay una prueba sencilla para saber si una agencia midió o sólo ejecutó: pedirle el informe. Si lo que llega es una presentación con veinte fotos sonrientes y un total de contactos, la campaña no se midió. Si lo que llega permite decidir qué hacer distinto la próxima vez, sí.

El informe es el único producto de la campaña que sobrevive a la campaña. Las estructuras se desmontan, el equipo se va, y lo que queda en la marca es ese documento y la base de datos.

## Lo que no es un informe

Tres cosas que se entregan como informe y no lo son:

- **El álbum de fotos.** La evidencia visual hace parte, pero fotografía no es medición.
- **El total agregado.** «4.300 contactos» no dice nada sin el desglose: cuatro puntos con mil cada uno y un punto con cuatro mil son dos campañas distintas.
- **El resumen de lo que se hizo.** Un recuento de actividades es un parte de ejecución, no un informe de resultados.

El marco de qué medir y qué ignorar está en [Cómo medir una activación BTL sin métricas de vanidad](${L.metricas}).

![Demostración de producto en stand. Cada interacción como esta es una línea del informe: punto, hora, qué preguntó la persona y en qué terminó.](/media/blog/demostracion-de-producto-en-stand.jpg)

## Qué debe incluir

**1. Lo planeado contra lo ejecutado.** Puntos, fechas, turnos y personal previstos frente a los reales. Es la primera página y la que más se omite, porque es la que obliga a explicar lo que no salió.

**2. Las cifras, abiertas por punto y por día.** Como mínimo: contactos, interacciones efectivas, muestras o piezas entregadas, conversiones de la mecánica y costo por contacto. El valor está en el desglose, porque ahí se ve qué punto rindió y cuál hay que sacar del plan. Qué compone ese costo está en [Cuánto cuesta una activación BTL](${L.costos}).

**3. La conversión, no sólo el alcance.** Cuánta gente pasó, cuánta se detuvo, cuánta interactuó, cuánta dejó datos o compró. El embudo completo, aunque los números del final sean pequeños.

**4. Lo cualitativo de calle.** Es lo que ninguna plataforma digital puede dar y casi nadie documenta: qué preguntó la gente, qué objeción se repitió, qué referencia pidieron y no estaba, qué hacía la competencia en el mismo punto. En varias campañas vale más que las cifras.

**5. La evidencia, identificada.** Fotos y video con punto, fecha y hora, no sueltas. Incluye el montaje terminado, no sólo los momentos buenos. Para campañas con exhibición va acompañada de la verificación de [auditoría de punto de venta](${L.auditoria}).

**6. La base de datos, si la hubo.** Entregada por el canal acordado y con el soporte de autorización. Las condiciones están en [Datos personales en una activación](${L.datosPersonales}).

**7. Las incidencias.** Lo que falló: un punto que no abrió, material que llegó tarde, clima, un permiso que se cayó. Una agencia que no reporta incidencias no es que no las tenga.

**8. Inventario de material.** Qué se entregó, qué sobró y en qué estado quedó lo reutilizable. Es dinero de la próxima campaña. Ver [Material POP](${L.pop}).

**9. Recomendaciones concretas.** Tres o cuatro decisiones para la próxima, con su razón: qué punto repetir, qué mecánica ajustar, qué horario cambiar. Sin esto el informe es un archivo; con esto es una herramienta de planeación.

## En qué plazo

Lo razonable es un **reporte diario corto** durante la operación —cifras del día e incidencias, para corregir sobre la marcha— y el **informe completo dentro de la semana siguiente** al cierre.

Un informe que llega un mes después ya no sirve para decidir nada: el presupuesto siguiente se definió sin él. Y el reporte diario no es burocracia: es lo que permite mover un punto que no está rindiendo cuando todavía quedan jornadas por delante.

## Cómo pedirlo desde el brief

El informe no se arregla al final; se define al principio. En el brief hay que dejar escrito:

- **Qué se va a medir y cómo se cuenta.** Si «contacto» no está definido, cada supervisor lo cuenta distinto y el total no significa nada.
- **Quién registra en calle.** Planilla, aplicación o tableta, y quién consolida.
- **Con qué frecuencia llega el reporte** y en qué formato.
- **Qué incluye la entrega final**, incluidas la evidencia y la base de datos.

Cómo se arma ese brief está en [Campañas BTL: del brief a la calle](${L.campanas}), y qué exigir antes de firmar, en [Qué pedirle a una agencia BTL antes de firmar](${L.agenciaFirmar}).

## Qué hacer con el informe

Un informe que se archiva sin leer cuesta lo mismo que uno bueno. Tres usos reales:

1. **Decidir el siguiente plan.** Puntos que repiten, puntos que salen, mecánica que se ajusta. Ver [Cómo elegir los puntos de una activación](${L.puntos}).
2. **Alimentar al equipo comercial.** Las objeciones de calle son material directo para ventas, y los leads tienen una ventana corta. Está en [Del lead a la venta](${L.leads}).
3. **Comparar entre campañas.** El valor compuesto aparece en la tercera o la cuarta: con el mismo formato de informe se puede comparar, y ahí es donde la inversión empieza a afinarse de verdad.

Los fallos que un buen informe deja al descubierto están en [Errores en activaciones BTL](${L.errores}).

¿Vas a contratar una activación y quieres saber qué te van a entregar al final? [Cuéntanos qué necesitas medir](${L.contacto}) y te decimos cómo se reporta.

## Fuentes

- [Instagram de Contraste Agencia](${L.ig})
- [Preguntas frecuentes](${L.faq})`,
    faqs: [
      {
        q: '¿Qué debe entregar una agencia al terminar una activación?',
        a: 'Lo planeado contra lo ejecutado, las cifras abiertas por punto y por día, el embudo de conversión, lo cualitativo de calle, evidencia identificada con punto y fecha, la base de datos con su soporte de autorización, las incidencias, el inventario de material sobrante y tres o cuatro recomendaciones concretas para la próxima campaña.',
      },
      {
        q: '¿En cuánto tiempo debe llegar el informe de una activación?',
        a: 'Un reporte diario corto durante la operación, con cifras e incidencias, y el informe completo dentro de la semana siguiente al cierre. Un informe que llega un mes después ya no sirve para decidir, porque el presupuesto siguiente se definió sin él.',
      },
      {
        q: '¿Por qué no basta con el total de contactos?',
        a: 'Porque el total esconde las diferencias que importan: cuatro puntos con mil contactos cada uno y un punto con cuatro mil son dos campañas distintas, y sólo el desglose por punto y por día permite saber qué repetir y qué sacar del plan.',
      },
      {
        q: '¿Cómo se pide un buen informe desde el brief?',
        a: 'Definiendo qué se va a medir y cómo se cuenta cada métrica —si «contacto» no está definido, cada supervisor lo cuenta distinto—, quién registra en calle y en qué soporte, con qué frecuencia llega el reporte y qué incluye la entrega final, incluidas evidencia y base de datos.',
      },
      {
        q: '¿Para qué sirve el informe después de la campaña?',
        a: 'Para decidir el siguiente plan, alimentar al equipo comercial con las objeciones y los leads de calle mientras la ventana sigue abierta, y comparar entre campañas. Con el mismo formato de informe, el valor aparece en la tercera o la cuarta: ahí es cuando la inversión empieza a afinarse de verdad.',
      },
    ],
  },
]
