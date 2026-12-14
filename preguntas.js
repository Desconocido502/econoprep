/* =========================================================
   BANCO DE PREGUNTAS — Economía General (FAUSAC)
   Basado en: Primera clase, Historia del pensamiento económico,
   La inflación, Ciclos económicos y crisis, El dinero,
   Los modos de producción y el 1er Examen Parcial (junio 2026).
   En las preguntas de opción múltiple la PRIMERA opción es la
   correcta; la app las mezcla al azar.
   ========================================================= */

const TEMAS = {
  fund:  { nombre: "Fundamentos de economía", color: "#0d9488" },
  hist:  { nombre: "Historia del pensamiento económico", color: "#6366f1" },
  infl:  { nombre: "Inflación y deflación", color: "#e11d48" },
  ciclo: { nombre: "Ciclos económicos y crisis", color: "#f59e0b" },
  din:   { nombre: "El dinero", color: "#0284c7" },
  modos: { nombre: "Modos de producción y sistemas", color: "#7c3aed" }
};

const BANCO = [];
let _id = 0;
function M(tema, pregunta, opciones, explicacion, fuente, ex) {
  BANCO.push({ id: ++_id, tema, tipo: "mc", pregunta, opciones, correcta: 0, explicacion, fuente, ex: !!ex });
}
function V(tema, pregunta, verdadero, explicacion, fuente, ex) {
  BANCO.push({ id: ++_id, tema, tipo: "vf", pregunta, opciones: ["Verdadero", "Falso"], correcta: verdadero ? 0 : 1, explicacion, fuente, ex: !!ex });
}

/* ---------------- FUNDAMENTOS (24) ---------------- */
M("fund", "¿Cuáles son los tres problemas básicos de toda economía?",
  ["¿Qué producir?, ¿cómo producirlo? y ¿para quién producirlo?", "¿Cuánto vender?, ¿dónde vender? y ¿cuándo vender?", "¿Qué importar?, ¿qué exportar? y ¿cuánto ahorrar?", "¿Quién consume?, ¿cuánto cuesta? y ¿quién paga?"],
  "Toda sociedad debe decidir qué bienes producir, con qué técnica y cómo repartirlos.", "Clase 1 · Tres problemas básicos");
M("fund", "¿Cuál es la definición de Economía vista en clase?",
  ["Ciencia social que estudia cómo personas, empresas y gobiernos administran recursos escasos para producir, distribuir y consumir bienes y servicios que satisfacen necesidades humanas", "Ciencia exacta que estudia exclusivamente el dinero y los bancos", "Disciplina que estudia únicamente el comercio entre países", "Arte de acumular riqueza de forma ilimitada"],
  "Clave: ciencia SOCIAL + recursos ESCASOS + necesidades humanas.", "Clase 1 · Economía", true);
M("fund", "¿Quién definió la economía como «el estudio de la humanidad en las actividades ordinarias de la vida»?",
  ["Alfred Marshall", "Adam Smith", "Karl Marx", "John Maynard Keynes"],
  "La cita es de Alfred Marshall, creador de las herramientas de la microeconomía.", "Clase 1 · Alfred Marshall");
M("fund", "¿Qué es la escasez?",
  ["La situación en que los recursos son limitados frente a necesidades humanas ilimitadas", "La desaparición total de un producto del mercado", "Un exceso de oferta de bienes", "El aumento generalizado de los precios"],
  "La escasez es la razón de ser de la economía: no alcanza para todo, hay que elegir.", "Clase 1 · ¿Ciencia sombría?", true);
M("fund", "¿Qué es el costo de oportunidad?",
  ["El valor de la mejor alternativa a la que se renuncia al tomar una decisión", "El costo total de producir un bien", "El precio al que se vende un producto en el mercado", "La ganancia que se espera obtener de una inversión"],
  "Elegir algo implica sacrificar la siguiente mejor opción; ese sacrificio es el costo de oportunidad.", "Clase 1 · Costo de oportunidad", true);
M("fund", "¿Cuál de los siguientes NO es un factor de la producción según la clase?",
  ["La inflación", "El trabajo", "La tecnología", "La iniciativa empresarial"],
  "Factores: recursos naturales (tierra), trabajo, capital físico, tecnología e iniciativa empresarial.", "Clase 1 · Factores de la producción", true);
M("fund", "Como factor de la producción, el «trabajo» es:",
  ["El esfuerzo humano", "Todo lo generado por el ser humano", "La tierra y todo lo que produce", "La forma en que se combinan los recursos"],
  "Trabajo = esfuerzo humano (físico e intelectual).", "Clase 1 · Factores de la producción");
M("fund", "Como factor de la producción, el «capital físico» es:",
  ["Todo lo generado por el ser humano (máquinas, herramientas, edificios)", "El dinero ahorrado en los bancos", "El esfuerzo humano", "Los recursos naturales del país"],
  "Capital físico = bienes producidos por el ser humano que sirven para producir otros bienes.", "Clase 1 · Factores de la producción");
M("fund", "¿Qué factor de la producción define cómo se combinan la tierra, el trabajo y el capital?",
  ["La tecnología", "La iniciativa empresarial", "Los recursos naturales", "El capital físico"],
  "La tecnología determina la forma de combinar los recursos tradicionales.", "Clase 1 · Factores de la producción");
M("fund", "La «iniciativa empresarial» es:",
  ["El esfuerzo utilizado para coordinar la producción y la venta de bienes o servicios", "La tierra y lo que genera", "Todo lo fabricado por el ser humano", "El conjunto de leyes que regulan las empresas"],
  "Es quien organiza y coordina los demás factores asumiendo el riesgo.", "Clase 1 · Factores de la producción");
M("fund", "¿Qué muestra la Frontera de Posibilidades de Producción (FPP)?",
  ["Las combinaciones máximas de dos bienes que una economía puede producir con sus recursos y tecnología", "La relación entre el precio y la cantidad demandada", "La evolución de la inflación en el tiempo", "Las fases del ciclo económico"],
  "La FPP refleja escasez, elección y costo de oportunidad.", "Clase 1 · FPP", true);
