// Datos de la aplicación
const appData = {
  usuarios: [
    {"username": "iJaque", "password": "3009", "nivel": "total"},
    {"username": "cfvn", "password": "3009", "nivel": "parcial"}
  ],
  galerias: [
    {
      "id": 1,
      "titulo": "Vacaciones de Verano",
      "descripcion": "Fotos de las vacaciones familiares",
      "fotos": [
        "https://picsum.photos/400/300?random=1",
        "https://picsum.photos/400/300?random=2",
        "https://picsum.photos/400/300?random=3",
        "https://picsum.photos/400/300?random=4"
      ]
    },
    {
      "id": 2,
      "titulo": "Cumpleaños",
      "descripcion": "Celebraciones especiales",
      "fotos": [
        "https://picsum.photos/400/300?random=5",
        "https://picsum.photos/400/300?random=6",
        "https://picsum.photos/400/300?random=7",
        "https://picsum.photos/400/300?random=8",
        "https://picsum.photos/400/300?random=9"
      ]
    },
    {
      "id": 3,
      "titulo": "Momentos Especiales",
      "descripcion": "Recuerdos únicos",
      "fotos": [
        "https://picsum.photos/400/300?random=10",
        "https://picsum.photos/400/300?random=11",
        "https://picsum.photos/400/300?random=12"
      ]
    }
  ],
  cuentos: [
    {
      "id": 1,
      "titulo": "Capítulo 1 — Donde lo invisible comienza a tomar forma —",
      "contenido": `Las conversaciones tímidas, escondidas del bullicio del mundo, fueron el germen silencioso de esta historia. En esos días suspendidos por la pandemia —una noche alargada que se cernía sobre la tierra como un manto espeso de incertidumbre—, no había más futuro que el día siguiente, ni más certeza que el parpadeo lento de las horas. La promesa de un “hasta luego” se deshacía lentamente con cada viaje de ida y vuelta por las calles grises de Santiago, como si el porvenir mismo se negara a comprometerse con algo tan frágil como la esperanza.

Y sin embargo, un día cualquiera, sin campanas ni augurios, un suceso tan inesperado como leve cambió el curso del río. No se trató de una revelación, ni de un relámpago, sino de una presencia súbita, sutil, que se instaló sin permiso en los bordes del alma. Fue en ese instante, tan pequeño que apenas ocupa espacio en el recuerdo, donde comenzó a germinar esta historia. Una historia tan bella en su esencia, que si algún día se agotaran las palabras y la inspiración se negara a visitarme, bastaría con evocarla para que algo en el corazón volviera a latir con ritmo de poesía.

No recuerdo la fecha exacta, y mentiría si me atreviera a inventarla. Pero el saludo tímido, leve como el aleteo de una mariposa en la penumbra, lo guardo como un tesoro sin nombre. Fue una visita trivial, un día cualquiera entre amigos, uno de esos días que no prometen más que su propio pasar, y sin embargo, dejó en mí una plenitud extraña, una sensación de haber asistido, sin saberlo, al primer acto de algo que ya estaba escrito. No de inmediato, porque los hilos del destino —tejidos por manos invisibles y antiguas— rara vez se apresuran. Pero ahí, sin que nadie lo supiera, comenzó a girar la rueda.

Un saludo. Eso fue todo. Un “hola” cruzado entre dos desconocidos, sin antecedentes, sin historia, sin más que la tibieza del momento. Pero fue también el roce de dos caminos que, separados por años y geografías, parecían haber estado aguardando ese cruce desde el origen mismo del tiempo. Si las moiras —las tejedoras eternas de la vida— quisieron ese encuentro, no lo sabremos nunca. Pero algo en ese instante pequeño nos excedía.

Allí nació el balbuceo de las miradas nuevas, la risa que se escapa sin razón, las palabras que no se dicen por vergüenza, por promesas previas, o quizás por dejar que la historia madure a su tiempo. Porque toda historia necesita su hervor, y esta, en su tibieza inicial, ya tenía el aroma de lo inevitable.

Y así, casi sin darnos cuenta, el mundo giró un poco distinto. Tú, sin saberlo, te convertiste en la figura que mis noches empezarían a visitar sin permiso. Y yo, sin entender del todo por qué, empecé a escribir con la memoria lo que ahora apenas me atrevo a poner en palabras.
Ese fue el inicio. Un encuentro fortuito entre quien ahora intenta escribir esta historia, y tú, musa imprevista, destino disfrazado de casualidad. Un comienzo leve, como todos los verdaderos comienzos, para esta historia que apenas comienza a escribirse.`,
      "audio": "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg"
    },
    {
      "id": 2,
      "titulo": "Capítulo 2 — Donde la tentación no es deseo —",
      "contenido": `Si en esta vida me obligaran a desnudar un pecado —un solo y diminuto grano de arena entre la inmensidad de mi culpa— confesaría este: ansiaba verte.No era deseo carnal ni lujuria disfrazada. No. Era un reclamo más oscuro, más silencioso, más difícil de nombrar: un hambre del alma que pedía coincidir contigo en el tiempo, aunque fuera a destiempo del destino. Y me duele admitirlo, porque nunca he tolerado la sombra de la traición ni he permitido que mi moral se arrodille ante los caprichos del corazón. Pero quería verte. Lo confieso con vergüenza de penitente, con la frente rendida ante la certeza de mi flaqueza. Quería verte.
Aquel primer saludo no estremeció la tierra ni movió los relojes del mundo. Nada cambió en apariencia. Tú seguiste con tu paso decidido, con esa convicción de los que se lanzan al mar convencidos de que hay orilla, mientras yo arrastraba mis pies por el sendero que me fue asignado, duro como piedra y frío como sepulcro. Mi camino se me revelaba inevitable, definitivo, aunque al recorrerlo me sintiera condenado a una marcha sin aire, sin piel, sin luz.
Así fuimos: tú con la vibración fulgurante de quien recién comienza a levantar su vida, y yo con la resignación lenta de quien ya ha comprendido que la suya se le escurre. Como un anciano que avanza porque sabe el rumbo, aunque sus fuerzas se hayan quedado muy atrás. Caminábamos.
Nuestros encuentros eran migajas: saludos al pasar, preguntas triviales sobre tus estudios, conversaciones que apenas arañaban la superficie de la vida. Pero entre palabra y palabra se infiltraba una corriente invisible. Estaba en la manera en que bajabas la mirada para responder, en la manera en que mi voz se disfrazaba de ligereza para no desnudar el júbilo clandestino de verte. Eran juegos de inocencia, sí. Pero todos los incendios del mundo han nacido del fuego con que los niños se entretienen.
El programa apareció como pretexto de la vida para arrimarnos más. Y entonces tú, como si obedecieras a un mandato natural, comenzaste a atraer miradas. Llegaban nombres, sonrisas, promesas en ciernes. Yo escuchaba tu voz enumerarlos, y cada número descendía sobre mí con la dulzura implacable de un puñal recién templado.
¿Cómo iba yo, que no tenía siquiera derecho a imaginarte, a disputar un espacio entre esos nombres? ¿Cómo atreverme a soñar con ser posibilidad, si apenas era sombra en tu paisaje? No debía pensarlo. No podía. Sería una afrenta contra todo lo que alguna vez creí de mí mismo, una traición a los huesos que sostienen mi dignidad. Tú eras y debías seguir siendo ajena, intacta, lejana. Un jardín sagrado que jamás me pertenecería. Un libro cerrado con lacre que no estaba escrito para mis manos.
Y sin embargo, había eternidad en cada instante tuyo. Bastaba un cruce de pasillo, una sombra compartida, un saludo al declive de la tarde, para que mi corazón recordara que aún podía golpear con violencia contra mis costillas. Era una felicidad modesta, incompleta, como esas flores que brotan en los cementerios: frágil, prohibida, pero obstinadamente viva.
Así fue como el verano comenzó a extinguirse, consumido sin remedio como vela que se apaga en silencio. Los cambios llegaron con pasos pequeños pero definitivos: entre ellos, el cambio de casa. Sin anuncio, sin preámbulo. Y con él llegaste tú, o al menos, llegaste más cerca.
No lo esperaba. Tal vez por eso dolió menos. O tal vez dolió más. Porque desde entonces te veía con frecuencia, y cada encuentro devolvía al aire la consistencia necesaria para respirar. Comprendí, entonces, lo que jamás me había sido revelado: que a veces basta con una sola persona para que todo el universo se sostenga en pie.Y esa persona, eras tú.`,
      "audio": "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg"
    },
    {
      "id": 3,
      "titulo": "Capítulo 3 — Donde los silencios son espejos",
      "contenido": `Ya eras ajena, y tu felicidad se extendía como un resplandor inevitable junto a aquel hombre que ocupaba el lugar que nunca me estuvo destinado. Mi papel era un eco, un susurro terciario en la obra de tu vida, y yo lo aceptaba con la mansedumbre de los condenados, aunque en secreto mi imaginación, insaciable y clandestina, se complacía en rozar tus labios como se paladea la dulzura de un mango recién abierto, ese manjar que no se muerde sino que se deshace en la boca con el lento goteo de su propio néctar. Y sin embargo, nada podía hacer contra el muro infranqueable de tu alegría. Porque, aunque la tentación se me presentara como un demonio enardecido, no hubiera tenido jamás la crueldad de arrebatarte un segundo de dicha, ni siquiera a cambio de toda la eternidad. Tu felicidad era mi frontera sagrada, y yo me sabía exiliado de ella.
La mía, en cambio, era una existencia ya marchita. Mi compromiso había terminado como termina una vela consumida por el viento: sin espectáculo, sin aplausos, sin redención. Y con su muerte arrastró consigo lo poco que me quedaba de amor propio, de dignidad, de valor. Quedé reducido a un despojo que apenas caminaba entre las ruinas de sí mismo, incapaz de imaginarse posibilidad para nadie, y menos aún para ti, que resplandecías con la obstinación de los cuerpos destinados a la memoria de los hombres. ¡Qué cruel y tramposo es el destino cuando decide amarrarnos entre espinas, imponiéndonos pruebas que no buscamos! Si tan solo concediera un anticipo, un mínimo resplandor que anunciara el porvenir, acaso tendríamos la fuerza de prepararnos; pero no, el destino es verdugo silencioso, y goza en vernos ciegos y desarmados.
Fue entonces cuando comencé a frecuentar tu casa, disfrazando mi insistencia con el nombre de otros, aunque era tu nombre el único que mi voz buscaba, tu rastro el único que mis ojos ansiaban. Cada encuentro era migaja bendita, instante breve que el mundo me regalaba como limosna: escasos, fugaces, triviales… y sin embargo, para mí, eran tesoros clandestinos que guardaba en lo más hondo. Mientras tanto, tú crecías hacia una hermosura que parecía tallada por los mismos dioses, prueba irrefutable de que lo divino había querido ensayar su arte en un cuerpo de mujer. Y yo lo veía todo, lo atesoraba todo, lo sufría todo, consciente de que otro hombre bebía del milagro que a mí me estaba negado.
Recuerdo con un peso de eternidad aquel dieciocho de septiembre que nos reunió entre risas y humo de asados. El aire olía a vino y empanadas, y sin embargo, el único perfume que me embriagaba era tu cercanía. Estabas sola por primera vez, sin las cadenas de tu compañía habitual, y mi esperanza se encendió como una hoguera repentina. Pero la ilusión pronto fue herida por la aparición de esa mujer a quien todos llamaban, con una ironía cruel, la “bella durmiente”. Su sombra robaba espacio y oxígeno, y mis intentos de acercarme se reducían a espejismos: te buscaba con la insistencia de un ciego en la penumbra, te ofrecía refrescos con la torpeza de un adolescente, te robaba miradas fugaces como quien roba pan en la plaza; y sin embargo, cada vez que creía tenerte cerca, te me escurrías como agua imposible. Te vi mirarme —lo juro por mis huesos—, te sorprendí clavando tus ojos en mi acompañante, con un gesto que parecía interrogar al mundo entero sin pronunciar palabra. Pero apenas la sospecha me rozaba, ya estabas de nuevo lejos, resguardada tras tu propia timidez.
Si retrocediera el tiempo, quizá hubiera tomado tu mano en ese mismo instante, desafiando la trama que nos quería ajenos, pero agradezco la paciencia que la vida me impuso. Porque entendí, aunque tarde, que esta historia no estaba escrita para la premura. Era un relato condenado a la lenta alquimia de los fogones, una escritura destinada a cocerse en brasas suaves, a esperar su sazón hasta que el hambre fuera insoportable. Paso a paso.
Tiempo después, otra celebración nos encontró. El cumpleaños de una amiga nos reunió bajo la música, las luces amarillentas y la algarabía de los invitados. Y allí estabas otra vez. Y otra vez, como un verdugo repetido, también estaba él, tu enamorado. Mi deseo de hablarte en secreto se quebraba contra su presencia, pero mi necesidad de arrimarme a tu orilla no se rendía. Me acerqué cuanto pude, robando instantes, respirando tu voz, conservando tus sonrisas como reliquias destinadas a mis vigilias nocturnas. No eran suficientes, nunca lo serían, pero alcanzaban para engañar a la sospecha, para ocultar la verdad que ya me ardía en los huesos.
Y tú, reina de mis silencios, guardiana de mis desvelos, tú que eras principio y fin de todo lo que aún quedaba vivo en mí… seguías escapando. Te me disolví­as en la multitud como si el destino, implacable y paciente, todavía no quisiera permitirnos el sacrilegio de acercarnos demasiado pronto.
`,
      "audio": "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg"
    },
    {
      "id": 4,
      "titulo": "Capítulo 4 — Donde la espera se vuelve condena —",
      "contenido": `El 2022 se extinguía como una vela consumida, y con él también se deshacían nuestras coincidencias. Cada encuentro se volvió más esquivo, más breve, más ajeno, como si el destino hubiera decidido enmudecer los relojes que antes nos regalaban instantes de cercanía. Tú vibrabas en una frecuencia que mi corazón no alcanzaba a escuchar, cautiva en un amor juvenil que te hacía brillar con la luz de los que recién despiertan a la vida. Yo, en cambio, recogía los fragmentos de un corazón fatigado, empeñado en reconstruirse aun sabiendo que quizá nunca podría acompasar su paso con el tuyo.
Entonces llegó aquella conversación inesperada, disfrazada de encargo trivial pero que para mí fue revelación secreta: se me confiaba la custodia de tu casa durante unas semanas, mientras las vacaciones alejaban a los tuyos. Para cualquiera habría sido solo una responsabilidad pasajera; para mí, fue un llamado que llevaba tu nombre oculto entre sus letras. Mi mente, indócil y febril, corrió de inmediato hacia ti, levantando fantasías que no tenían derecho a existir. Imaginaba jugadas de ajedrez imposibles donde, con un solo movimiento, pudiera quebrar el tablero del destino y acercarme a ti. Pero la vida, siempre celosa de mis ilusiones, volvió a derrumbarlas con la misma facilidad con que el viento disipa un suspiro.
Me instalé allí, en ese palacio silencioso, durante los primeros días de diciembre. Y, para mi fortuna o desgracia, no te vi. Kim fue mi compañía fiel en esas noches largas, donde el calor del verano se mezclaba con el frío de la soledad. Entre lecturas, juegos y pensamientos que no confesé a nadie, mi corazón iba recomponiéndose con una paciencia que desconocía de sí mismo. Y sin embargo, la herida de no encontrarte seguía supurando.
Hasta que un día ocurrió lo inesperado: un mensaje tuyo rompió la quietud de mi teléfono. El sonido breve de la notificación me estremeció como un trueno en mitad de la calma. No quise abrirlo de inmediato; temía que su contenido deshiciera en un instante la dulzura de mi ilusión. Pero lo hice. Y allí estabas tú, con la naturalidad de quien no imagina el peso de sus palabras en la vida de otro.
Me decías que te llevarías a mi única compañía para que no pasar sola las fiestas. Conversamos, sí, pero apenas lo suficiente para sostener un hilo que, por más que yo intentara estirar, nunca llegaba a atar nada. Tus frases eran amables, breves, inocentes; las mías, un intento torpe por retener tu atención sin revelar la verdad que me devoraba en silencio. Pasaron los días, llegaron tus cercanos, y yo, guardián resignado de una casa sin ti, comprendí que ni siquiera ese encargo había sido la llave de un encuentro.
El año se apagó, y con él también se extinguió la pequeña esperanza que había encendido. El siguiente llegó sin piedad ni novedades: lo que antes eran encuentros escasos se hicieron aún más raros, y cada uno llevaba consigo el sabor áspero del desconsuelo. Nuestra historia seguía escrita en invisibles, como si el destino aún no se dignara a prestarnos ni una sola línea de su pluma.`,
      "audio": "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg"
    },
    {
      "id": 5,
      "titulo": "Capítulo 5 — Donde un instante basta para despertar los siglos —",
      "contenido": `Los dos años siguientes transcurrieron como arena entre los dedos: sin novedades, sin hallazgos, sin más que algún encuentro fortuito en la cocina o una mirada breve en reuniones donde apenas coincidíamos. Y así, poco a poco, mis esperanzas de acercarme a ti se iban marchitando, como flores olvidadas en un jarrón seco. Te veía feliz, siempre de la mano de aquel que habitaba el lugar de mis desvelos, y aunque mi corazón suplicaba que hablara, que siquiera reclamara un minuto de tu atención como quien roba pan al destino, mi promesa de velar por tu alegría seguía intacta. Callaba. Porque tu felicidad, aunque ajena, era mi frontera sagrada.
Debo confesarte algo que jamás dije: de parte de un amigo, siempre existió el intento de acercarme a ti. Sus comentarios eran insinuaciones veladas, como si quisiera borrar esta distancia y empujarme hacia tu orilla. Pero mi pudor, mi vergüenza, y sobre todo la certeza de verte tan lejana a cualquier posibilidad, me hicieron obviar aquellas insinuaciones, guardándolas apenas como anécdotas condenadas al olvido.
El tiempo avanzaba sin clemencia, y el verano volvía a perfilarse en el horizonte. Entonces ocurrió: esa invitación que marcaría un antes y un después. Como el aleteo de una mariposa que no agita el aire inmediato, pero que a la distancia provoca un huracán. Esa fecha quedó tatuada en mí: 2 de noviembre del 2024. El día que, según la perspectiva, fue inicio o final.
La víspera llegó a la invitación: un día en casa de amigos, una celebración cualquiera. No voy a mentir: mis ganas de asistir eran escasas, atrapado todavía en la bruma de mi desánimo. Pero entonces, una frase cambió todo: “irá la Cata”. Bastaron esas tres palabras para que mis pupilas se dilataran, mi pulso se desbocara y mi mente se convirtiera en un torbellino de emociones. Confirmé de inmediato, intentando disimular la tormenta que me habitaba. Y desde ese momento, las ansias fueron mi vigilia. Dormí poco, como si el amanecer mismo trajera un destino largamente postergado.
El día llegó, y contigo también la promesa. Apenas un saludo tímido, breve, con risas contenidas y un leve nerviosismo, bastó para teñir la jornada de esperanza. Aunque viajamos en autos distintos y las primeras horas nos mantuvieron en tareas separadas —tú, al cuidado de Aurorita; yo, perdido en la distracción del torneo—, existió un instante que quebró toda distancia: tu entrada al agua.
No hay palabra suficiente. Fue visión y revelación. Tu silueta, como obra de arte que ningún pintor podría atreverse a firmar, parecía dictada por la mano de Dios mismo. Me quedé absorto, perdido de toda realidad, suspendido en un segundo eterno donde el mundo se redujo a tu reflejo en la superficie. En ese instante, lo juro, me enamoré otra vez. Y en silencio, hice un pacto con los ángeles: si alguna gracia pudiera pedirse, que fuera la de amarte sin demora, sin trabas, sin obstáculos.
El día se tiñó de colores vivos: tu risa, tu cercanía, tu integración al grupo. Y en medio de todo, nuestra breve conversación en el agua. Insulsa, quizás, sin compromisos ni secretos, pero para mí fue sacramento. Mi corazón quedó en estado de shock, como si hubiera vuelto a latir después de años de exilio. Ese diálogo mínimo, esas palabras ligeras, me devolvieron un horizonte: quería enamorarte.
Y sin embargo, como todo lo nuestro hasta entonces, la plenitud se quebraba pronto. El fin de la jornada llegó, y otra vez se levantaron los muros. ¿Cómo lograr que te fijaras en mí, si ni siquiera podía sostener tu interés más allá de unos minutos? Seguías siendo ajena, un sueño de otros brazos, y mis deseos volvían a hundirse en la certeza amarga de lo imposible.
Pero aquella imagen —tu cuerpo temblando de frío, cubierto apenas por una toalla, riendo bajo el sol— me perseguirá siempre. En ese recuerdo vivo aún el deseo irrefrenable de cubrirte con mis brazos y prometerte que, mientras tu corazón se dejara amar por mí, jamás volvería a conocer la intemperie.
El regreso en auto, compartido, fue la última limosna del día. Las preguntas me incomodaron, no por su contenido, sino por mi miedo de que ahondar demasiado terminara alejándote más. Respondí con evasivas, mientras mis ojos buscaban, en tus gestos distraídos, algún indicio de interés que nunca encontré. Tus ojos permanecieron fijos en la ruta, implacables, recordándome lo que ya sabía: que mi sueño, por más que ardiera, seguiría siendo solo eso.
Esa tarde fue regalo y condena. Porque aunque pude disfrutarte, seguías siendo inexplicablemente lejana.`,
      "audio": "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg"
    },
    {
      "id": 6,
      "titulo": "Capítulo 6 — Donde el cauce se prepara para desbordar —",
      "contenido": `Luego de aquel día luminoso en que la vida me concedió apenas un destello de tu presencia, volvió la larga sequía de tu ausencia. Pasó un verano entero sin que mis ojos se cruzaran con los tuyos, y yo, resignado otra vez a la condena de lo imposible, aprendía de nuevo a vivir sin ti. Cada jornada era eco de la anterior, y tus recuerdos se convertían en reliquias que guardaba con la delicadeza de quien protege un pergamino antiguo: sabiendo que no podía volver a escribirlo, pero temiendo que el tiempo lo borrara. Así, tu imagen fue envejeciendo en mi memoria como un retrato descolorido, y la costumbre de verte ajena se asentaba sobre mis hombros con el peso de una piedra.
Pero la vida, caprichosa como es, siempre reserva giros que ni los más obstinados pueden prever. Una vez más, la ocasión vino disfrazada de encargo trivial: custodiar tu hogar. Parecía un gesto inocente, sin importancia, apenas una distracción de mis rutinas grises. Y sin embargo, lo comprendí apenas se pronunció la frase que habría de trastornar mis pulsos: “cualquier cosa, pregúntale a la Cata”. Bastaron esas palabras, tan simples, para que la sangre comenzara a correr por mis venas como río desbordado, y mi corazón —ese viejo prisionero cansado de esperar— volvió a agitarse con el temblor adolescente de mis quince años. La ilusión, que tantas veces había enterrado, resucitó de golpe con la violencia de un rayo. Quería verte. Quería verte como la primera vez que un hombre descubre la belleza del mundo en los ojos de una mujer.
Los instantes previos a mi llegada se convirtieron en un ceremonial de nervios y fantasías. Me sorprendí pensando en qué palabras usaría para saludarte, qué comentario trivial podría transformarse en puente, cómo se iluminaría tu rostro al verme entrar. Fumaba un cigarro tras otro, como si el humo pudiera sofocar la ansiedad que me devoraba el pecho, como si cada exhalación fuera ensayo de un encuentro que prometía lo extraordinario. Imaginaba tu risa, tu andar, el roce accidental de tu mano con la mía, y en ese teatro íntimo me sentía protagonista de una velada escrita por los dioses.
Pero no. La primera noche no fue mía. El golpe de la realidad me aguardaba con el filo de la decepción: estabas allí, sí, pero no sola. Él también. Tu amado, sombra y frontera de mis deseos, se erguía junto a ti como recordatorio cruel de que mi ilusión no era más que un espejismo. Tuve que disimular mi abatimiento con la destreza de un actor cansado: sonreí donde dolía, callé donde ardía, y transformé mi desilusión en una máscara indiferente. La noche, que yo había imaginado mágica, se redujo a un pasar más, un episodio trivial sin espacio para el prodigio.
Sin embargo, la derrota no apagó mis ganas. Al contrario, avivó un fuego aún más secreto. Al día siguiente, tras mi salida, mi pensamiento ya urdía pretextos para volver. Deseaba invitarte a algo, lo que fuera: una conversación ligera, un paseo breve, cualquier excusa que me permitiera robarte unos minutos en soledad. Anhelaba, con una obstinación casi infantil, que existiera una noche destinada solo para mí, sin testigos ni sombras, donde pudiera mirarte sin miedo y entregarte, aunque fuera en silencio, la totalidad de mi ser. Dejaba que el destino decidiera lo que había de pasar, pero en lo íntimo de mi pecho rogaba que al menos me concediera ese instante.
El trayecto de regreso a casa se me volvió interminable, teñido de nervios como los de un adolescente en vísperas de su primer amor. Pensaba en las palabras adecuadas, ensayaba excusas, imaginaba escenarios. Todo volvía a ser mágico, como si el tiempo me hubiese devuelto la inocencia perdida. Y sin embargo, otra vez la decepción aguardaba al final del camino: al volver, encontré la casa sumida en silencio. Las luces apagadas, la quietud impenetrable, la ausencia de cualquier signo de tu presencia. Ni una risa, ni un murmullo, ni un indicio de que estuvieras allí. El vacío me golpeó con la crudeza de la certeza: no estabas, no habías estado, quizá no estarías.
Me quedé quieto frente a esa evidencia, sin fuerzas para insistir. Comprendí que el destino, caprichoso y testarudo, no tenía intención alguna de concederme todavía el privilegio de tu compañía. Era como si un muro invisible se levantara una y otra vez entre nosotros, obligándome a desistir cada vez que mi impulso osaba desafiarlo. Y yo, cansado de chocar contra la misma pared, decidí rendirme, al menos en apariencia. No insistiría más si eso era lo que se quería.
Y sin embargo, la historia que venimos tejiendo desde hace casi cuatro años seguía su curso secreto. A cada intento fallido, a cada silencio, a cada demora, algo invisible se acumulaba en el aire, como agua que se embalsa detrás de un dique. Yo lo intuía en mis huesos: la espera, por más cruel que pareciera, no era en vano. El cauce preparaba su desborde.
Así llegamos a la víspera de un día señalado, aunque aún no lo sabía. La trama de la vida, tejida con hilos que nunca vemos, se acercaba a un punto de quiebre. Y lo presentí con la claridad de las revelaciones que no necesitan pruebas: la historia, que tantas veces parecía deshacerse, estaba a punto de comenzar de verdad.
Ese día llevaba una fecha precisa, tatuada ya en mi memoria como se tatúan los comienzos verdaderos: sábado 24 de mayo del 2025.`,
      "audio": "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg"
    },
    {
      "id": 7,
      "titulo": "Capítulo 7 — Donde la casualidad se disfraza de destino —",
      "contenido": `24 de mayo de 2025. <br> Luego de un día entero conversando con mi amigo, tejiendo planes para un fin de semana de trabajo compartido, la noche nos llevó, casi sin intención, a cenar con tus compañeras de casa. Nada parecía especial, nada anunciaba prodigios, y sin embargo, allí estabas tú: apareciste como un milagro espontáneo, con esa sonrisa enorme que te iluminaba el rostro y borraba de un solo destello toda la grisura del mundo. Llegaste como si cada encuentro previo hubiera sido apenas un ensayo, como si el destino, finalmente, hubiera decidido revelarse con la naturalidad de una casualidad. Tus palabras —me lo parece aún ahora— fueron una mano tendida en la oscuridad, una forma delicada de hacerme notar que te acordabas de mí, que verme no era un accidente sino una causalidad escrita desde mucho antes. Y yo, colgándome de ese hilo como un náufrago, hallé en tu frase “mi enemigo mortal” la grieta mínima para atreverme a hablarte.
Sin querer —o quizás sin esperarlo en verdad— me enteré de tu quiebre, de ese derrumbe silencioso que había sostenido durante años la muralla que mantenía a raya mis intenciones. La noticia me llegó como una revelación y un temblor: la ventana que nunca existió parecía, por fin, abrirse. No podía ni quería creerlo. Temía que fuera solo otra broma cruel del destino, un espejismo dispuesto para ver si me atrevía a beber. Pero la idea germinó en mí como semilla obstinada: si había de verte ajena por siempre, al menos una vez —una sola vez— quería intentarlo.
Así te escribí.Te escribí con una inocencia pura, tanteando el terreno, sin imaginar jamás que ese mensaje sería el primero de muchos. Te escribí con el nerviosismo de un niño que comete una travesura y espera que nadie se dé cuenta. Te escribí con el alma en la mano, temiendo que fuera mal recibido. Y tú me respondiste como si hubieras estado esperando ese mensaje desde hacía siglos, como si mis palabras hubieran encontrado por fin su destinataria secreta.
Primero llegaron las conversaciones banales, risas sueltas, descubrimientos pequeños de tu manera de ser. Después, los diálogos se hicieron más hondos, hasta que tu día a día empezó a quedar plasmado en esas letras como un diario compartido, como si cada frase tejiera un puente nuevo. Y entonces, sin que yo lo esperara, tras una semana donde reímos y nos entusiasmamos con la frescura de los quince años, fuiste tú quien me pidió vernos. No sin propósito, no por azar: me buscaste con la excusa de terminar tu relación, pero yo comprendí, en el mismo instante, la verdad escondida bajo tu gesto. Me buscaste para confirmar lo que ya sabías: que tu futuro no iba de la mano de otro, que querías enlazarte a esta conversación y convertir esta historia, al fin, en un cuento sin término.
Yo abracé tu ansia sin decir palabra, transformando tu desesperanza en un porvenir tibio, con nerviosismo, sí, pero también con una fe que me era nueva. No te prometí nada; solo te dejé ver lo que podía existir. Me pediste, una y otra vez, que dejáramos de hablar para no tener problemas; pero todo en ti, preciosa de mi alma, me pedía que no te obedeciera. Y tuve, por única vez en mi vida, la fortuna de leer correctamente la señal.
Ignoré tu petición con la terquedad de quien ha esperado demasiado. Porque a ti, que fuiste siempre mi espera y mi condena, no pensaba soltarte tan fácilmente después de tanto haberte soñado.`,
      "audio": "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg"
    },
    {
      "id": 8,
      "titulo": "Capítulo 8 — Donde la lluvia se hizo paraíso —",
      "contenido": `Pasó un mes sin quererlo, sin esperarlo, como un soplo de aire tibio que se escurre entre los dedos. Tan rápido, tan disfrutado, tan hermosamente vivido que, cuando quise darme cuenta, ya era un mes entero el que nos había tejido en su trama secreta. No te negaré que cada vez que me pediste no volver a hablar, mi corazón se partía como cristal y sentía que el fin ya se cernía sobre nosotros; pero la persistencia —ese animal obstinado que habita mi pecho— tuvo, creo, el privilegio de dar fruto, y de ese fruto es que ahora brota este relato.
Primero vino la noche de lluvia: la más larga y la más corta de nuestra historia. Larga porque nos encontró despiertos hasta el amanecer, sin dormir, respirándonos como quien respira un milagro; y corta porque pasó en un abrir y cerrar de ojos, como un relámpago que ilumina y desaparece, dejándonos con el eco de su luz.
La magia ocurrió —y no sin antes habernos prohibido caer en esa tentación— pero ya no pude más. Tu sabor me era ajeno y esa noche lo reconocí como propio. Tus labios, dulce tesoro del que sólo podía imaginar su tacto, esa noche los tomé como bandido sin temores y sin remordimientos. Esa noche hubo magia: el cielo se invirtió con la tierra y, por un instante, estuve en el paraíso pisando suelo. Esa noche fue la primera vez que fuiste mía y, más aún, la primera vez que fuiste libre de cualquier temor. Pero no fue para siempre.
Esa noche me enamoré de ti más de lo que ya estaba; y las conversaciones que siguieron, los besos siguientes, la complicidad con la Kim y cada detalle después, no hicieron más que confirmar lo que mi alma ya sabía. Y así empezó la historia, poco a poco, la misma que llevaba años alojada en mí como un huésped paciente, pero que recién entonces pude realmente tocar con las manos. Una historia que pudo terminar de mil formas distintas y que, si el destino lo hubiera querido, podría no haber sido, pero que, sin embargo, es. Esa noche me convertí en verdugo de mi propia prudencia y, sin quererlo, regresé a mi adolescencia, a esa fiebre primera que nunca se olvida.
Los días siguientes fueron de dudas, de incertidumbres, de preguntas flotando como hojas en un río y de pocas certezas. Hasta que una madrugada llegó la noticia que no esperaba recibir nunca: “lo hice, lo hice”, fueron tus palabras al despertarme. Al principio no comprendí; mi corazón dormido no lograba hilarlas. “Lo hice”, repetiste, y esas dos sílabas dieron un vuelco total a mi vida, aceleraron mi pulso y le otorgaron un sentido tan bello y tan inmenso que casi dolía respirarlo. Tus palabras tenían, y siguen teniendo, ese don secreto de hacerme ver que esta vida, contigo, no sólo vale la pena: merece ser vivida.`,
      "audio": "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg"
    },
    {
      "id": 9,
      "titulo": "Capítulo 9 — Donde el tiempo se arrodilla ante nosotros —",
      "contenido": `27 de junio de 2025.<br>
No negaré que el miedo al retroceso se me quedó prendido al pecho como un pájaro asustado, revoloteando durante largo tiempo; pero aun así, mi intención, mi única intención, siempre fue estar contigo. Aunque esta historia se desplomara antes de tiempo como un sueño interrumpido, yo estaría contigo, porque ya no había refugio fuera de ti.
Y así comenzó.Fui a buscarte al terminal como quien acude a un altar secreto; el viento, cómplice, parecía arrastrar hasta mis manos las hebras invisibles de tu destino. Volvimos con nervios y con esa osadía tibia de dos niños fugitivos que, sin proponérselo, disfrutan la rebeldía de desafiar al mundo. Volvimos a tener quince años en un instante, y nuestros corazones, alborotados como palomas liberadas, lo sabían. Queríamos empezar todo de golpe, como un incendio que arrasa el bosque entero; y si no lo hicimos, fue sólo para no violentar el ritmo que la vida nos había propuesto. Y qué acierto fue ese: dejar que las flores brotaran solas, sin desgarrar la tierra.
Dormimos juntos, la primera noche de muchas. Dormimos y nuestras almas despertaron. Dormimos para que nuestro amor abriera los ojos y le diera libertad a todo lo que en secreto ardía. Ya no quería soltar tu mano; cada vez que podía volvía a besarte, no por costumbre, sino por miedo a que el instante se evaporara. Disfrutamos y nos enamoramos aún más, y poco a poco nos fuimos enlazando como raíces de un mismo árbol que ni la tormenta logra separar. Yo te empecé a amar —aunque faltaran semanas para confesártelo— y ese 27 de junio dejé de buscar, porque eras tú: mi búsqueda terminada, mi hogar hallado.
Pasaron las semanas y llegaron las confirmaciones: cada gesto tuyo era un pétalo cayendo para mostrar el centro de la flor. Te fuiste librando de tus temores como quien se despoja de ropas pesadas en medio del verano. Vivimos nuestros primeros momentos juntos ya sin temor a escondernos, y esto nos empezó a gustar con una dulzura feroz. Nuestra compañía dejó de ser un simple placer pasajero y comenzó a ser necesidad: un aire, un alimento, un arraigo. Ya no somos ajenos sino uno solo, y no podemos vivir sin el respirar del otro, porque el destino nos dicta que somos dos mitades que el universo partió para volver a unir.
Comencé a amarte. Te lo confesé. Me lo confesaste. Tus palabras fueron un bálsamo y un conjuro: nos hicimos pareja en ese instante sin siquiera pronunciarlo. Hiciste que mi cumpleaños fuera esperado, que me sintiera amado como nunca antes. Me devolviste la emoción de contar los días abrazado, y convertiste cada festividad en una ceremonia secreta donde el mundo se detenía para mirarnos. Me hiciste notar, con tu sola presencia, que esperar un año nuevo juntos no es sólo un deseo sino una promesa escrita en las estrellas.
Y bajo ese cielo, bajo esta lluvia de certezas que nos envuelve, con el corazón latiendo como un tambor de fiesta, con serias intenciones de que este embrujo no se disuelva, te pregunto, desde lo más hondo y con todas las letras que me caben en la sangre:
<br>¿Quieres pololear conmigo?`,
      "audio": "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg"
    }
  ],
  citas: [
    {
      "id": 1,
      "fecha": "2025-10-15",
      "hora": "10:00",
      "descripcion": "Reunión con el dentista"
    },
    {
      "id": 2,
      "fecha": "2025-10-20",
      "hora": "15:30",
      "descripcion": "Cumpleaños de María"
    }
  ]
};

