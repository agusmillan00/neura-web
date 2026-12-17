export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "quote"; text: string }
  | { type: "steps"; title: string; items: string[] }
  | { type: "list"; title: string; items: string[] }
  | { type: "thoughts"; title: string; items: string[] }
  | { type: "comparison"; items: { title: string; text: string }[] }
  | { type: "summary"; title: string; items: string[] }
  | { type: "cta"; title: string; text: string };

export type BlogPost = {
  slug: string;
  title: string;
  tag: string;
  date: string;
  datePublished: string;
  description: string;
  content: ContentBlock[];
};

export const BLOG_POSTS_DATA: BlogPost[] = [
  {
    slug: "ansiedad-cerebro",
    title: "\u00bfC\u00f3mo controla nuestro cerebro la ansiedad?",
    tag: "Neuropsicolog\u00eda \u00b7 Ansiedad",
    date: "Marzo 2026",
    datePublished: "2025-03-05",
    description:
      "La ansiedad no es un error del sistema nervioso, es un mecanismo de adaptaci\u00f3n. Descubre c\u00f3mo funciona el cerebro ante la ansiedad y qu\u00e9 tratamientos existen.",
    content: [
      {
        type: "paragraph",
        text: "Si llevas suficiente tiempo trabajando en psicolog\u00eda cl\u00ednica, acabas viendo lo mismo una y otra vez: c\u00f3mo personas altamente funcionales \u2014con las capacidades cognitivas intactas\u2014 sufren experimentando c\u00f3mo su cuerpo act\u00faa con una respuesta de alerta excesivamente elevada, con el modo supervivencia activado.",
      },
      {
        type: "paragraph",
        text: "Este peque\u00f1o drama interno no se corresponde \u00fanicamente con una simple explicaci\u00f3n, ni como una mera anotaci\u00f3n a pie de p\u00e1gina, sino que envuelve mecanismos neurobiol\u00f3gicos complejos. La ansiedad no es un error en el sistema nervioso: es un mecanismo de adaptaci\u00f3n ante el instinto de supervivencia, dise\u00f1ado para detectar y reaccionar ante amenazas. Los problemas surgen cuando nuestra supervivencia no se encuentra amenazada y, sin embargo, mantenemos el modo ON en nuestro sistema de alertas.",
      },
      {
        type: "quote",
        text: "La ansiedad no es un error en el sistema nervioso. Es un mecanismo de adaptaci\u00f3n que, en la vida moderna, opera fuera de contexto.",
      },
      {
        type: "paragraph",
        text: "Este hecho produce cambios en nuestro sistema neurobiol\u00f3gico como, principalmente, la hiperactivaci\u00f3n de la am\u00edgdala \u2014estructura clave para el procesamiento emocional\u2014. Este mecanismo genera una respuesta sintomatol\u00f3gica compleja: aumento de la frecuencia cardiaca, liberaci\u00f3n de adrenalina y cortisol, hipervigilancia, activaci\u00f3n del sistema nervioso simp\u00e1tico\u2026",
      },
      {
        type: "paragraph",
        text: "Cuando esta situaci\u00f3n se mantiene en el tiempo, nos encontramos ante una hiperreactividad amigdalar, lo que implica que el cerebro interpretar\u00e1 est\u00edmulos neutros o ambiguos como potencialmente amenazantes.",
      },
      {
        type: "quote",
        text: "\u00bfNuestro sistema de alarma funciona? S\u00ed, pero est\u00e1 hipersensible.",
      },
      {
        type: "heading",
        text: "\u00bfQu\u00e9 ocurre en el cerebro paso a paso?",
      },
      {
        type: "steps",
        title: "El circuito de la ansiedad",
        items: [
          "La am\u00edgdala act\u00faa como sistema de alarma: detecta posibles amenazas y activa la respuesta fisiol\u00f3gica de hiperactivaci\u00f3n y sobrealerta en milisegundos.",
          "El hipocampo analiza el contexto y lo compara con situaciones previas, preparando el terreno para la regulaci\u00f3n cognitiva.",
          "La corteza prefrontal interviene y eval\u00faa la situaci\u00f3n ejerciendo control inhibitorio\u2026 o permitiendo que la respuesta ante amenaza se complete.",
          "Si la respuesta se completa sin regulaci\u00f3n, da lugar a la respuesta ansiosa persistente y a la perpetuaci\u00f3n del bucle de hiperalerta e hiperreactividad.",
        ],
      },
      {
        type: "paragraph",
        text: "El problema es que la alarma est\u00e1 dise\u00f1ada para reaccionar en milisegundos, y los procesos cognitivos \u2014el pensamiento\u2014 necesitan emplear m\u00e1s tiempo. Para la vida moderna, donde \"el depredador\" suele ser un acontecimiento cotidiano y no una situaci\u00f3n de vida o muerte, el sistema resulta disfuncional si opera con los mecanismos de defensa hiperreactivos.",
      },
      {
        type: "heading",
        text: "\u00bfLa ansiedad tiene cura?",
      },
      {
        type: "paragraph",
        text: "Como hemos explicado, la ansiedad nace de un mecanismo de supervivencia inherente al ser humano. Lo m\u00e1s acertado ser\u00eda decir que la ansiedad tiene tratamiento. Aunque si este tratamiento funciona y se reducen las respuestas de activaci\u00f3n ante los est\u00edmulos neutros \u2014apareciendo \u00fanicamente ante situaciones de riesgo real\u2014 s\u00ed puede interpretarse como cura.",
      },
      {
        type: "paragraph",
        text: "El primer paso del tratamiento consiste en identificar qu\u00e9 est\u00edmulos y pensamientos activan la respuesta de ansiedad. A veces no es necesario que ocurra un acontecimiento externo: nuestro propio pensamiento puede ser un activador interno.",
      },
      {
        type: "paragraph",
        text: "Una vez identificados los agentes activadores, debemos ahondar en esas creencias o pensamientos catastrofistas o anticipatorios \u2014las com\u00fanmente llamadas distorsiones cognitivas\u2014 que conllevan un an\u00e1lisis sesgado o errado sobre la amenaza percibida. Son una trampa de nuestro propio pensamiento.",
      },
      {
        type: "paragraph",
        text: "Tras identificar estas distorsiones y conocer las situaciones que las activan, el trabajo terap\u00e9utico consiste en modificar estas interpretaciones disfuncionales: apoderarnos de ellas y darles un giro de guion. Es as\u00ed como podemos conseguir un cambio en nuestro circuito neuronal, logrando una respuesta adaptativa ante esos est\u00edmulos que, pese a su neutralidad, tanto han revuelto nuestros circuitos mentales.",
      },
      {
        type: "cta",
        title: "\u00bfReconoces estos patrones en ti?",
        text: "Si la ansiedad est\u00e1 afectando tu d\u00eda a d\u00eda, el primer paso es hablar con alguien. Una sesi\u00f3n puede cambiar mucho.",
      },
    ],
  },
  {
    slug: "culpa-emocion",
    title:
      "La culpa: cuando una emoci\u00f3n necesaria se convierte en un problema",
    tag: "Emociones \u00b7 Autoexigencia",
    date: "Marzo 2026",
    datePublished: "2025-03-15",
    description:
      "La culpa no es negativa en s\u00ed misma. El problema aparece cuando deja de ser una se\u00f1al puntual y se convierte en una forma habitual de relacionarnos con nosotros mismos.",
    content: [
      {
        type: "paragraph",
        text: "En consulta, una de las emociones que m\u00e1s aparece \u2014aunque muchas veces de forma silenciosa\u2014 es la culpa. No siempre llega con ese nombre. A veces se presenta como ansiedad, como tristeza persistente o como una sensaci\u00f3n constante de no estar haciendo las cosas suficientemente bien.",
      },
      {
        type: "paragraph",
        text: "Con el tiempo, uno aprende a reconocerla r\u00e1pido. Aparece en frases como: \u00abs\u00e9 que no deber\u00eda sentirme as\u00ed, pero me siento fatal\u00bb, \u00abseguro que es culpa m\u00eda\u00bb o \u00abpodr\u00eda haber hecho algo m\u00e1s\u00bb.",
      },
      {
        type: "paragraph",
        text: "La culpa forma parte de la vida emocional de cualquier persona. No es una emoci\u00f3n negativa en s\u00ed misma. De hecho, tiene una funci\u00f3n importante: nos ayuda a revisar nuestras acciones, reparar errores y cuidar nuestras relaciones.",
      },
      {
        type: "quote",
        text: "El problema aparece cuando la culpa deja de ser una se\u00f1al puntual y se convierte en una forma habitual de relacionarnos con nosotros mismos.",
      },
      {
        type: "heading",
        text: "Por qu\u00e9 sentimos culpa",
      },
      {
        type: "paragraph",
        text: "La culpa est\u00e1 muy relacionada con la forma en que aprendemos a interpretar lo que hacemos. Desde peque\u00f1os vamos incorporando normas, valores y expectativas: qu\u00e9 est\u00e1 bien, qu\u00e9 est\u00e1 mal, qu\u00e9 se espera de nosotros.",
      },
      {
        type: "paragraph",
        text: "Con el paso de los a\u00f1os, esas normas dejan de venir de fuera. Las interiorizamos \u2014 pasan a formar parte de nuestra propia manera de evaluarnos. Por eso muchas veces sentimos culpa incluso cuando nadie nos est\u00e1 juzgando. Somos nosotros mismos quienes lo hacemos.",
      },
      {
        type: "paragraph",
        text: "En consulta es frecuente ver c\u00f3mo cada persona tiene un \"juez interno\" m\u00e1s o menos exigente. Algunas pueden cometer un error, aprender de \u00e9l y seguir adelante. Otras, en cambio, se quedan atrapadas durante d\u00edas o semanas en pensamientos de reproche.",
      },
      {
        type: "heading",
        text: "Cuando la culpa se vuelve excesiva",
      },
      {
        type: "paragraph",
        text: "A lo largo de los a\u00f1os he visto que muchas personas que sienten culpa con frecuencia comparten algo en com\u00fan: un nivel muy alto de exigencia consigo mismas. Son personas responsables, comprometidas, que suelen intentar hacer las cosas bien. Pero esa misma responsabilidad puede volverse en su contra cuando aparece la idea de que cualquier error es una se\u00f1al de fracaso personal.",
      },
      {
        type: "paragraph",
        text: "En estos casos, la culpa deja de cumplir su funci\u00f3n inicial. Ya no ayuda a reflexionar ni a reparar. Simplemente alimenta un di\u00e1logo interno muy duro.",
      },
      {
        type: "thoughts",
        title: "Pensamientos frecuentes",
        items: [
          "Deber\u00eda haberlo hecho mejor",
          "Seguro que he decepcionado a alguien",
          "Todo depende de m\u00ed",
        ],
      },
      {
        type: "paragraph",
        text: "Este tipo de pensamientos suelen ir acompa\u00f1ados de una sensaci\u00f3n persistente de insuficiencia.",
      },
      {
        type: "heading",
        text: "La culpa en la vida cotidiana",
      },
      {
        type: "paragraph",
        text: "En los \u00faltimos a\u00f1os se ha vuelto cada vez m\u00e1s com\u00fan ver formas de culpa relacionadas con el ritmo de vida actual. Muchas personas sienten culpa por no llegar a todo: trabajo, familia, responsabilidades, tiempo personal. Existe una sensaci\u00f3n bastante extendida de que siempre podr\u00edamos estar haciendo m\u00e1s.",
      },
      {
        type: "paragraph",
        text: "Tambi\u00e9n aparece con frecuencia la comparaci\u00f3n con los dem\u00e1s. Vivimos rodeados de mensajes que transmiten la idea de que debemos ser productivos, felices, equilibrados y exitosos al mismo tiempo. Cuando la realidad no coincide con ese ideal, la culpa aparece con facilidad.",
      },
      {
        type: "quote",
        text: "Ninguna persona puede hacerlo todo bien todo el tiempo.",
      },
      {
        type: "heading",
        text: "La diferencia entre una culpa sana y una culpa que hace da\u00f1o",
      },
      {
        type: "paragraph",
        text: "No toda culpa es perjudicial. Cuando es proporcionada a la situaci\u00f3n puede ser una emoci\u00f3n muy valiosa.",
      },
      {
        type: "comparison",
        items: [
          {
            title: "Culpa saludable",
            text: "Aparece cuando reconocemos que algo que hemos hecho ha afectado a otra persona. Nos impulsa a pedir disculpas, reparar el da\u00f1o o actuar de forma diferente en el futuro.",
          },
          {
            title: "Culpa problem\u00e1tica",
            text: "Aparece incluso cuando no existe una responsabilidad real o la situaci\u00f3n est\u00e1 fuera de nuestro control. Se mantiene durante mucho tiempo y se acompa\u00f1a de un juicio muy duro hacia uno mismo.",
          },
        ],
      },
      {
        type: "paragraph",
        text: "En esos casos, la persona no aprende de la experiencia. Simplemente se castiga.",
      },
      {
        type: "heading",
        text: "Aprender a relacionarnos de otra manera con la culpa",
      },
      {
        type: "paragraph",
        text: "Una parte importante del trabajo terap\u00e9utico consiste en revisar c\u00f3mo se construyen esos sentimientos de culpa. Muchas veces, detr\u00e1s de ellos hay creencias muy profundas sobre c\u00f3mo \"deber\u00edamos\" ser: siempre fuertes, siempre responsables, siempre capaces de resolverlo todo.",
      },
      {
        type: "paragraph",
        text: "Cuestionar esas ideas no significa dejar de asumir responsabilidades. Significa reconocer que equivocarse forma parte de la experiencia humana.",
      },
      {
        type: "paragraph",
        text: "Con el tiempo, cuando las personas empiezan a tratarse con un poco m\u00e1s de comprensi\u00f3n, la culpa pierde intensidad. Deja de ser un reproche constante y vuelve a ocupar el lugar que realmente le corresponde: una emoci\u00f3n que puede ense\u00f1arnos algo, pero que no tiene por qu\u00e9 definir qui\u00e9nes somos.",
      },
      {
        type: "heading",
        text: "Una reflexi\u00f3n final",
      },
      {
        type: "paragraph",
        text: "Despu\u00e9s de muchos a\u00f1os de trabajo cl\u00ednico, si hay algo que he aprendido es que la mayor\u00eda de las personas son mucho m\u00e1s duras consigo mismas de lo que ser\u00edan con cualquier otra persona.",
      },
      {
        type: "paragraph",
        text: "La culpa, cuando se vuelve excesiva, suele ser una se\u00f1al de esa dureza interna. Aprender a reconocerla, entender de d\u00f3nde viene y ponerla en perspectiva puede ser un paso importante para vivir con m\u00e1s equilibrio y m\u00e1s calma.",
      },
      {
        type: "quote",
        text: "Cometer errores no nos convierte en malas personas. Nos convierte, simplemente, en personas.",
      },
      {
        type: "cta",
        title: "\u00bfTe identificas con alguno de estos patrones?",
        text: "Si la culpa est\u00e1 ocupando demasiado espacio en tu vida, trabajarlo en terapia puede marcar una gran diferencia.",
      },
    ],
  },
  {
    slug: "vacio-emocional",
    title:
      "El vac\u00edo emocional: No sentir nada... tambi\u00e9n tiene un significado",
    tag: "Emociones \u00b7 Desconexi\u00f3n",
    date: "Abril 2025",
    datePublished: "2025-04-01",
    description:
      "El vac\u00edo emocional no es simplemente no sentir. Es el resultado de un proceso en el que la persona se ha ido desconectando de su experiencia emocional.",
    content: [
      {
        type: "paragraph",
        text: "Hay algo especialmente desconcertante en consulta, y no suele ser lo m\u00e1s evidente. No es la ansiedad intensa, ni la tristeza profunda, ni siquiera la ira desbordada. Es ese momento en el que alguien se sienta y dice: \u00abNo siento nada\u00bb. Sin l\u00e1grimas, sin un relato especialmente dram\u00e1tico, sin un motivo claro que justifique el malestar. Solo una especie de silencio interno dif\u00edcil de explicar.",
      },
      {
        type: "paragraph",
        text: "Y, sin embargo, ese vac\u00edo pesa.",
      },
      {
        type: "paragraph",
        text: "El vac\u00edo emocional no se vive como una emoci\u00f3n concreta, sino como la ausencia aparente de ellas. Pero esa \"ausencia\" es enga\u00f1osa. Porque en la mayor\u00eda de los casos no estamos ante una falta real de experiencia emocional, sino ante una desconexi\u00f3n de esa experiencia. La persona sigue sintiendo, pero no logra acceder, identificar o procesar lo que ocurre dentro.",
      },
      {
        type: "comparison",
        items: [
          {
            title: "Calma",
            text: "Implica regulaci\u00f3n, integraci\u00f3n y coherencia interna. Es bienestar real, presencia activa.",
          },
          {
            title: "Vac\u00edo",
            text: "Va acompa\u00f1ado de desconexi\u00f3n, apat\u00eda y extra\u00f1eza con uno mismo. No es bienestar; es desconexi\u00f3n del malestar.",
          },
        ],
      },
      {
        type: "paragraph",
        text: "Muchas personas describen este estado como funcionar en \"piloto autom\u00e1tico\". Cumplen con sus responsabilidades, mantienen conversaciones, incluso pueden re\u00edr o mostrarse funcionales, pero internamente no hay implicaci\u00f3n real. Las cosas no terminan de impactar. Nada emociona demasiado, pero tampoco duele demasiado. Todo queda en una especie de t\u00e9rmino medio plano.",
      },
      {
        type: "quote",
        text: "Sin embargo, no sentir tambi\u00e9n es una forma de sentir.",
      },
      {
        type: "heading",
        text: "No sentir tambi\u00e9n cumple una funci\u00f3n",
      },
      {
        type: "paragraph",
        text: "Una de las ideas m\u00e1s relevantes para entender el vac\u00edo emocional es esta: no sentir tambi\u00e9n cumple una funci\u00f3n. No es un fallo del sistema, es una respuesta del sistema.",
      },
      {
        type: "paragraph",
        text: "Cuando determinadas emociones resultan demasiado intensas, demasiado frecuentes o demasiado dif\u00edciles de gestionar, el organismo puede activar una especie de \"apagado parcial\". No se trata de una decisi\u00f3n consciente, sino de un mecanismo de protecci\u00f3n. Si sentir duele demasiado, la soluci\u00f3n m\u00e1s eficiente a corto plazo es reducir la intensidad global.",
      },
      {
        type: "paragraph",
        text: "El problema es que este ajuste no es selectivo. No se apagan solo la tristeza o la ansiedad; tambi\u00e9n se aten\u00faan la alegr\u00eda, la motivaci\u00f3n o el inter\u00e9s. El resultado no es equilibrio, es aplanamiento emocional. Y ese aplanamiento, mantenido en el tiempo, se experimenta como vac\u00edo.",
      },
      {
        type: "heading",
        text: "La evitaci\u00f3n emocional: el origen silencioso",
      },
      {
        type: "paragraph",
        text: "Uno de los factores m\u00e1s frecuentes detr\u00e1s del vac\u00edo es la evitaci\u00f3n emocional. No en un sentido obvio, sino en formas m\u00e1s sutiles y socialmente reforzadas.",
      },
      {
        type: "list",
        title: "Formas habituales de evitaci\u00f3n",
        items: [
          "Evitar conflictos para no generar malestar",
          "Evitar conversaciones inc\u00f3modas",
          "Evitar tomar decisiones que implican incertidumbre",
          "Evitar parar y pensar",
        ],
      },
      {
        type: "paragraph",
        text: "A corto plazo, esta estrategia funciona. Reduce la activaci\u00f3n, evita el sufrimiento inmediato y permite seguir adelante. El problema aparece cuando se convierte en un patr\u00f3n estable. Porque evitar sentir no elimina las emociones, solo impide procesarlas. Y lo que no se procesa no desaparece; se acumula, se transforma o se bloquea.",
      },
      {
        type: "quote",
        text: "No es que la persona no tenga emociones. Es que ha entrenado, sin darse cuenta, a no contactar con ellas.",
      },
      {
        type: "heading",
        text: "Cuando todo funciona... pero nada conecta",
      },
      {
        type: "paragraph",
        text: "Otra caracter\u00edstica relevante del vac\u00edo emocional es que no siempre aparece en contextos claramente disfuncionales. Muchas personas que lo experimentan tienen una vida aparentemente estable: trabajan, mantienen relaciones, cumplen objetivos. Y aun as\u00ed, sienten que algo no encaja.",
      },
      {
        type: "paragraph",
        text: "Esto genera una disonancia importante: \u00abSi todo est\u00e1 bien, \u00bfpor qu\u00e9 me siento as\u00ed?\u00bb. Y esa pregunta, lejos de aclarar, suele aumentar la sensaci\u00f3n de extra\u00f1eza.",
      },
      {
        type: "paragraph",
        text: "En estos casos, es frecuente encontrar trayectorias marcadas por la autoexigencia y la orientaci\u00f3n al rendimiento. Personas que han aprendido a funcionar bien, a adaptarse, a responder a lo que se espera de ellas\u2026 pero que han ido dejando en segundo plano su experiencia interna. Han priorizado el hacer sobre el sentir. Y cuando el hacer deja de ser suficiente, aparece el vac\u00edo.",
      },
      {
        type: "heading",
        text: "El vac\u00edo tras la sobrecarga",
      },
      {
        type: "paragraph",
        text: "Otra v\u00eda frecuente hacia el vac\u00edo emocional es la saturaci\u00f3n. No necesariamente un evento puntual, sino una acumulaci\u00f3n de demandas a lo largo del tiempo: periodos prolongados de estr\u00e9s, responsabilidad constante sin espacios de recuperaci\u00f3n, exposici\u00f3n continuada a situaciones emocionalmente exigentes.",
      },
      {
        type: "paragraph",
        text: "En este contexto, el vac\u00edo funciona como un mecanismo de \"apagado por saturaci\u00f3n\". El sistema no puede seguir procesando al mismo nivel y reduce la intensidad general para protegerse. Desde fuera puede parecer desmotivaci\u00f3n o apat\u00eda. Desde dentro, muchas veces se vive como cansancio profundo y una sensaci\u00f3n de estar desconectado de todo.",
      },
      {
        type: "heading",
        text: "El error de intentar llenarlo r\u00e1pido",
      },
      {
        type: "paragraph",
        text: "Ante el vac\u00edo, la reacci\u00f3n m\u00e1s intuitiva suele ser intentar salir de \u00e9l cuanto antes. Y para eso, muchas personas recurren a aumentar la estimulaci\u00f3n externa: m\u00e1s planes, m\u00e1s actividad, m\u00e1s distracci\u00f3n.",
      },
      {
        type: "paragraph",
        text: "A corto plazo, esto puede generar cierta activaci\u00f3n. Pero no resuelve el n\u00facleo del problema. Porque el vac\u00edo no se origina en la falta de est\u00edmulos, sino en la desconexi\u00f3n interna. A\u00f1adir m\u00e1s cosas fuera no garantiza reconectar dentro.",
      },
      {
        type: "heading",
        text: "Recuperar la conexi\u00f3n: un proceso poco inmediato",
      },
      {
        type: "paragraph",
        text: "Salir del vac\u00edo emocional no consiste en \"volver a sentir\" de golpe. No es un interruptor que se activa. Es un proceso gradual que implica recuperar la capacidad de contacto con la propia experiencia. Y eso no siempre es agradable.",
      },
      {
        type: "paragraph",
        text: "Porque lo primero que suele aparecer al reconectar no son emociones positivas, sino precisamente aquellas que se hab\u00edan evitado: tristeza, miedo, frustraci\u00f3n, inseguridad. Por eso muchas personas, sin darse cuenta, vuelven a desconectarse.",
      },
      {
        type: "list",
        title: "El trabajo terap\u00e9utico implica",
        items: [
          "Prestar atenci\u00f3n a lo que se siente, aunque sea difuso",
          "Poner nombre a estados internos",
          "Reducir la evitaci\u00f3n sistem\u00e1tica",
          "Cuestionar patrones de funcionamiento autom\u00e1ticos",
        ],
      },
      {
        type: "quote",
        text: "M\u00e1s que preguntarse '\u00bfc\u00f3mo dejo de sentirme as\u00ed?', la pregunta \u00fatil suele ser otra: \u00bfQu\u00e9 ha tenido que pasar para que haya dejado de sentir?",
      },
      {
        type: "heading",
        text: "Una se\u00f1al, no un final",
      },
      {
        type: "paragraph",
        text: "El vac\u00edo emocional suele vivirse como un punto muerto, pero en muchos casos es justo lo contrario. Es el momento en el que determinadas estrategias dejan de funcionar. Ya no basta con seguir haciendo lo mismo, ya no sirve seguir evitando, ya no es suficiente mantener la inercia.",
      },
      {
        type: "paragraph",
        text: "Y ah\u00ed es donde aparece la oportunidad de cambio. No porque el vac\u00edo sea algo positivo en s\u00ed mismo, sino porque obliga a revisar lo que hasta ahora se ha dado por v\u00e1lido.",
      },
      {
        type: "summary",
        title: "En resumen",
        items: [
          "No es ausencia, es protecci\u00f3n",
          "No es calma, es desconexi\u00f3n",
          "No es el problema inicial, es la consecuencia",
        ],
      },
      {
        type: "paragraph",
        text: "El vac\u00edo no se resuelve llen\u00e1ndolo desde fuera, sino entendiendo qu\u00e9 lo ha generado y recuperando progresivamente la capacidad de conectar con lo que ocurre dentro. Ah\u00ed es donde empieza el trabajo real.",
      },
      {
        type: "cta",
        title: "\u00bfSientes que est\u00e1s en piloto autom\u00e1tico?",
        text: "El vac\u00edo emocional tiene soluci\u00f3n. Entender qu\u00e9 lo genera es el primer paso para recuperar la conexi\u00f3n contigo mismo.",
      },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS_DATA.find((post) => post.slug === slug);
}