M("fund", "En la tabla de la clase (A: 0 entretenimiento/300 alimentos; B: 100/275), ¿cuál es el costo de oportunidad de pasar de A a B?",
  ["25 unidades de alimentos", "65 unidades de alimentos", "100 unidades de entretenimiento", "275 unidades de alimentos"],
  "300 − 275 = 25 unidades de alimentos sacrificadas por 100 de entretenimiento.", "Clase 1 · Tabla de posibilidades");
M("fund", "En la misma tabla (C: 200/210; D: 300/120), ¿cuál es el costo de oportunidad de pasar de C a D?",
  ["90 unidades de alimentos", "120 unidades de alimentos", "65 unidades de alimentos", "210 unidades de alimentos"],
  "210 − 120 = 90 unidades de alimentos.", "Clase 1 · Tabla de posibilidades");
M("fund", "En la FPP de la clase, los costos de oportunidad son 25, 65, 90 y 120. Esto indica que el costo de oportunidad es:",
  ["Creciente, por eso la curva es cóncava (abombada hacia afuera)", "Constante, por eso la FPP es una recta", "Decreciente", "Igual a cero"],
  "Cada 100 unidades extra de entretenimiento cuestan cada vez más alimentos: costo creciente.", "Clase 1 · FPP");
M("fund", "Un punto ubicado DENTRO de la frontera de posibilidades de producción representa:",
  ["Un uso ineficiente o desempleo de los recursos", "Una producción inalcanzable", "La máxima eficiencia posible", "Crecimiento económico"],
  "Dentro = se podría producir más de ambos bienes; hay recursos ociosos.", "Clase 1 · FPP");
M("fund", "Un punto ubicado FUERA de la frontera de posibilidades de producción representa:",
  ["Una combinación inalcanzable con los recursos y la tecnología actuales", "Un uso ineficiente de recursos", "Producción eficiente", "Desempleo"],
  "Solo se alcanzaría con más recursos o mejor tecnología (la FPP se desplazaría hacia afuera).", "Clase 1 · FPP");
M("fund", "La economía positiva estudia:",
  ["Lo que es o lo que podría ser (hechos comprobables)", "Lo que debería ser (juicios de valor)", "Solo las cosas buenas de la economía", "Únicamente las políticas del gobierno"],
  "Positiva = descriptiva; normativa = prescriptiva (lo que debería ser).", "Clase 1 · Economía positiva");
M("fund", "¿Cuál es un ejemplo de economía normativa?",
  ["«El gobierno debería subir los impuestos a las empresas»", "«La inflación en 2025 fue de 5 %»", "«El desempleo aumentó el año pasado»", "«El PIB creció 3 % en el último trimestre»"],
  "Contiene un juicio de valor («debería»). Los demás son hechos medibles: economía positiva.", "Clase 1 · Economía normativa");
V("fund", "Decretar precios fijos es una acción de economía positiva.", false,
  "Decidir fijar precios es una decisión de política (lo que DEBERÍA hacerse): economía normativa.", "Examen parcial · Serie II #4", true);
M("fund", "¿Qué es el mercado?",
  ["Conjunto de mecanismos mediante los cuales compradores y vendedores de un bien o servicio están en contacto para comerciarlo", "Únicamente un lugar físico donde se venden alimentos", "La institución del gobierno que fija los precios", "El total de dinero que circula en un país"],
  "No necesita ser un lugar físico: es el mecanismo de contacto entre oferta y demanda.", "Clase 1 · El mercado", true);
M("fund", "¿Qué es el precio natural?",
  ["El precio a largo plazo, determinado por el trabajo incorporado más la ganancia normal del capital y la renta de la tierra", "El precio a corto plazo según la oferta y la demanda inmediata", "El precio que fija el gobierno", "El precio de los productos agrícolas sin procesar"],
  "Es el precio «de equilibrio» de largo plazo alrededor del cual oscila el precio de mercado.", "Clase 1 · Precio", true);
M("fund", "¿Qué es el precio de mercado?",
  ["El precio a corto plazo al que realmente se venden los productos; fluctúa alrededor del precio natural según la oferta y la demanda", "El precio a largo plazo según las horas de trabajo", "El precio fijado por ley", "El precio de costo del productor"],
  "Precio de mercado = corto plazo, real, fluctuante.", "Clase 1 · Precio", true);
M("fund", "En la relación economía-política, ¿qué ocurrió en la Edad Media?",
  ["Todo se revisaba bajo la lupa de la moral", "Se dejó atrás la moral para dar paso a la economía", "Se acentuó la economía como herramienta de análisis", "La economía se separó de la religión"],
  "En la Edad Media la moral (religión) era el criterio para juzgar el comercio.", "Clase 1 · Economía y política", true);
M("fund", "El Análisis Económico del Derecho (AED):",
  ["Aplica métodos de la economía, como el costo-beneficio, para evaluar el impacto y la eficiencia de las leyes", "Estudia la ubicación geográfica de las industrias", "Analiza los mercados como hechos sociales", "Estudia la evolución histórica del dinero"],
  "Busca saber si una norma es eficiente o genera costos innecesarios.", "Clase 1 · Economía y derecho");

/* ---------------- HISTORIA DEL PENSAMIENTO (34) ---------------- */
M("hist", "¿Qué distinción económica estableció Aristóteles por primera vez?",
  ["Valor de uso y valor de cambio", "Oferta y demanda", "Microeconomía y macroeconomía", "Plusvalía y salario"],
  "Valor de uso = utilidad del objeto; valor de cambio = su precio en el mercado.", "Clase 2 · Aristóteles");
M("hist", "El valor de uso es:",
  ["La capacidad intrínseca de un objeto para satisfacer una necesidad humana directa", "El precio que tiene un objeto en el mercado", "La cantidad de dinero que se gana al venderlo", "El costo de producirlo"],
  "Tiene un límite natural: nadie necesita infinitos zapatos.", "Clase 2 · Valor de uso");