// Estado de la aplicación
let currentUser = null;
let currentSection = 'galeria';

// Elementos del DOM
const loginPage = document.getElementById('loginPage');
const dashboard = document.getElementById('dashboard');
const loginForm = document.getElementById('loginForm');
const logoutBtn = document.getElementById('logoutBtn');
const userInfo = document.getElementById('userInfo');
const sectionTabs = document.querySelectorAll('.section-tabs .nav-link');
const sections = document.querySelectorAll('.section-content');

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupEventListeners();
    showLogin();
}

function setupEventListeners() {
    // Login
    loginForm.addEventListener('submit', handleLogin);
    logoutBtn.addEventListener('click', handleLogout);
    
    // Navegación de secciones
    sectionTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.preventDefault();
            const section = e.target.closest('.nav-link').dataset.section;
            showSection(section);
        });
    });
    
    // Cuentos
    document.getElementById('addCuentoBtn').addEventListener('click', showAddCuentoModal);
    document.getElementById('addCuentoForm').addEventListener('submit', handleAddCuento);
    document.getElementById('reproducirAudio').addEventListener('click', reproducirAudio);
    
    // Citas
    document.getElementById('citaForm').addEventListener('submit', handleAddCita);
}

// Funciones de autenticación
function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    const user = appData.usuarios.find(u => u.username === username && u.password === password);
    
    if (user) {
        currentUser = user;
        showDashboard();
    } else {
        showAlert('Usuario o contraseña incorrectos', 'danger');
    }
}

