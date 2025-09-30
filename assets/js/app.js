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
      "titulo": "El Gatito Valiente",
      "contenido": "En un pequeño pueblo vivía un gatito llamado Valor que, a pesar de ser muy pequeño, tenía el corazón más grande del mundo. Un día, un incendio amenazó la panadería del pueblo. Mientras todos huían, Valor notó que la señora Elena, la panadera, no había salido. Sin dudarlo, el valiente gatito corrió hacia el fuego y maulló tan fuerte que llamó la atención de los bomberos, quienes pudieron rescatar a Elena a tiempo. Desde ese día, Valor se convirtió en el héroe del pueblo, demostrando que el tamaño no importa cuando tienes un corazón valiente.",
      "audio": "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg"
    },
    {
      "id": 4,
      "titulo": "El Bosque Mágico",
      "contenido": "Había una vez un bosque donde los árboles susurraban secretos al viento. En este lugar mágico, vivía una pequeña hada llamada Luna que cuidaba de todas las criaturas del bosque. Cada noche, Luna volaba entre las ramas iluminando el camino para los animales perdidos. Un día, un niño llamado Tomás se aventuró en el bosque y se perdió. Luna lo encontró llorando junto a un roble centenario. Con su luz dorada, lo guió de vuelta a casa, y desde entonces, Tomás visitaba el bosque cada fin de semana para jugar con Luna y aprender sobre la magia de la naturaleza.",
      "audio": "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg"
    },
    {
      "id": 5,
      "titulo": "La Estrella Fugaz",
      "contenido": "En una noche clara de verano, María estaba en su jardín mirando las estrellas cuando vio pasar una estrella fugaz muy brillante. Cerró los ojos y pidió un deseo: que su abuela, que vivía lejos, pudiera visitarla pronto. Al día siguiente, recibió una llamada inesperada. Su abuela había decidido sorprenderla y ya estaba en camino. María aprendió que a veces, los deseos se cumplen cuando menos lo esperamos, y que el amor de la familia puede superar cualquier distancia.",
      "audio": "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg"
    },
    {
      "id": 6,
      "titulo": "El Gatito Valiente",
      "contenido": "En un pequeño pueblo vivía un gatito llamado Valor que, a pesar de ser muy pequeño, tenía el corazón más grande del mundo. Un día, un incendio amenazó la panadería del pueblo. Mientras todos huían, Valor notó que la señora Elena, la panadera, no había salido. Sin dudarlo, el valiente gatito corrió hacia el fuego y maulló tan fuerte que llamó la atención de los bomberos, quienes pudieron rescatar a Elena a tiempo. Desde ese día, Valor se convirtió en el héroe del pueblo, demostrando que el tamaño no importa cuando tienes un corazón valiente.",
      "audio": "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg"
    },
    {
      "id": 7,
      "titulo": "El Bosque Mágico",
      "contenido": "Había una vez un bosque donde los árboles susurraban secretos al viento. En este lugar mágico, vivía una pequeña hada llamada Luna que cuidaba de todas las criaturas del bosque. Cada noche, Luna volaba entre las ramas iluminando el camino para los animales perdidos. Un día, un niño llamado Tomás se aventuró en el bosque y se perdió. Luna lo encontró llorando junto a un roble centenario. Con su luz dorada, lo guió de vuelta a casa, y desde entonces, Tomás visitaba el bosque cada fin de semana para jugar con Luna y aprender sobre la magia de la naturaleza.",
      "audio": "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg"
    },
    {
      "id": 8,
      "titulo": "La Estrella Fugaz",
      "contenido": "En una noche clara de verano, María estaba en su jardín mirando las estrellas cuando vio pasar una estrella fugaz muy brillante. Cerró los ojos y pidió un deseo: que su abuela, que vivía lejos, pudiera visitarla pronto. Al día siguiente, recibió una llamada inesperada. Su abuela había decidido sorprenderla y ya estaba en camino. María aprendió que a veces, los deseos se cumplen cuando menos lo esperamos, y que el amor de la familia puede superar cualquier distancia.",
      "audio": "https://commondatastorage.googleapis.com/codeskulptor-assets/Epoq-Lepidoptera.ogg"
    },
    {
      "id": 9,
      "titulo": "El Gatito Valiente",
      "contenido": "En un pequeño pueblo vivía un gatito llamado Valor que, a pesar de ser muy pequeño, tenía el corazón más grande del mundo. Un día, un incendio amenazó la panadería del pueblo. Mientras todos huían, Valor notó que la señora Elena, la panadera, no había salido. Sin dudarlo, el valiente gatito corrió hacia el fuego y maulló tan fuerte que llamó la atención de los bomberos, quienes pudieron rescatar a Elena a tiempo. Desde ese día, Valor se convirtió en el héroe del pueblo, demostrando que el tamaño no importa cuando tienes un corazón valiente.",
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