M("hist", "¿Qué es la crematística, según Aristóteles?",
  ["Acumular dinero por el dinero mismo, práctica que él condenaba", "El arte de administrar el hogar", "El intercambio justo de bienes", "La producción agrícola de subsistencia"],
  "Aristóteles la opone a la oikonomía (administración de la casa para el bienestar real).", "Clase 2 · Crematística");
M("hist", "La «oikonomía» aristotélica se refiere a:",
  ["El arte de administrar la casa buscando la autosuficiencia y el bienestar real", "La acumulación ilimitada de riqueza", "El comercio internacional", "El cobro de intereses"],
  "De oikos (casa) y nomos (norma): origen de la palabra «economía».", "Clase 2 · Valor de uso");
M("hist", "¿Qué postura tuvo Aristóteles frente a la usura?",
  ["La criticó, junto con la acumulación de riqueza sin fin", "La consideró necesaria para el comercio", "La defendió como motor de la economía", "No opinó sobre ella"],
  "Defendió la propiedad privada pero criticó la usura y la acumulación sin límite.", "Clase 2 · Aristóteles");
M("hist", "¿Qué concepto desarrolló Tomás de Aquino?",
  ["El precio justo", "La mano invisible", "La ventaja comparativa", "La plusvalía"],
  "Introdujo la ética cristiana en los mercados medievales.", "Clase 2 · Tomás de Aquino");
M("hist", "Según Tomás de Aquino, el precio justo debe:",
  ["Cubrir los costos de producción y el sustento del artesano, sin engaño ni aprovechar la necesidad del comprador", "Ser el más alto que el comprador esté dispuesto a pagar", "Ser fijado exclusivamente por el rey", "Depender solo de la oferta y la demanda"],
  "Equilibrio ético entre productor y comprador.", "Clase 2 · Tomás de Aquino");
M("hist", "¿Qué era lo más importante en la Edad Media para evaluar el comercio?",
  ["La moral (ética cristiana): que el intercambio fuera justo — el precio justo", "La máxima ganancia posible", "La oferta y la demanda", "La cantidad de oro acumulada"],
  "En la Edad Media todo se revisaba bajo la lupa de la moral.", "Examen parcial · Serie I #9", true);
M("hist", "¿Qué es la usura?",
  ["El cobro de intereses, especialmente excesivos, por prestar dinero; condenado por Aristóteles y la escolástica", "El intercambio directo de bienes sin dinero", "La ganancia que obtiene el capitalista del trabajo no pagado", "El aumento generalizado de precios"],
  "Para la moral medieval, el dinero no debía «producir» dinero por sí mismo.", "Examen parcial · Serie I #10", true);
V("hist", "En la Edad Media la escolástica consideraba la usura como un impulsor sano de la actividad económica.", false,
  "La escolástica (Tomás de Aquino) condenaba la usura por ser contraria a la moral y al precio justo.", "Examen parcial · Serie II #1", true);
M("hist", "¿Cuál es la obra principal de Adam Smith?",
  ["La riqueza de las naciones", "El Capital", "Teoría general del empleo, el interés y el dinero", "Ética a Nicómaco"],
  "Smith (1723–1790) es considerado el fundador de la economía como ciencia moderna.", "Clase 2 · Adam Smith");
M("hist", "La «mano invisible» de Adam Smith explica que:",
  ["La búsqueda del interés individual en un mercado libre promueve, sin proponérselo, el bienestar general", "El Estado debe controlar todos los precios", "Los trabajadores son explotados por los capitalistas", "La inflación siempre es un fenómeno monetario"],
  "«No es la benevolencia del carnicero... sino la consideración de su propio interés».", "Clase 2 · Mano invisible");
M("hist", "Según Smith, ¿qué aumenta la productividad?",
  ["La división del trabajo: especializar a los trabajadores en tareas simples y repetitivas", "La intervención del Estado", "La acumulación de oro", "La reducción de la jornada laboral"],
  "Ejemplo clásico: la fábrica de alfileres.", "Clase 2 · Claves de La riqueza de las naciones");
M("hist", "¿Cuáles son las tres funciones del Estado según Adam Smith?",
  ["Seguridad, justicia y obras públicas", "Fijar precios, salarios y tasas de interés", "Educación, salud y vivienda gratuitas", "Planificar, producir y distribuir"],
  "El Estado debe limitarse a estas tres funciones esenciales.", "Clase 2 · Papel limitado del Estado");
M("hist", "¿Qué doctrina criticó Adam Smith?",
  ["El mercantilismo", "El keynesianismo", "El monetarismo", "El socialismo"],
  "El mercantilismo identificaba la riqueza con acumular oro y plata.", "Clase 2 · Claves de Smith");
V("hist", "La mano invisible corrige las deficiencias del mercado.", true,
  "Según Adam Smith, el libre juego del interés propio tiende a autorregular el mercado (aunque Keynes luego lo cuestionó).", "Examen parcial · Serie II #5", true);
V("hist", "La mano invisible tiene un tiempo concreto en corregir las deficiencias del mercado.", false,
  "No hay un plazo definido; el ajuste es un proceso sin tiempo concreto.", "Examen parcial · Serie II #6", true);
V("hist", "La mano invisible corrige de inmediato las deficiencias del mercado.", false,
  "El ajuste no es inmediato; por eso Keynes decía que el mercado puede quedarse atrapado en desempleo.", "Examen parcial · Serie II #7", true);
M("hist", "¿Cuál es el aporte principal de David Ricardo?",
  ["La ley de la ventaja comparativa en el comercio internacional", "La teoría de la plusvalía", "Las curvas de oferta y demanda", "El efecto multiplicador"],
  "Demostró que la especialización y el libre comercio benefician a todas las naciones.", "Clase 2 · David Ricardo");
V("hist", "Según David Ricardo, un país siempre puede sacar provecho del comercio.", true,
  "La ventaja comparativa demuestra que el libre comercio beneficia a todos los participantes, incluso a los menos desarrollados.", "Examen parcial · Serie II #9", true);