function handleLogout() {
    currentUser = null;
    showLogin();
}

function showLogin() {
    loginPage.classList.remove('d-none');
    dashboard.classList.add('d-none');
    document.getElementById('loginForm').reset();
}

function showDashboard() {
    loginPage.classList.add('d-none');
    dashboard.classList.remove('d-none');
    updateUserInfo();
    showSection('galeria');
}

function updateUserInfo() {
    const accessLevel = currentUser.nivel === 'total' ? 'Acceso Total' : 'Acceso Parcial';
    userInfo.textContent = `${currentUser.username} (${accessLevel})`;
}

// Navegación entre secciones
function showSection(sectionName) {
    // Actualizar tabs
    sectionTabs.forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.section === sectionName) {
            tab.classList.add('active');
        }
    });
    
    // Mostrar sección
    sections.forEach(section => {
        section.classList.add('d-none');
    });
    
    document.getElementById(sectionName).classList.remove('d-none');
    currentSection = sectionName;
    
    // Cargar contenido de la sección
    switch(sectionName) {
        case 'galeria':
            loadGalerias();
            break;
        case 'cuentos':
            loadCuentos();
            break;
        case 'citas':
            loadCitas();
            break;
    }
}

// Funciones de Galería
function loadGalerias() {
    const container = document.getElementById('galeriasContainer');
    container.innerHTML = '';
    
    appData.galerias.forEach(galeria => {
        const col = document.createElement('div');
        col.className = 'col-md-4 mb-4';
        
        col.innerHTML = `
            <div class="card gallery-card" onclick="openGaleria(${galeria.id})">
                <img src="${galeria.fotos[0]}" class="card-img-top" alt="${galeria.titulo}">
                <div class="card-body">
                    <h5 class="card-title">${galeria.titulo}</h5>
                    <p class="card-text">${galeria.descripcion}</p>
                    <small class="text-muted">${galeria.fotos.length} fotos</small>
                </div>
            </div>
        `;
        
        container.appendChild(col);
    });
}

function openGaleria(galeriaId) {
    const galeria = appData.galerias.find(g => g.id === galeriaId);
    if (!galeria) return;
    
    document.getElementById('galeriaModalTitle').textContent = galeria.titulo;
    const container = document.getElementById('fotosContainer');
    container.innerHTML = '';
    
    galeria.fotos.forEach((foto, index) => {
        const col = document.createElement('div');
        col.className = 'col-md-3 col-6 mb-3';
        
        col.innerHTML = `
            <div class="foto-thumb" onclick="expandFoto('${foto}')">
                <img src="${foto}" class="img-fluid rounded" alt="Foto ${index + 1}" loading="lazy">
            </div>
        `;
        
        container.appendChild(col);
    });
    
    // Mostrar el modal después de agregar el contenido
    setTimeout(() => {
        const modal = new bootstrap.Modal(document.getElementById('galeriaModal'));
        modal.show();
    }, 100);
}

function expandFoto(fotoUrl) {
    document.getElementById('fotoExpandidaImg').src = fotoUrl;
    const modal = new bootstrap.Modal(document.getElementById('fotoExpandida'));
    modal.show();
}

// Funciones de Cuentos
function loadCuentos() {
    const container = document.getElementById('cuentosAccordion');
    container.innerHTML = '';
    
    appData.cuentos.forEach((cuento, index) => {
        const accordionItem = document.createElement('div');
        accordionItem.className = 'accordion-item';
        
        const canDelete = currentUser.nivel === 'total';
        
        accordionItem.innerHTML = `
            <h2 class="accordion-header" id="heading${cuento.id}">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse${cuento.id}">
                    ${cuento.titulo}
                </button>
            </h2>
            <div id="collapse${cuento.id}" class="accordion-collapse collapse" data-bs-parent="#cuentosAccordion">
                <div class="accordion-body">
                    <p>${cuento.contenido.substring(0, 150)}...</p>
                    <div class="cuento-actions">
                        <button class="btn btn-primary btn-sm" onclick="openCuento(${cuento.id})">
                            <i class="bi bi-book me-1"></i>Leer Completo
                        </button>
                        ${canDelete ? `<button class="btn btn-danger btn-sm" onclick="deleteCuento(${cuento.id})">
                            <i class="bi bi-trash me-1"></i>Eliminar
                        </button>` : ''}
                    </div>
                </div>
            </div>
        `;
        
        container.appendChild(accordionItem);
    });
}