M("hist", "¿Cuál de las siguientes NO es una de las claves de David Ricardo?",
  ["La mano invisible", "La ley de bronce de los salarios", "La teoría de la renta de la tierra", "La equivalencia ricardiana"],
  "La mano invisible es de Adam Smith.", "Clase 2 · Claves de David Ricardo");
M("hist", "Según Marx, ¿qué es la plusvalía?",
  ["El valor excedente que produce el trabajador y que el capitalista no le paga y se queda como ganancia", "El aumento del precio de los bienes", "El salario justo del obrero", "El interés que cobran los bancos"],
  "El obrero genera su salario en pocas horas y el resto de la jornada trabaja «gratis».", "Clase 2 · Karl Marx");
V("hist", "La plusvalía es la porción que el empresario quita al trabajador; lo enajena de ello.", true,
  "Marx: la ganancia proviene del trabajo no remunerado, y el obrero queda alienado (enajenado) del fruto de su trabajo.", "Examen parcial · Serie II #10", true);
M("hist", "En el materialismo histórico de Marx, la infraestructura está formada por:",
  ["Las fuerzas productivas y las relaciones de producción", "La religión, el arte y las leyes", "El Estado y el ejército", "Los bancos y la moneda"],
  "La superestructura (religión, arte, leyes, Estado) depende de la base económica.", "Clase 2 · Claves de Marx");
M("hist", "¿Cuál es el lema de la sociedad comunista según Marx?",
  ["«De cada cual según sus capacidades, a cada cual según sus necesidades»", "«Tanto mercado como sea posible, tanto Estado como sea necesario»", "«Laissez faire, laissez passer»", "«El mercado siempre sube»"],
  "Meta final del marxismo: sociedad sin clases ni Estado.", "Clase 2 · Sociedad comunista");
M("hist", "¿Qué creó Alfred Marshall?",
  ["El gráfico de las curvas de oferta y demanda, y los conceptos de elasticidad y excedente del consumidor", "La teoría del valor-trabajo", "El concepto de precio justo", "La teoría monetaria moderna"],
  "Marshall es el creador de las herramientas de la microeconomía.", "Clase 2 · Alfred Marshall");
M("hist", "¿Por qué se considera a Keynes el padre de la macroeconomía moderna?",
  ["Porque justificó la intervención del Estado mediante el gasto público para estimular la demanda agregada y combatir el desempleo", "Porque inventó las curvas de oferta y demanda", "Porque demostró que la inflación es siempre monetaria", "Porque defendió la eliminación total del Estado"],
  "Obra: Teoría general del empleo, el interés y el dinero (1936).", "Clase 2 · Keynes");
V("hist", "Keynes pedía la no intervención de los gobiernos en los problemas económicos.", false,
  "Todo lo contrario: Keynes pedía que el Estado interviniera con gasto público, sobre todo en crisis.", "Examen parcial · Serie II #12", true);
V("hist", "Keynes se oponía a la mano invisible.", true,
  "Para Keynes el libre mercado carece de mecanismos automáticos que garanticen el pleno empleo.", "Examen parcial · Serie II #13", true);
M("hist", "Para Keynes, ¿qué son las políticas contracíclicas?",
  ["Aumentar el gasto público y generar déficit en épocas de recesión para estimular la demanda", "Subir impuestos durante las crisis", "Reducir el gasto público cuando hay desempleo", "Dejar que los precios bajen libremente"],
  "Se actúa en contra del ciclo: gastar cuando la economía cae.", "Clase 2 · Keynesianismo");
M("hist", "Friedrich Hayek, de la Escuela Austriaca, sostenía que:",
  ["La planificación estatal centralizada es ineficiente y peligrosa para la libertad individual", "El Estado debe aumentar el gasto público en las crisis", "La ganancia proviene del trabajo no pagado", "Las comunidades deben gestionar los bienes comunes"],
  "Para Hayek, los precios transmiten información descentralizada. Obra: Camino de servidumbre.", "Clase 2 · Hayek");
M("hist", "Milton Friedman, líder de la escuela monetarista, demostró que:",
  ["La inflación es siempre un fenómeno monetario causado por la emisión excesiva de dinero", "El Estado debe gastar más en las crisis", "Las comunidades pueden manejar sus recursos sin el Estado", "El comercio beneficia a todos los países"],
  "Escuela de Chicago; bases del neoliberalismo.", "Clase 2 · Milton Friedman");
M("hist", "¿Por qué es conocida Elinor Ostrom?",
  ["Primera mujer en ganar el Nobel de Economía; demostró que las comunidades locales pueden gestionar bienes comunes con reglas propias", "Fundó la escuela monetarista de Chicago", "Creó la teoría de la plusvalía", "Diseñó el Plan Marshall"],
  "Bienes comunes: agua, bosques, pesca; sin intervención estatal ni privatización.", "Clase 2 · Elinor Ostrom");

V("hist", "Elinor Ostrom luchaba por el respeto de los intereses de los pueblos originarios.", false,
  "Su aporte fue demostrar que las comunidades locales pueden gestionar bienes comunes (agua, bosques, pesca); no se centró en pueblos originarios.", "Examen parcial · Serie II #11", true);

/* ---------------- INFLACIÓN Y DEFLACIÓN (18) ---------------- */
M("infl", "¿Qué es la inflación?",
  ["El aumento generalizado y sostenido de los precios de bienes y servicios durante un periodo", "El aumento del precio de un solo producto", "La bajada generalizada de los precios", "El aumento de los salarios"],
  "Palabras clave: GENERALIZADO y SOSTENIDO. Consecuencia: el dinero pierde poder adquisitivo.", "Clase 3 · La inflación", true);
V("infl", "La inflación se produce cuando hay una mala producción de mangos y sube su precio.", false,
  "El alza de un solo producto no es inflación; la inflación es un aumento GENERALIZADO de precios.", "Examen parcial · Serie II #14", true);
V("infl", "Una inflación moderada puede considerarse buena para la economía.", true,
  "Una inflación baja y estable estimula el consumo y la inversión, alivia a los deudores y previene la deflación.", "Examen parcial · Serie II #15", true);