function openCuento(cuentoId) {
    const cuento = appData.cuentos.find(c => c.id === cuentoId);
    if (!cuento) return;
    
    document.getElementById('cuentoModalTitle').textContent = cuento.titulo;
    document.getElementById('cuentoContent').innerHTML = `<p style="text-align: justify; line-height: 1.6;">${cuento.contenido}</p>`;
    
    const audioElement = document.getElementById('cuentoAudio');
    audioElement.src = cuento.audio;
    audioElement.classList.add('d-none');
    
    // Reset audio player
    audioElement.currentTime = 0;
    audioElement.pause();
    
    const modal = new bootstrap.Modal(document.getElementById('cuentoModal'));
    modal.show();
}

function reproducirAudio() {
    const audioElement = document.getElementById('cuentoAudio');
    
    if (audioElement.src) {
        audioElement.classList.remove('d-none');
        
        // Intentar reproducir el audio
        const playPromise = audioElement.play();
        
        if (playPromise !== undefined) {
            playPromise.then(() => {
                // Audio reproducido exitosamente
                console.log('Audio reproducido correctamente');
            }).catch(error => {
                console.log('Error al reproducir audio:', error);
                // Fallback: mostrar controles de audio para que el usuario pueda reproducir manualmente
                audioElement.controls = true;
                showAlert('Haz clic en el reproductor de audio para escuchar la música', 'info');
            });
        }
    } else {
        showAlert('No hay audio disponible para este cuento', 'warning');
    }
}

function showAddCuentoModal() {
    const modal = new bootstrap.Modal(document.getElementById('addCuentoModal'));
    modal.show();
}

function handleAddCuento(e) {
    e.preventDefault();
    
    const titulo = document.getElementById('cuentoTitulo').value;
    const contenido = document.getElementById('cuentoContenido').value;
    const audioUrl = document.getElementById('cuentoAudioUrl').value || 'https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg';
    
    const newId = Math.max(...appData.cuentos.map(c => c.id)) + 1;
    
    const nuevoCuento = {
        id: newId,
        titulo: titulo,
        contenido: contenido,
        audio: audioUrl
    };
    
    appData.cuentos.push(nuevoCuento);
    
    const modal = bootstrap.Modal.getInstance(document.getElementById('addCuentoModal'));
    modal.hide();
    
    document.getElementById('addCuentoForm').reset();
    
    showAlert('Cuento agregado exitosamente', 'success');
    loadCuentos();
}

function deleteCuento(cuentoId) {
    if (currentUser.nivel !== 'total') {
        showAlert('No tienes permisos para eliminar cuentos', 'danger');
        return;
    }
    
    if (confirm('¿Estás seguro de que deseas eliminar este cuento?')) {
        const index = appData.cuentos.findIndex(c => c.id === cuentoId);
        if (index > -1) {
            appData.cuentos.splice(index, 1);
            showAlert('Cuento eliminado exitosamente', 'success');
            loadCuentos();
        }
    }
}