V("infl", "La inflación solo tiene un origen y es monetario.", false,
  "Tiene tres causas: exceso de demanda, costos de producción y emisión monetaria.", "Examen parcial · Serie II #3", true);
M("infl", "¿Cuáles son las causas de la inflación vistas en clase?",
  ["Exceso de demanda, costos de producción y emisión monetaria", "Solo la emisión de dinero", "Solo las malas cosechas", "Bajos impuestos y altos salarios únicamente"],
  "Inflación de demanda, de costos y monetaria.", "Clase 3 · Causas de inflación");
M("infl", "¿Qué mide el Índice de Precios al Consumidor (IPC)?",
  ["La variación del precio de una canasta representativa de bienes y servicios que consumen los hogares", "La cantidad de dinero emitida por el banco central", "La producción total del país", "La tasa de desempleo"],
  "Se usa para calcular la inflación.", "Clase 3 · Medición (IPC)");
M("infl", "Si el IPC fue 2000 en 2024 y 2100 en 2025, ¿cuál fue la inflación?",
  ["5 %", "100 %", "10 %", "2.1 %"],
  "(2100 − 2000) / 2000 × 100 = 5 %.", "Clase 3 · Ejercicio de IPC");
M("infl", "¿Cuáles son los tipos de inflación vistos en clase?",
  ["Moderada, galopante e hiperinflación", "Monetaria, fiscal y comercial", "Corta, mediana y larga", "Positiva, negativa y neutra"],
  "Se clasifican según su intensidad.", "Clase 3 · Tipos de inflación");
M("infl", "¿Por qué una inflación baja estimula el consumo y la inversión?",
  ["Porque si se sabe que los precios subirán, conviene comprar e invertir ahora en lugar de esperar", "Porque los precios bajan y la gente compra más", "Porque el gobierno regala dinero", "Porque desaparecen los impuestos"],
  "Mantiene el dinero en circulación y evita la parálisis económica.", "Clase 3 · Inflación beneficiosa");
M("infl", "¿Por qué la inflación alivia la carga de los deudores con tasa fija?",
  ["Porque la cuota se mantiene igual mientras los ingresos suben, y la deuda pesa cada vez menos", "Porque el banco perdona la deuda", "Porque la tasa de interés baja automáticamente", "Porque la deuda desaparece con el tiempo"],
  "Ejemplo: hipoteca fija de $500 con un salario que sube cada año.", "Clase 3 · Inflación beneficiosa");
M("infl", "¿Cuál es una consecuencia negativa de la inflación alta?",
  ["La disminución del poder adquisitivo y de la capacidad de ahorro", "El aumento del valor del dinero", "La baja de todos los precios", "El aumento automático del ahorro"],
  "También reduce el patrimonio y afecta el funcionamiento del sistema económico.", "Clase 3 · Consecuencias");
M("infl", "¿En qué consiste una política monetaria restrictiva para controlar la inflación?",
  ["Subir la tasa de interés", "Bajar la tasa de interés", "Imprimir más dinero", "Aumentar el gasto público"],
  "Encarece el crédito, reduce el consumo y frena los precios.", "Clase 3 · Políticas de control");
M("infl", "¿En qué consiste una política fiscal contractiva (austeridad)?",
  ["Reducir el gasto público y subir impuestos", "Aumentar el gasto público y bajar impuestos", "Fijar precios por decreto", "Eliminar aranceles"],
  "Reduce la demanda agregada para frenar la inflación.", "Clase 3 · Políticas de control");
M("infl", "Fijar precios, limitar aumentos salariales y limitar alquileres corresponde a:",
  ["Control de precios y salarios (políticas de rentas)", "Política monetaria restrictiva", "Políticas de oferta", "Política cambiaria"],
  "Es una medida normativa de intervención directa.", "Clase 3 · Políticas de control");
M("infl", "¿Qué es la deflación?",
  ["La bajada generalizada y prolongada del nivel de precios; lo contrario de la inflación", "La subida de precios de un solo bien", "El aumento de la producción", "La caída del tipo de cambio"],
  "El dinero gana valor, pero frena el comercio.", "Clase 3 · Deflación", true);
M("infl", "¿Cómo inicia la espiral deflacionaria?",
  ["La gente posterga sus compras porque espera que los precios bajen más", "Las empresas suben los salarios", "El gobierno imprime más dinero", "Aumentan las exportaciones"],
  "Luego: las empresas no venden → despidos → más desempleo → menos consumo → precios bajan más.", "Clase 3 · Espiral deflacionaria");
M("infl", "¿Cuál es una ventaja económica del fracking vista en clase?",
  ["La baja de los precios de la energía y la independencia energética", "El bajo consumo de agua", "La reducción de sismos", "La eliminación de gases de efecto invernadero"],
  "Desventajas: alto consumo de agua, contaminación de acuíferos, sismicidad y fugas de metano.", "Clase 3 · Fracking");
M("infl", "¿Qué característica de la inflación indica que afecta al precio de todos los bienes y servicios?",
  ["El aumento es global (general)", "Es siempre beneficiosa", "Es de origen únicamente monetario", "Ocurre solo en épocas de crisis"],
  "Características: incremento constante, aumento global, puede ser perjudicial o beneficiosa.", "Clase 3 · Características");

/* ---------------- CICLOS Y CRISIS (20) ---------------- */
M("ciclo", "¿Qué es un ciclo económico?",
  ["Las fluctuaciones recurrentes de la actividad económica general, con fases alternas de expansión y contracción", "Un periodo de crecimiento constante e infinito", "La caída de los precios de un solo producto", "El tiempo que tarda una empresa en recuperar su inversión"],
  "Impacta el PIB, el empleo, la inversión, la inflación y el consumo.", "Ciclos · Definición", true);
M("ciclo", "¿Cuáles son las fases del ciclo económico, en orden?",
  ["Recuperación, expansión, auge o pico, recesión y depresión o crisis", "Inflación, deflación, estanflación y recuperación", "Producción, distribución, consumo y ahorro", "Trueque, moneda, papel moneda y dinero digital"],
  "Ciclo completo: recuperación → expansión → auge → recesión → depresión.", "Ciclos · Fases", true);
V("ciclo", "Los ciclos económicos son previsibles y evitables.", false,
  "Son recurrentes pero NO periódicos: no tienen duración fija ni son matemáticamente predecibles.", "Examen parcial · Serie II #2", true);
M("ciclo", "¿Qué caracteriza la fase de auge o pico?",
  ["Es el punto máximo del ciclo y suelen generarse presiones inflacionarias", "Es el punto más bajo con alto desempleo", "La economía empieza a estabilizarse tras una crisis", "La actividad económica comienza a disminuir"],
  "Después del pico viene la recesión.", "Ciclos · Fases");
M("ciclo", "¿Qué fase es la más baja del ciclo, con caída drástica, alto desempleo y menor consumo?",
  ["Depresión o crisis", "Recesión", "Recuperación", "Expansión"],
  "La recesión es la caída; la depresión es el fondo prolongado.", "Ciclos · Fases");
M("ciclo", "¿Qué fase sigue inmediatamente a una crisis, cuando los indicadores muestran un leve crecimiento?",
  ["Recuperación", "Auge", "Recesión", "Expansión"],
  "Luego el crecimiento se acelera: expansión.", "Ciclos · Fases");
M("ciclo", "Los ciclos de Kitchin (cortos) duran aproximadamente:",
  ["3 a 4 años", "7 a 11 años", "40 a 60 años", "Menos de un año"],
  "Juglar: 7–11 años; Kondrátiev: 40–60 años.", "Ciclos · Tipos por duración");
M("ciclo", "Los ciclos de Juglar (medianos) duran 7 a 11 años y están ligados a:",
  ["Las inversiones del sector privado", "Los cambios tecnológicos globales", "Las cosechas anuales", "Las elecciones presidenciales"],
  "Los de Kondrátiev se relacionan con cambios estructurales o tecnológicos.", "Ciclos · Tipos por duración");
M("ciclo", "Los ciclos largos de Kondrátiev (40–60 años) se relacionan con:",
  ["Cambios estructurales o tecnológicos a nivel global", "Inventarios de las empresas", "Inversiones privadas", "Cambios en la tasa de interés"],
  "Ejemplo: máquina de vapor, electricidad, internet.", "Ciclos · Tipos por duración");
M("ciclo", "Las variables contracíclicas son las que:",
  ["Se mueven en dirección opuesta a la economía, como el desempleo", "Se mueven en la misma dirección que el PIB", "Nunca cambian", "Solo cambian en el largo plazo"],
  "Procíclicas: consumo, inversión, empleo, beneficios.", "Ciclos · Co-movimiento");
M("ciclo", "El «efecto ola» de los ciclos significa que:",
  ["Una crisis en un sector o país se propaga a otros sectores y países (efecto dominó)", "Los ciclos duran siempre lo mismo", "Las crisis afectan solo al sector agrícola", "Las expansiones son más cortas que las crisis"],
  "En un mundo globalizado el contagio es rápido vía comercio y finanzas.", "Ciclos · Efecto ola");
V("ciclo", "Las crisis económicas son previsibles y no pueden ser importadas.", false,
  "No son previsibles y sí se contagian entre países (efecto ola). Ej.: EE. UU. exportó la Gran Depresión al mundo.", "Examen parcial · Serie II #8", true);
M("ciclo", "La asimetría de los ciclos indica que:",
  ["Las expansiones suelen ser largas y graduales, y las crisis cortas, repentinas y violentas", "Todas las fases duran exactamente lo mismo", "Las crisis son siempre más largas que las expansiones", "Los ciclos son perfectamente simétricos"],
  "La histéresis, en cambio, son las secuelas permanentes de recesiones profundas.", "Ciclos · Histéresis y asimetría");
M("ciclo", "Según la teoría de los ciclos reales (RBC), el motor principal de los ciclos es:",
  ["Los cambios en la capacidad productiva (tecnología, sequías, pandemias, materias primas)", "La política monetaria del banco central", "El gasto público", "La especulación bursátil"],
  "Además asume precios flexibles y neutralidad del dinero.", "Ciclos · Teoría de ciclos reales");
M("ciclo", "¿Cuál fue la primera gran crisis mundial vista en clase?",
  ["La Tulipomanía (1637)", "La Gran Depresión (1929)", "El Efecto Tequila (1994)", "La burbuja Dot-Com (2000)"],
  "Le siguen: Mares del Sur (1720), Gran Depresión (1929), Petróleo (1973), Tequila (1994), Dot-Com (2000), Gran Recesión (2008), COVID-19 (2020).", "Ciclos · Crisis mundiales");
M("ciclo", "¿Qué ocurrió el «Jueves Negro», 24 de octubre de 1929?",
  ["Se desató el pánico: se ofrecieron 13 millones de acciones a la venta casi sin compradores", "Se aprobó el New Deal", "EE. UU. abandonó el patrón oro", "Se creó el seguro de depósitos FDIC"],
  "El colapso definitivo fue el «Martes Negro», 29 de octubre.", "Ciclos · Crac de 1929");
M("ciclo", "Comprar acciones «con margen» antes de 1929 significaba:",
  ["Poner solo el 10 % en efectivo y que el corredor prestara el 90 % restante", "Pagar el 100 % al contado", "Comprar acciones del gobierno", "Comprar únicamente acciones agrícolas"],
  "Especulación con apalancamiento: causa estructural de la crisis.", "Ciclos · Causas de la Gran Depresión");
M("ciclo", "¿Cuál fue la visión keynesiana sobre la Gran Depresión?",
  ["Fallo de la demanda agregada; el Estado debía intervenir con gasto público deficitario", "Fallo de la política monetaria de la Reserva Federal", "Corrección necesaria de malas inversiones", "Exceso de intervención estatal"],
  "Monetaristas: la Fed redujo la oferta monetaria un tercio. Austriacos: burbuja de crédito artificial.", "Ciclos · Visiones sobre la crisis");