// Funciones de Citas
function loadCitas() {
    const container = document.getElementById('citasList');
    container.innerHTML = '';
    
    // Establecer fecha mínima para el input
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('citaFecha').min = today;
    
    // Ordenar citas por fecha
    const citasOrdenadas = [...appData.citas].sort((a, b) => new Date(a.fecha) - new Date(b.fecha));
    
    if (citasOrdenadas.length === 0) {
        container.innerHTML = '<p class="text-muted">No hay citas programadas</p>';
        return;
    }
    
    citasOrdenadas.forEach(cita => {
        const citaElement = document.createElement('div');
        citaElement.className = 'cita-item';
        
        const fecha = new Date(cita.fecha);
        const fechaFormateada = fecha.toLocaleDateString('es-ES', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        const canDelete = currentUser.nivel === 'total';
        
        citaElement.innerHTML = `
            <div class="cita-date">${fechaFormateada} - ${cita.hora}</div>
            <div class="cita-description">${cita.descripcion}</div>
            ${canDelete ? `
                <div class="cita-actions">
                    <button class="btn btn-danger btn-sm" onclick="deleteCita(${cita.id})">
                        <i class="bi bi-trash me-1"></i>Eliminar
                    </button>
                </div>
            ` : ''}
        `;
        
        container.appendChild(citaElement);
    });
    
    loadCalendar();
}

function loadCalendar() {
    const container = document.getElementById('citasCalendar');
    container.innerHTML = '<h5 class="mb-3">Calendario de Citas</h5>';
    
    // Crear una vista simple del calendario
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    
    const monthNames = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    
    const calendarTitle = document.createElement('h6');
    calendarTitle.textContent = `${monthNames[currentMonth]} ${currentYear}`;
    calendarTitle.className = 'text-center mb-3 text-primary-custom';
    container.appendChild(calendarTitle);
    
    // Mostrar próximas citas
    const proximasCitas = appData.citas.filter(cita => new Date(cita.fecha) >= today);
    
    if (proximasCitas.length > 0) {
        const citasDiv = document.createElement('div');
        citasDiv.innerHTML = '<h6 class="text-primary-custom">Próximas Citas:</h6>';
        
        proximasCitas.forEach(cita => {
            const citaDiv = document.createElement('div');
            citaDiv.className = 'alert alert-info mb-2';
            citaDiv.innerHTML = `<strong>${cita.fecha}</strong> a las ${cita.hora}<br>${cita.descripcion}`;
            citasDiv.appendChild(citaDiv);
        });
        
        container.appendChild(citasDiv);
    } else {
        const noCitasDiv = document.createElement('div');
        noCitasDiv.className = 'alert alert-secondary';
        noCitasDiv.textContent = 'No hay citas próximas programadas';
        container.appendChild(noCitasDiv);
    }
}

function handleAddCita(e) {
    e.preventDefault();
    
    const fecha = document.getElementById('citaFecha').value;
    const hora = document.getElementById('citaHora').value;
    const descripcion = document.getElementById('citaDescripcion').value;
    
    // Validar que todos los campos estén completos
    if (!fecha || !hora || !descripcion.trim()) {
        showAlert('Por favor completa todos los campos', 'warning');
        return;
    }
    
    // Validar que la fecha no sea anterior a hoy
    const fechaCita = new Date(fecha);
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    
    if (fechaCita < hoy) {
        showAlert('No puedes agregar citas en fechas pasadas', 'warning');
        return;
    }
    
    const newId = Math.max(...appData.citas.map(c => c.id), 0) + 1;
    
    const nuevaCita = {
        id: newId,
        fecha: fecha,
        hora: hora,
        descripcion: descripcion.trim()
    };
    
    appData.citas.push(nuevaCita);
    
    document.getElementById('citaForm').reset();
    
    showAlert('Cita agregada exitosamente', 'success');
    loadCitas();
}

function deleteCita(citaId) {
    if (currentUser.nivel !== 'total') {
        showAlert('No tienes permisos para eliminar citas', 'danger');
        return;
    }
    
    if (confirm('¿Estás seguro de que deseas eliminar esta cita?')) {
        const index = appData.citas.findIndex(c => c.id === citaId);
        if (index > -1) {
            appData.citas.splice(index, 1);
            showAlert('Cita eliminada exitosamente', 'success');
            loadCitas();
        }
    }
}

// Función de utilidad para mostrar alertas
function showAlert(message, type) {
    // Crear elemento de alerta
    const alert = document.createElement('div');
    alert.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alert.style.top = '20px';
    alert.style.right = '20px';
    alert.style.zIndex = '9999';
    alert.style.minWidth = '300px';
    
    alert.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alert);
    
    // Auto-ocultar después de 5 segundos
    setTimeout(() => {
        if (alert.parentNode) {
            alert.remove();
        }
    }, 5000);
}