M("ciclo", "Según Milton Friedman, la Gran Depresión se debió a que:",
  ["La Reserva Federal permitió que la oferta monetaria se redujera un tercio entre 1929 y 1933", "El Estado gastó demasiado en obras públicas", "Hubo un cambio tecnológico negativo", "Los trabajadores exigieron salarios altos"],
  "Al no actuar como prestamista de última instancia, dejó morir a los bancos.", "Ciclos · Visión monetarista");
M("ciclo", "¿Qué fue el New Deal?",
  ["Un conjunto de medidas keynesianas de Franklin D. Roosevelt (1933): reforma financiera, gasto público y salida del patrón oro", "El plan de Estados Unidos para reconstruir Europa tras la Segunda Guerra Mundial", "Un tratado de libre comercio", "Un arancel proteccionista"],
  "Incluyó el FDIC, la Ley Glass-Steagall y obras como la presa Hoover y la Autoridad del Valle del Tennessee.", "Ciclos · New Deal");

/* ---------------- EL DINERO (13) ---------------- */
M("din", "¿Qué es el dinero?",
  ["Cualquier activo o bien ampliamente aceptado por una sociedad como medio de pago o para cancelar deudas", "Únicamente las monedas de oro", "Solo los billetes emitidos por el gobierno", "Cualquier bien que tenga valor de uso"],
  "Hoy su valor depende de la confianza y del respaldo de los bancos centrales (dinero fiduciario o fiat).", "El dinero · Definición");
M("din", "El dinero fiduciario (fiat) basa su valor en:",
  ["La confianza colectiva y el respaldo legal de los bancos centrales que lo emiten", "El oro que lo respalda", "El metal con el que está hecho", "Su utilidad como mercancía"],
  "No tiene respaldo en metales preciosos.", "El dinero · Fiduciario");
M("din", "¿Cuál era el principal problema del trueque?",
  ["Exigía la coincidencia de deseos entre las partes", "Era demasiado fácil de falsificar", "Dependía del banco central", "Generaba inflación"],
  "Además, los productos perecederos dificultaban el ahorro.", "El dinero · Trueque");
M("din", "¿Cuáles son ejemplos de dinero mercancía?",
  ["Sal, conchas, cacao y ganado", "Billetes y monedas", "Tarjetas y transferencias", "Criptomonedas"],
  "Bienes con valor propio; problema: difíciles de transportar.", "El dinero · Dinero mercancía");
M("din", "¿Dónde surgieron las primeras monedas (siglo VII a.C.)?",
  ["En el Reino de Lidia (actual Turquía), hechas de electro", "En la dinastía Tang de China", "En Roma", "En Grecia, hechas de bronce"],
  "El electro es una aleación natural de oro y plata del río Pactolo.", "El dinero · Primeras monedas");
M("din", "El papel moneda se originó en:",
  ["La dinastía Tang de China, como recibos de depósito", "Inglaterra durante la Revolución Industrial", "El Reino de Lidia", "Estados Unidos en 1971"],
  "Europa lo adoptó en el siglo XVII.", "El dinero · Papel moneda");
M("din", "¿Cuándo terminó el patrón oro para el dólar?",
  ["En 1971, con Richard Nixon", "En 1929, con la Gran Depresión", "En 1945, al final de la guerra", "En el año 2000"],
  "Desde entonces el dólar es dinero fiduciario.", "El dinero · Patrón oro");
M("din", "¿Cuáles son las tres funciones del dinero?",
  ["Medio de cambio, unidad de cuenta y depósito de valor", "Producción, distribución y consumo", "Ahorro, inversión y gasto", "Emisión, circulación y destrucción"],
  "Unidad de cuenta = escala para medir precios; depósito de valor = permite ahorrar.", "El dinero · Funciones");
M("din", "En la ecuación de la teoría cuantitativa M·V = P·Y, ¿qué representa V?",
  ["La velocidad del dinero: veces que un billete cambia de manos en un periodo", "El valor del dinero", "El volumen de producción", "La variación de precios"],
  "M = oferta de dinero, P = nivel de precios, Y = PIB real.", "El dinero · Teoría cuantitativa");
M("din", "La teoría cuantitativa del dinero (monetarismo) sostiene que:",
  ["Si el dinero en circulación crece más rápido que la producción, se genera inflación", "El dinero no tiene ninguna relación con los precios", "Imprimir dinero nunca causa inflación", "El Estado no puede quebrar porque imprime dinero"],
  "Para Friedman el dinero es neutral a largo plazo: solo afecta los precios.", "El dinero · Monetarismo");
M("din", "Según Keynes, ¿por qué motivos demanda dinero la gente?",
  ["Transacciones, precaución y especulación", "Ahorro, inversión y consumo", "Pagar impuestos, deudas y salarios", "Solo para comprar bienes"],
  "Para Keynes el dinero NO es neutral: afecta tasas de interés, inversión y empleo.", "El dinero · Teoría keynesiana");
M("din", "La Teoría Monetaria Moderna (MMT) afirma que:",
  ["Un gobierno que emite su propia moneda no puede quebrar; el límite del gasto es la capacidad productiva y el riesgo de inflación", "La inflación es siempre monetaria", "El dinero debe respaldarse en oro", "El Estado nunca debe tener déficit"],
  "Ejemplos citados: EE. UU. o Japón.", "El dinero · MMT");
M("din", "¿Qué fue OneCoin, de Ruja Ignatova?",
  ["Una estafa piramidal presentada como criptomoneda, sin blockchain real", "La primera criptomoneda legítima", "Un banco central europeo", "Una moneda respaldada en oro"],
  "Defraudó más de 4,000 millones de dólares a unos 3 millones de personas.", "El dinero · OneCoin");

/* ---------------- MODOS DE PRODUCCIÓN Y SISTEMAS (16) ---------------- */
M("modos", "¿Qué propusieron Marx y Engels en el Manifiesto Comunista (1848)?",
  ["Que el proletariado se uniera, aboliera la propiedad privada y creara una sociedad sin clases", "Que el Estado se limitara a seguridad, justicia y obras públicas", "Que se privatizaran las empresas estatales", "Que se volviera al patrón oro"],
  "Frase célebre: «La historia de la humanidad es la historia de la lucha de clases».", "Modos de producción · Manifiesto");
M("modos", "Las «fuerzas productivas» son:",
  ["Las herramientas, máquinas, fábricas y la fuerza de trabajo humana", "Los lazos sociales entre amo y esclavo", "Las leyes y la religión", "Los bancos y el dinero"],
  "Las relaciones de producción son los lazos sociales y laborales entre las personas.", "Modos de producción · Conceptos clave");
M("modos", "Las «relaciones de producción» son:",
  ["Los lazos sociales y laborales entre las personas (amo-esclavo, jefe-asalariado)", "Las máquinas y herramientas", "Los recursos naturales", "Los precios del mercado"],
  "Junto con las fuerzas productivas forman el modo de producción.", "Modos de producción · Conceptos clave");
M("modos", "¿Cuál es el orden de los modos de producción según el materialismo histórico?",
  ["Comunidad primitiva, esclavismo, feudalismo, capitalismo y socialismo", "Feudalismo, esclavismo, capitalismo y socialismo", "Capitalismo, socialismo, feudalismo y esclavismo", "Esclavismo, comunidad primitiva, feudalismo y capitalismo"],
  "Cada modo surge de las contradicciones del anterior.", "Modos de producción");
M("modos", "La comunidad primitiva se caracteriza por:",
  ["Pueblos nómadas, economía de subsistencia y propiedad colectiva de la tierra y herramientas", "La existencia de amos y esclavos", "El siervo atado a la tierra", "La producción masiva en fábricas"],
  "División natural del trabajo (por edad y sexo).", "Modos de producción · Comunidad primitiva");
M("modos", "¿En qué modo de producción nacen la propiedad privada y el excedente agrícola, y el trabajador deja de ser dueño de su cuerpo?",
  ["Esclavismo", "Feudalismo", "Comunidad primitiva", "Capitalismo"],
  "Clases antagónicas: amos y esclavos.", "Modos de producción · Esclavismo");
M("modos", "En el feudalismo:",
  ["El señor feudal ofrece protección y parcelas; el siervo está atado a la tierra y paga tributos", "El obrero vende su fuerza de trabajo por un salario", "La propiedad es colectiva", "El Estado planifica toda la economía"],
  "Economía agrícola basada en el feudo y poder político descentralizado.", "Modos de producción · Feudalismo");
M("modos", "¿Qué caracteriza al modo de producción capitalista?",
  ["Propiedad privada de los medios de producción, producción masiva y división entre burguesía y proletariado", "Propiedad colectiva de la tierra", "Siervos que pagan tributo al señor", "Planificación centralizada del Estado"],
  "Surge con la Revolución Industrial; Marx introduce aquí la plusvalía.", "Modos de producción · Capitalismo");
M("modos", "En el modo socialista:",
  ["Desaparece la propiedad privada de los medios de producción y la economía se planifica centralmente", "Los mercados son totalmente libres", "Se privatizan las empresas", "El trabajo se paga con tierras"],
  "El trabajo se remunera según el aporte de cada uno.", "Modos de producción · Socialismo");
M("modos", "¿Cuál es el lema de la Economía Social de Mercado?",
  ["«Tanto mercado como sea posible, tanto Estado como sea necesario»", "«De cada cual según sus capacidades...»", "«El Estado es un robo»", "«Dejar hacer, dejar pasar»"],
  "Combina libertad de mercado con equidad social; el Estado actúa como árbitro.", "Modos de producción · Economía social de mercado");
M("modos", "La «Economía de la Rosquilla» (Donut Economics) propone un Estado que:",
  ["Protege el suelo social y el techo ecológico", "Desaparece por completo", "Planifica toda la producción", "Solo administra justicia"],
  "Es una de las nuevas tendencias económicas.", "Modos de producción · Nuevas tendencias");
M("modos", "¿Cuál es la diferencia entre neoliberalismo y libertarismo?",
  ["El neoliberal quiere un Estado chico pero fuerte y trabaja dentro del sistema; el libertario ve al Estado como inmoral y los impuestos como robo", "Son exactamente lo mismo", "El neoliberal quiere eliminar el Estado y el libertario quiere ampliarlo", "El libertario defiende la planificación central"],
  "El libertarismo es antisistema: desafía bancos centrales, fronteras y regulaciones.", "Modos de producción · Neoliberal vs libertario");
M("modos", "¿Cuál es el principio central del libertarismo?",
  ["Nadie, ni persona ni Estado, tiene derecho a iniciar la fuerza o coacción contra otra persona o sus bienes", "El Estado debe intervenir en las crisis", "Los trabajadores deben tomar el poder", "Las comunidades deben gestionar los bienes comunes"],
  "Por eso consideran los impuestos como un robo.", "Modos de producción · Libertarismo");
M("modos", "El minarquismo sostiene que el Estado debe:",
  ["Reducirse al mínimo: solo justicia, seguridad interna y defensa externa", "Desaparecer por completo", "Controlar todos los medios de producción", "Garantizar salud, educación y vivienda gratuitas"],
  "El anarcocapitalismo, en cambio, quiere que el Estado desaparezca totalmente.", "Modos de producción · Dos formas de libertarismo");
M("modos", "El anarcocapitalismo propone que:",
  ["El Estado desaparezca y hasta la seguridad, la justicia y las prisiones sean servicios privados", "El Estado se limite a la justicia y el ejército", "El Estado planifique la economía", "El mercado y el Estado se equilibren"],
  "Todo se resuelve en el libre mercado.", "Modos de producción · Dos formas de libertarismo");
M("modos", "¿Cuál es la principal diferencia entre el keynesianismo y el pensamiento libertario?",
  ["El keynesianismo pide intervención del Estado con gasto público; el libertarismo quiere un Estado mínimo o inexistente", "Ambos defienden la planificación central", "El keynesianismo quiere eliminar el Estado", "El libertarismo apoya aumentar impuestos en las crisis"],
  "Keynes: el mercado no se autorregula. Libertarios: cualquier intervención es coacción.", "Examen parcial · Serie III #5", true);
