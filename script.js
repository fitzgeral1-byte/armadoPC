/* ════════════════════════════════════════════════════════════
   PC BUILDER — SIMULADOR EDUCATIVO
   script.js
   
   Estructura:
   1. DATOS: Componentes con definiciones, preguntas por nivel
   2. ESTADO DEL JUEGO: Variables globales
   3. INICIALIZACIÓN: setup del DOM
   4. LÓGICA DEL JUEGO: colocar, validar, puntuar
   5. DRAG & DROP: arrastrar componentes
   6. MODALES: pregunta, docente, ayuda
   7. UI: toasts, animaciones, pantallas
   8. MODO DOCENTE: historial y estadísticas
════════════════════════════════════════════════════════════ */

/* ══════════════════════════════════════════════════════════
   1. BASE DE DATOS DE COMPONENTES
   Cada componente tiene:
   - id, name, emoji: identificación y ícono visual
   - type: "internal" (va dentro del gabinete) o "external" (periférico)
   - definition: explicación simple para el alumno
   - funFact: dato curioso motivador
   - slotLabel: etiqueta del slot en el gabinete
   - questions: preguntas por nivel (facil, medio, avanzado)
══════════════════════════════════════════════════════════ */
const COMPONENTS = [
  // ─── COMPONENTES INTERNOS ───────────────────────────────
  {
    id: "motherboard",
    name: "Placa Madre",
    emoji: "🟩",
    type: "internal",
    slotLabel: "Placa madre",
    definition: "Es el \"esqueleto\" o tablero principal de la computadora. Conecta y comunica todos los demás componentes entre sí. Sin ella, ninguna pieza puede funcionar junto a las otras.",
    funFact: "La placa madre tiene miles de circuitos microscópicos. ¡Si la estiraras, podría medir varios metros de largo!",
    questions: {
      facil: {
        text: "¿Qué función principal tiene la Placa Madre?",
        options: [
          "Conecta y comunica todos los componentes de la PC",
          "Guarda los archivos del usuario",
          "Muestra la imagen en pantalla",
          "Da energía a los componentes"
        ],
        correct: 0,
        hint: "Pensá en el 'esqueleto' de la computadora que mantiene todo unido."
      },
      medio: {
        text: "¿Dónde se instala el procesador (CPU) en una computadora?",
        options: [
          "En la tarjeta gráfica",
          "En la placa madre, en el socket del CPU",
          "En la fuente de alimentación",
          "En el disco duro"
        ],
        correct: 1,
        hint: "La placa madre tiene un lugar especial llamado 'socket' para el procesador."
      },
      avanzado: {
        text: "¿Qué componente determina qué procesadores son compatibles con una computadora?",
        options: [
          "La memoria RAM",
          "El disco duro",
          "La placa madre (por su socket y chipset)",
          "La fuente de alimentación"
        ],
        correct: 2,
        hint: "El socket es el conector físico del procesador."
      }
    }
  },
  {
    id: "cpu",
    name: "Procesador (CPU)",
    emoji: "🔲",
    type: "internal",
    slotLabel: "CPU",
    definition: "Es el \"cerebro\" de la computadora. Realiza todos los cálculos y procesa las instrucciones de los programas. Cuanto más potente, más rápida es la computadora.",
    funFact: "Los procesadores modernos pueden realizar miles de millones de operaciones por segundo. ¡Más rápido que cualquier humano!",
    questions: {
      facil: {
        text: "¿Por qué se dice que el procesador (CPU) es el 'cerebro' de la computadora?",
        options: [
          "Porque es el componente más grande",
          "Porque realiza todos los cálculos y procesa las instrucciones",
          "Porque guarda la información cuando apagas la PC",
          "Porque muestra las imágenes en el monitor"
        ],
        correct: 1,
        hint: "Así como tu cerebro procesa todo lo que pensás, el CPU procesa todo lo que hace la PC."
      },
      medio: {
        text: "¿Qué significa CPU?",
        options: [
          "Central Power Unit (Unidad Central de Energía)",
          "Computer Personal Unit (Unidad de PC Personal)",
          "Central Processing Unit (Unidad Central de Proceso)",
          "Compact Processing Unit (Unidad de Proceso Compacta)"
        ],
        correct: 2,
        hint: "CPU viene del inglés y hace referencia a su función de 'procesar'."
      },
      avanzado: {
        text: "¿Qué mide la velocidad de un procesador?",
        options: [
          "Gigabytes (GB)",
          "Gigahertz (GHz): ciclos de reloj por segundo",
          "Watts (W)",
          "Megapíxeles (MP)"
        ],
        correct: 1,
        hint: "La velocidad del CPU se mide en la cantidad de operaciones por segundo."
      }
    }
  },
  {
    id: "ram",
    name: "Memoria RAM",
    emoji: "📊",
    type: "internal",
    slotLabel: "RAM",
    definition: "Es la memoria de trabajo de la computadora. Guarda temporalmente los programas y datos que estás usando en este momento. Al apagar la PC, se borra todo lo que tenía.",
    funFact: "RAM significa 'Random Access Memory'. La PC puede leer cualquier dato en la misma velocidad, sin importar dónde esté guardado.",
    questions: {
      facil: {
        text: "¿Qué hace la memoria RAM?",
        options: [
          "Guarda tus fotos y documentos permanentemente",
          "Guarda temporalmente los programas que estás usando ahora",
          "Conecta la PC a internet",
          "Enfría el procesador"
        ],
        correct: 1,
        hint: "RAM es como el escritorio donde ponés los trabajos que estás haciendo en este momento."
      },
      medio: {
        text: "¿Qué pasa con los datos de la RAM cuando apagás la computadora?",
        options: [
          "Se guardan en el disco duro automáticamente",
          "Se mantienen hasta que vaciás la RAM manualmente",
          "Se borran completamente, es una memoria volátil",
          "Se transfieren a la nube"
        ],
        correct: 2,
        hint: "A diferencia del disco duro, la RAM necesita electricidad para mantener los datos."
      },
      avanzado: {
        text: "Si una computadora tiene poca RAM, ¿qué problema presentará principalmente?",
        options: [
          "No podrá conectarse a internet",
          "Se lentificará al tener muchos programas abiertos a la vez",
          "No podrá mostrar imagen en el monitor",
          "El disco duro fallará"
        ],
        correct: 1,
        hint: "La RAM es el espacio de trabajo. Si es pequeño, no caben muchas cosas a la vez."
      }
    }
  },
  {
    id: "storage",
    name: "Disco Duro / SSD",
    emoji: "💾",
    type: "internal",
    slotLabel: "Almacenamiento",
    definition: "Es el almacenamiento permanente de la computadora. Guarda el sistema operativo, programas y todos tus archivos aunque la apagues. El SSD es más rápido que el disco duro tradicional.",
    funFact: "Los discos duros tradicionales tienen partes móviles que giran a 7200 vueltas por minuto. Los SSD no tienen partes mecánicas, por eso son más rápidos y resistentes.",
    questions: {
      facil: {
        text: "¿Cuál es la diferencia principal entre el disco duro y la memoria RAM?",
        options: [
          "El disco duro es más pequeño que la RAM",
          "El disco duro guarda datos permanentemente; la RAM solo mientras la PC está encendida",
          "La RAM guarda más datos que el disco duro",
          "No hay diferencia, son lo mismo"
        ],
        correct: 1,
        hint: "Pensá: ¿dónde están tus fotos y videos cuando apagas la PC?"
      },
      medio: {
        text: "¿Qué ventaja tiene un SSD sobre un disco duro (HDD) tradicional?",
        options: [
          "El SSD guarda más datos",
          "El SSD es más barato",
          "El SSD es más rápido y no tiene partes mecánicas",
          "El SSD consume más energía"
        ],
        correct: 2,
        hint: "Solid State Drive... sin partes que giren significa menos fricción."
      },
      avanzado: {
        text: "¿En qué se mide la capacidad de almacenamiento de un disco?",
        options: [
          "En Megahertz (MHz)",
          "En Watts (W)",
          "En Gigabytes (GB) o Terabytes (TB)",
          "En Megapíxeles (MP)"
        ],
        correct: 2,
        hint: "Los datos ocupan espacio que se mide en una unidad específica de información."
      }
    }
  },
  {
    id: "psu",
    name: "Fuente de Alimentación",
    emoji: "🔋",
    type: "internal",
    slotLabel: "Fuente de poder",
    definition: "Convierte la electricidad de la pared (220V de corriente alterna) en la electricidad que necesitan los componentes de la PC (12V, 5V, 3.3V de corriente continua). Sin ella, nada funciona.",
    funFact: "La eficiencia de una fuente se mide con certificaciones '80 Plus'. Una fuente eficiente desperdicia menos energía en forma de calor.",
    questions: {
      facil: {
        text: "¿Para qué sirve la fuente de alimentación en una computadora?",
        options: [
          "Para conectar la PC a internet",
          "Para dar electricidad a todos los componentes de la PC",
          "Para enfriar el procesador",
          "Para guardar los datos del usuario"
        ],
        correct: 1,
        hint: "Sin electricidad, ningún componente puede funcionar. ¿Quién provee esa electricidad?"
      },
      medio: {
        text: "¿Qué hace la fuente de alimentación con la electricidad que viene del enchufe?",
        options: [
          "La guarda para cuando haya corte de luz",
          "La convierte de corriente alterna (220V) a corriente continua (12V, 5V...)",
          "La distribuye sin cambios a todos los componentes",
          "La convierte en calor para calentar la PC"
        ],
        correct: 1,
        hint: "Los componentes electrónicos necesitan un tipo específico y voltaje específico de electricidad."
      },
      avanzado: {
        text: "¿En qué unidad se mide la potencia de una fuente de alimentación?",
        options: [
          "Gigabytes (GB)",
          "Amperes (A)",
          "Watts (W): indica cuánta energía puede entregar",
          "Hertz (Hz)"
        ],
        correct: 2,
        hint: "La potencia eléctrica se mide en una unidad específica que también se usa para lamparitas."
      }
    }
  },
  {
    id: "gpu",
    name: "Tarjeta Gráfica (GPU)",
    emoji: "🎮",
    type: "internal",
    slotLabel: "GPU",
    definition: "Procesa y genera las imágenes que ves en pantalla. Tiene su propio procesador especializado en gráficos (GPU) y su propia memoria. Es esencial para juegos y diseño.",
    funFact: "Las GPUs modernas tienen más núcleos de procesamiento que los CPUs. Por eso también se usan para entrenar inteligencias artificiales.",
    questions: {
      facil: {
        text: "¿Qué hace la Tarjeta Gráfica (GPU)?",
        options: [
          "Conecta la PC a internet",
          "Procesa y muestra las imágenes y videos en la pantalla",
          "Guarda los documentos del usuario",
          "Da energía a la placa madre"
        ],
        correct: 1,
        hint: "GPU viene de 'Graphics Processing Unit'. ¿Qué tiene que ver con lo visual?"
      },
      medio: {
        text: "¿En qué situación es más importante tener una tarjeta gráfica potente?",
        options: [
          "Para navegar por internet y leer correos",
          "Para escuchar música",
          "Para jugar videojuegos o editar videos en alta calidad",
          "Para guardar más archivos"
        ],
        correct: 2,
        hint: "Los juegos y el video requieren procesar millones de píxeles en tiempo real."
      },
      avanzado: {
        text: "¿Qué significa VRAM en una tarjeta gráfica?",
        options: [
          "Very RAM: un tipo especial de RAM muy rápida",
          "Video RAM: memoria dedicada para procesar gráficos",
          "Virtual RAM: memoria simulada del sistema",
          "Voltage RAM: medida de consumo eléctrico"
        ],
        correct: 1,
        hint: "VRAM es la memoria específica de la tarjeta gráfica."
      }
    }
  },

  // ─── COMPONENTES EXTERNOS ────────────────────────────────
  {
    id: "monitor",
    name: "Monitor",
    emoji: "🖥️",
    type: "external",
    slotLabel: "Monitor",
    definition: "Es la pantalla que muestra toda la información visual de la computadora. Recibe la señal de la tarjeta gráfica y la convierte en la imagen que ves.",
    funFact: "Las pantallas actuales pueden mostrar hasta 4K (3840x2160 píxeles). ¡Eso es más de 8 millones de puntos de luz individuales!",
    questions: {
      facil: {
        text: "¿Qué componente muestra la imagen de la computadora?",
        options: [
          "El teclado",
          "La impresora",
          "El monitor (pantalla)",
          "Los parlantes"
        ],
        correct: 2,
        hint: "Es el dispositivo de salida visual más importante de la PC."
      },
      medio: {
        text: "¿De dónde recibe la señal el monitor para mostrar la imagen?",
        options: [
          "Del disco duro",
          "De la tarjeta gráfica (GPU)",
          "De la memoria RAM",
          "Del teclado"
        ],
        correct: 1,
        hint: "El componente que procesa gráficos es quien envía la imagen al monitor."
      },
      avanzado: {
        text: "¿Qué es la tasa de refresco (Hz) de un monitor?",
        options: [
          "La resolución máxima que puede mostrar",
          "La cantidad de imágenes por segundo que puede actualizar",
          "El brillo máximo de la pantalla",
          "El tiempo de respuesta del panel"
        ],
        correct: 1,
        hint: "Hz = veces por segundo. Un monitor de 60Hz actualiza la imagen 60 veces por segundo."
      }
    }
  },
  {
    id: "keyboard",
    name: "Teclado",
    emoji: "⌨️",
    type: "external",
    slotLabel: "Teclado",
    definition: "Es el principal dispositivo de entrada de texto. Permite al usuario escribir letras, números y comandos. Se conecta a la PC por USB o de forma inalámbrica.",
    funFact: "La disposición de teclas QWERTY fue diseñada en 1873 para máquinas de escribir mecánicas. ¡Y la seguimos usando hoy!",
    questions: {
      facil: {
        text: "¿El teclado es un dispositivo de entrada o de salida?",
        options: [
          "De salida, porque muestra información al usuario",
          "De entrada, porque el usuario ingresa información a la PC",
          "Ambos a la vez",
          "Ninguno de los dos"
        ],
        correct: 1,
        hint: "Cuando escribís, ¿la información va hacia vos o hacia la computadora?"
      },
      medio: {
        text: "¿Cuál es la función principal del teclado?",
        options: [
          "Mostrar imágenes en pantalla",
          "Procesar datos del sistema",
          "Ingresar texto y comandos a la computadora",
          "Almacenar archivos"
        ],
        correct: 2,
        hint: "El teclado es tu herramienta para 'hablarle' a la computadora."
      },
      avanzado: {
        text: "¿Qué tipo de conexión es más común para teclados modernos de escritorio?",
        options: [
          "Paralelo (LPT)",
          "Serial (COM)",
          "USB o inalámbrico (Bluetooth/2.4GHz)",
          "HDMI"
        ],
        correct: 2,
        hint: "Los puertos más modernos y universales reemplazaron a los antiguos conectores PS/2."
      }
    }
  },
  {
    id: "mouse",
    name: "Mouse",
    emoji: "🖱️",
    type: "external",
    slotLabel: "Mouse",
    definition: "Es un dispositivo de señalamiento que controla el cursor en la pantalla. Detecta el movimiento de la mano y lo traduce en movimiento del puntero. Tiene botones para hacer clic y seleccionar.",
    funFact: "El primer mouse fue inventado por Douglas Engelbart en 1964 y era de madera. ¡Muy diferente a los de hoy!",
    questions: {
      facil: {
        text: "¿Para qué sirve principalmente el mouse?",
        options: [
          "Para escribir texto en la computadora",
          "Para escuchar sonidos",
          "Para mover el cursor y seleccionar cosas en pantalla",
          "Para imprimir documentos"
        ],
        correct: 2,
        hint: "Observá el cursor en pantalla mientras movés el mouse."
      },
      medio: {
        text: "¿Cómo detecta el movimiento un mouse óptico moderno?",
        options: [
          "Con una bolita mecánica que rueda",
          "Con un sensor láser o LED que detecta el movimiento de la superficie",
          "Con acelerómetros giroscópicos",
          "Con campos magnéticos"
        ],
        correct: 1,
        hint: "El mouse óptico usa luz para 'ver' cómo se mueve sobre la superficie."
      },
      avanzado: {
        text: "¿Qué mide el DPI (o CPI) de un mouse?",
        options: [
          "La velocidad de doble clic en segundos",
          "La cantidad de botones programables",
          "Los puntos por pulgada: sensibilidad del movimiento del cursor",
          "La tasa de refresco del sensor"
        ],
        correct: 2,
        hint: "Dots Per Inch: cuántos píxeles se mueve el cursor por cada pulgada de movimiento físico."
      }
    }
  },
  {
    id: "speakers",
    name: "Parlantes",
    emoji: "🔊",
    type: "external",
    slotLabel: "Parlantes",
    definition: "Son dispositivos de salida de audio. Convierten las señales eléctricas en sonido que podemos escuchar. Se conectan a la tarjeta de sonido de la PC.",
    funFact: "El sonido digital que produce la PC se convierte en señal analógica mediante un DAC (Digital to Analog Converter) antes de llegar a los parlantes.",
    questions: {
      facil: {
        text: "¿Los parlantes son un dispositivo de entrada o de salida?",
        options: [
          "De entrada, porque reciben la voz del usuario",
          "De salida, porque emiten sonido hacia el usuario",
          "De entrada y salida a la vez",
          "No son ni entrada ni salida"
        ],
        correct: 1,
        hint: "¿La información va desde la PC hacia vos, o desde vos hacia la PC?"
      },
      medio: {
        text: "¿A qué componente de la PC se conectan los parlantes para recibir la señal de audio?",
        options: [
          "Al disco duro",
          "A la memoria RAM",
          "A la tarjeta de sonido (integrada en placa madre o separada)",
          "A la tarjeta gráfica"
        ],
        correct: 2,
        hint: "Existe un componente específico que procesa el audio, así como la GPU procesa el video."
      },
      avanzado: {
        text: "¿Qué hace el DAC (Digital-to-Analog Converter) en el proceso de reproducción de audio?",
        options: [
          "Amplifica el volumen del sonido",
          "Convierte la señal digital del sistema en señal analógica para los parlantes",
          "Filtra el ruido del audio",
          "Comprime el audio para que ocupe menos espacio"
        ],
        correct: 1,
        hint: "Los parlantes son analógicos, pero la PC trabaja con datos digitales."
      }
    }
  }
];

/* ══════════════════════════════════════════════════════════
   2. MENSAJES MOTIVACIONALES
   Se muestran aleatoriamente al colocar un componente
══════════════════════════════════════════════════════════ */
const MOTIVATIONAL_MESSAGES = [
  "🎉 ¡Excelente! ¡Seguís sumando!",
  "🔥 ¡Muy bien! ¡Sos un crack!",
  "⚡ ¡Perfecto! ¡Seguí así!",
  "🌟 ¡Brillante! ¡Tu PC toma forma!",
  "💪 ¡Imparable! ¡Otro componente en su lugar!",
  "🎯 ¡Directo al objetivo! ¡Genial!",
  "🚀 ¡Despegando! ¡Lo lograste!",
  "🏆 ¡Campeón! ¡Un paso más cerca!"
];

/* ══════════════════════════════════════════════════════════
   3. CALIFICACIONES FINALES
   Según el porcentaje de respuestas correctas
══════════════════════════════════════════════════════════ */
const GRADES = [
  { min: 90, label: "⭐⭐⭐ ¡Sobresaliente! Sos un experto en hardware.", color: "#f0e000" },
  { min: 70, label: "⭐⭐ ¡Muy bueno! Conocés bien los componentes.",     color: "#3fb950" },
  { min: 50, label: "⭐ Bien. Seguí practicando para mejorar.",           color: "#ff8c42" },
  { min: 0,  label: "📚 Necesitás repasar. ¡No te rindas!",              color: "#f85149" }
];

/* ══════════════════════════════════════════════════════════
   4. ESTADO GLOBAL DEL JUEGO
   Todas las variables que cambian durante la partida
══════════════════════════════════════════════════════════ */
const gameState = {
  level: null,            // "facil" | "medio" | "avanzado"
  score: 0,               // Puntos acumulados
  totalCorrect: 0,        // Respuestas correctas totales
  totalErrors: 0,         // Errores cometidos
  placedCount: 0,         // Componentes colocados
  totalComponents: COMPONENTS.length,
  selectedComponent: null,// Componente actualmente seleccionado (clic)
  placedIds: new Set(),   // IDs de componentes ya colocados
  teacherLog: [],         // Historial de acciones (para modo docente)
  currentQuestion: null,  // Pregunta activa en el modal
  attemptedOnce: false,   // Si el alumno ya intentó responder la pregunta actual
  dragSource: null,       // Componente que se está arrastrando
};

/* Puntos según si respondió bien a la primera o no */
const POINTS = { firstTry: 30, secondTry: 15 };

/* ══════════════════════════════════════════════════════════
   5. INICIALIZACIÓN Y ARRANQUE
══════════════════════════════════════════════════════════ */

/**
 * selectLevel: Se llama cuando el alumno hace clic en una card de nivel.
 * Actualiza el estado visual y habilita el botón de inicio.
 */
function selectLevel(card) {
  // Quitar selección previa
  document.querySelectorAll('.level-card').forEach(c => c.classList.remove('selected'));
  // Marcar la nueva selección
  card.classList.add('selected');
  gameState.level = card.dataset.level;
  // Habilitar el botón de inicio
  document.getElementById('btn-start').disabled = false;
}

/**
 * startGame: Transiciona a la pantalla del juego e inicializa todo.
 */
function startGame() {
  if (!gameState.level) return;

  // Mostrar pantalla del juego
  showScreen('screen-game');

  // Actualizar badge del nivel en el header
  const levelNames = { facil: '🌱 Fácil', medio: '⚡ Medio', avanzado: '🔥 Avanzado' };
  document.getElementById('level-badge').textContent = 'Nivel: ' + levelNames[gameState.level];

  // Construir la interfaz del juego
  renderComponents();
  renderSlots();
  updateProgress();

  // Mostrar cómo jugar la primera vez
  showHowToPlay();

  // Log para el docente
  logAction(`🎮 Partida iniciada en nivel: ${levelNames[gameState.level]}`, 'info');
}

/**
 * resetGame: Reinicia todas las variables y reconstruye la UI.
 * Puede llamarse desde el header o desde modo docente.
 */
function resetGame() {
  // Resetear estado
  gameState.score = 0;
  gameState.totalCorrect = 0;
  gameState.totalErrors = 0;
  gameState.placedCount = 0;
  gameState.placedIds.clear();
  gameState.selectedComponent = null;
  gameState.currentQuestion = null;
  gameState.attemptedOnce = false;

  // Reconstruir UI del juego
  renderComponents();
  renderSlots();
  updateProgress();
  updateScore(0);

  // Limpiar panel de info
  showInfoPlaceholder();
  // Ocultar motivación
  document.getElementById('motivation-msg').style.display = 'none';

  // Cerrar modales si hay alguno abierto
  closeModal();

  // Mostrar en pantalla de juego
  showScreen('screen-game');

  logAction('🔄 Juego reiniciado', 'info');
  showToast('🔄 ¡Juego reiniciado!', 'info');
}

/**
 * goToIntro: Vuelve a la pantalla de inicio.
 */
function goToIntro() {
  showScreen('screen-intro');
}

/* ══════════════════════════════════════════════════════════
   6. RENDERIZADO DE COMPONENTES Y SLOTS
══════════════════════════════════════════════════════════ */

/**
 * renderComponents: Genera las tarjetas de componentes en el panel izquierdo.
 * Separa internos de externos.
 */
function renderComponents() {
  const internalContainer = document.getElementById('internal-components');
  const externalContainer = document.getElementById('external-components');

  internalContainer.innerHTML = '';
  externalContainer.innerHTML = '';

  COMPONENTS.forEach(comp => {
    const isPlaced = gameState.placedIds.has(comp.id);
    const isSelected = gameState.selectedComponent?.id === comp.id;

    // Crear elemento de componente
    const el = document.createElement('div');
    el.className = `comp-item ${isPlaced ? 'placed' : ''} ${isSelected ? 'selected' : ''}`;
    el.dataset.id = comp.id;
    el.draggable = !isPlaced; // Solo se puede arrastrar si no está colocado

    el.innerHTML = `
      <span class="comp-emoji">${comp.emoji}</span>
      <div class="comp-info">
        <div class="comp-name">${comp.name}</div>
        <div class="comp-type">${comp.type === 'internal' ? '⚙️ Interno' : '🖱️ Externo'}</div>
      </div>
      <span class="comp-status">${isPlaced ? '✅' : ''}</span>
    `;

    // Eventos: clic para seleccionar, drag para arrastrar
    el.addEventListener('click', () => selectComponent(comp.id));
    el.addEventListener('dragstart', (e) => handleDragStart(e, comp.id));
    el.addEventListener('dragend', handleDragEnd);

    // Agregar al contenedor correcto
    if (comp.type === 'internal') {
      internalContainer.appendChild(el);
    } else {
      externalContainer.appendChild(el);
    }
  });
}

/**
 * renderSlots: Genera los slots vacíos en el gabinete (interno y externo).
 */
function renderSlots() {
  const internalSlots = document.getElementById('internal-slots');
  const externalSlots = document.getElementById('external-slots');

  internalSlots.innerHTML = '';
  externalSlots.innerHTML = '';

  COMPONENTS.forEach(comp => {
    const isPlaced = gameState.placedIds.has(comp.id);
    const slot = createSlot(comp, isPlaced);

    if (comp.type === 'internal') {
      internalSlots.appendChild(slot);
    } else {
      externalSlots.appendChild(slot);
    }
  });

  // Configurar drop zones en los contenedores del gabinete
  setupDropZone('case-internal', 'internal');
  setupDropZone('case-external', 'external');
}

/**
 * createSlot: Crea un elemento DOM para un slot del gabinete.
 */
function createSlot(comp, isPlaced) {
  const slot = document.createElement('div');
  slot.className = `slot ${isPlaced ? 'slot-filled' : 'slot-empty'}`;
  slot.dataset.id = comp.id;
  slot.dataset.type = comp.type;

  slot.innerHTML = `
    <span class="slot-icon">${isPlaced ? comp.emoji : '❓'}</span>
    <span class="slot-name ${isPlaced ? 'filled' : ''}">${isPlaced ? comp.slotLabel : '???'}</span>
  `;

  // Si el slot está vacío, puede recibir drops
  if (!isPlaced) {
    slot.addEventListener('dragover', (e) => { e.preventDefault(); slot.classList.add('slot-drop-active'); });
    slot.addEventListener('dragleave', () => slot.classList.remove('slot-drop-active'));
    slot.addEventListener('drop', (e) => { e.preventDefault(); slot.classList.remove('slot-drop-active'); handleDropOnSlot(comp.id); });
  }

  return slot;
}

/* ══════════════════════════════════════════════════════════
   7. SELECCIÓN DE COMPONENTES (CLIC)
══════════════════════════════════════════════════════════ */

/**
 * selectComponent: Muestra la información del componente en el panel derecho.
 */
function selectComponent(compId) {
  const comp = COMPONENTS.find(c => c.id === compId);
  if (!comp || gameState.placedIds.has(compId)) return;

  // Actualizar estado
  gameState.selectedComponent = comp;

  // Actualizar estilos visuales de selección
  document.querySelectorAll('.comp-item').forEach(el => el.classList.remove('selected'));
  const el = document.querySelector(`.comp-item[data-id="${compId}"]`);
  if (el) el.classList.add('selected');

  // Mostrar info en panel derecho
  showComponentInfo(comp);
}

/**
 * showComponentInfo: Rellena el panel derecho con los datos del componente.
 */
function showComponentInfo(comp) {
  document.getElementById('info-placeholder').style.display = 'none';
  document.getElementById('info-content').style.display = 'flex';

  document.getElementById('info-comp-icon').textContent = comp.emoji;
  document.getElementById('info-comp-name').textContent = comp.name;
  document.getElementById('info-comp-type').textContent = comp.type === 'internal' ? '⚙️ Componente Interno' : '🖱️ Periférico Externo';
  document.getElementById('info-comp-def').textContent = comp.definition;
  document.getElementById('info-comp-fact').textContent = comp.funFact;

  // Habilitar botón de colocar
  const btnPlace = document.getElementById('btn-place');
  btnPlace.disabled = false;
}

/**
 * showInfoPlaceholder: Muestra el estado vacío del panel de info.
 */
function showInfoPlaceholder() {
  document.getElementById('info-placeholder').style.display = 'flex';
  document.getElementById('info-content').style.display = 'none';
  gameState.selectedComponent = null;
  document.querySelectorAll('.comp-item').forEach(el => el.classList.remove('selected'));
}

/* ══════════════════════════════════════════════════════════
   8. COLOCAR COMPONENTES (flujo principal)
══════════════════════════════════════════════════════════ */

/**
 * tryPlaceComponent: Se llama al hacer clic en "Colocar componente".
 * Abre el modal de pregunta de validación.
 */
function tryPlaceComponent() {
  if (!gameState.selectedComponent) return;
  openQuestionModal(gameState.selectedComponent);
}

/**
 * placeComponent: Coloca definitivamente el componente en el gabinete.
 * Se llama después de responder correctamente la pregunta.
 */
function placeComponent(comp) {
  // Marcar como colocado
  gameState.placedIds.add(comp.id);
  gameState.placedCount++;

  // Actualizar UI: panel de componentes + slots
  renderComponents();
  renderSlots();

  // Actualizar progreso
  updateProgress();

  // Limpiar selección
  showInfoPlaceholder();

  // Mostrar mensaje motivacional aleatorio
  const msg = MOTIVATIONAL_MESSAGES[Math.floor(Math.random() * MOTIVATIONAL_MESSAGES.length)];
  showMotivationMsg(msg);

  // Log
  logAction(`✅ Componente colocado: ${comp.name}`, 'success');

  // ¿Terminó el juego?
  if (gameState.placedCount === gameState.totalComponents) {
    setTimeout(() => showVictory(), 1200);
  }
}

/* ══════════════════════════════════════════════════════════
   9. DRAG & DROP
══════════════════════════════════════════════════════════ */

/**
 * handleDragStart: Se activa cuando el alumno empieza a arrastrar un componente.
 */
function handleDragStart(event, compId) {
  gameState.dragSource = compId;
  event.dataTransfer.setData('text/plain', compId);
  event.dataTransfer.effectAllowed = 'move';

  // Efecto visual en el elemento arrastrado
  setTimeout(() => {
    const el = document.querySelector(`.comp-item[data-id="${compId}"]`);
    if (el) el.classList.add('dragging');
  }, 0);
}

/**
 * handleDragEnd: Limpia los efectos visuales al soltar.
 */
function handleDragEnd(event) {
  document.querySelectorAll('.comp-item').forEach(el => el.classList.remove('dragging'));
  document.querySelectorAll('.case-internal, .case-external').forEach(el => el.classList.remove('drag-over'));
  gameState.dragSource = null;
}

/**
 * setupDropZone: Configura los eventos de drop en los contenedores del gabinete.
 */
function setupDropZone(containerId, type) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.addEventListener('dragover', (e) => {
    e.preventDefault();
    container.classList.add('drag-over');
  });
  container.addEventListener('dragleave', (e) => {
    // Solo remover si salimos del contenedor (no de un hijo)
    if (!container.contains(e.relatedTarget)) {
      container.classList.remove('drag-over');
    }
  });
  container.addEventListener('drop', (e) => {
    e.preventDefault();
    container.classList.remove('drag-over');
    const compId = e.dataTransfer.getData('text/plain');
    if (!compId) return;

    const comp = COMPONENTS.find(c => c.id === compId);
    if (!comp) return;

    // Validar que el componente va en el contenedor correcto
    if (comp.type !== type) {
      showToast(`❌ ${comp.name} es un componente ${comp.type === 'internal' ? 'INTERNO' : 'EXTERNO'}. Llevalo al lugar correcto.`, 'error');
      logAction(`❌ Intento de colocar ${comp.name} en lugar incorrecto`, 'error');
      return;
    }

    // Seleccionar y abrir pregunta
    selectComponent(compId);
    openQuestionModal(comp);
  });
}

/**
 * handleDropOnSlot: Se llama cuando el alumno suelta sobre un slot específico.
 */
function handleDropOnSlot(slotCompId) {
  const dragId = gameState.dragSource;
  if (!dragId) return;

  const comp = COMPONENTS.find(c => c.id === dragId);
  if (!comp || gameState.placedIds.has(dragId)) return;

  // ¿Intentó poner en el slot correcto?
  if (dragId !== slotCompId) {
    const targetComp = COMPONENTS.find(c => c.id === slotCompId);
    showToast(`❌ Ese slot es para: ${targetComp?.slotLabel || slotCompId}`, 'error');
    return;
  }

  selectComponent(dragId);
  openQuestionModal(comp);
}

/* ══════════════════════════════════════════════════════════
   10. MODAL DE PREGUNTA
══════════════════════════════════════════════════════════ */

/**
 * openQuestionModal: Muestra la pregunta de validación para un componente.
 */
function openQuestionModal(comp) {
  const questionData = comp.questions[gameState.level];
  gameState.currentQuestion = { comp, questionData };
  gameState.attemptedOnce = false;

  // Rellenar el modal
  document.getElementById('modal-comp-icon').textContent = comp.emoji;
  document.getElementById('modal-comp-name').textContent = comp.name;
  document.getElementById('modal-question-text').textContent = questionData.text;

  // Renderizar opciones barajadas
  renderQuestionOptions(questionData);

  // Limpiar feedback anterior
  const feedback = document.getElementById('modal-feedback');
  feedback.style.display = 'none';
  feedback.className = 'modal-feedback';

  // Mostrar pista solo en nivel fácil
  const hintContainer = document.getElementById('modal-hint');
  const hintText = document.getElementById('hint-text');
  if (gameState.level === 'facil') {
    hintContainer.style.display = 'block';
    hintText.textContent = questionData.hint;
    hintText.style.display = 'none'; // Ocultar hasta que haga clic
  } else {
    hintContainer.style.display = 'none';
  }

  // Mostrar modal
  document.getElementById('modal-question').style.display = 'flex';
}

/**
 * renderQuestionOptions: Crea los botones de respuesta, barajando el orden.
 * Esto evita que el alumno memorice "siempre la primera" etc.
 */
function renderQuestionOptions(questionData) {
  const container = document.getElementById('modal-options');
  container.innerHTML = '';

  // Crear array con índices para barajar
  const indices = questionData.options.map((_, i) => i);
  const shuffled = [...indices].sort(() => Math.random() - 0.5);

  const letters = ['A', 'B', 'C', 'D'];

  shuffled.forEach((originalIndex, displayIndex) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.dataset.originalIndex = originalIndex;

    btn.innerHTML = `
      <span class="option-letter">${letters[displayIndex]}</span>
      ${questionData.options[originalIndex]}
    `;

    btn.addEventListener('click', () => checkAnswer(originalIndex, questionData.correct));
    container.appendChild(btn);
  });
}

/**
 * checkAnswer: Verifica si la respuesta es correcta.
 * Otorga puntos, muestra feedback y decide si permite colocar el componente.
 */
function checkAnswer(selectedIndex, correctIndex) {
  const { comp, questionData } = gameState.currentQuestion;
  const isCorrect = selectedIndex === correctIndex;

  // Deshabilitar todos los botones para evitar doble respuesta
  document.querySelectorAll('.option-btn').forEach(btn => {
    btn.disabled = true;
    // Marcar correcta e incorrecta visualmente
    if (parseInt(btn.dataset.originalIndex) === correctIndex) {
      btn.classList.add('correct');
    } else if (parseInt(btn.dataset.originalIndex) === selectedIndex && !isCorrect) {
      btn.classList.add('wrong');
    }
  });

  const feedback = document.getElementById('modal-feedback');
  feedback.style.display = 'block';

  if (isCorrect) {
    // ── RESPUESTA CORRECTA ──
    gameState.totalCorrect++;

    // Puntaje: más puntos si fue a la primera
    const points = gameState.attemptedOnce ? POINTS.secondTry : POINTS.firstTry;
    gameState.score += points;

    feedback.className = 'modal-feedback correct';
    feedback.innerHTML = `✅ ¡Correcto! +${points} puntos<br><small>${questionData.options[correctIndex]}</small>`;

    updateScore(gameState.score);
    logAction(`✅ Pregunta correcta: ${comp.name} (+${points} pts)`, 'success');

    // Después de un momento, cerrar modal y colocar el componente
    setTimeout(() => {
      closeModal();
      placeComponent(comp);
    }, 1400);

  } else {
    // ── RESPUESTA INCORRECTA ──
    gameState.totalErrors++;
    gameState.attemptedOnce = true;

    feedback.className = 'modal-feedback wrong';
    feedback.innerHTML = `❌ Incorrecto. Mirá bien las opciones e intentá de nuevo.<br>
      <small>💡 Tip: Leé bien la definición del componente.</small>`;

    logAction(`❌ Respuesta incorrecta: ${comp.name}`, 'error');
    showToast(`❌ Incorrecto. ¡Pensalo de nuevo!`, 'error');

    // Permitir reintentar: re-habilitar opciones después de un momento
    setTimeout(() => {
      feedback.style.display = 'none';
      renderQuestionOptions(questionData); // Regenerar opciones (nuevo orden)
    }, 2000);
  }
}

/**
 * closeModal: Cierra el modal de pregunta.
 */
function closeModal() {
  document.getElementById('modal-question').style.display = 'none';
  gameState.currentQuestion = null;
}

/**
 * showHint: Muestra la pista en el modal (solo nivel fácil).
 */
function showHint() {
  document.getElementById('hint-text').style.display = 'block';
  // Pequeña penalización por pedir pista
  logAction('💡 Pista solicitada', 'warn');
}

/* ══════════════════════════════════════════════════════════
   11. ACTUALIZACIÓN DE UI
══════════════════════════════════════════════════════════ */

/**
 * updateProgress: Actualiza la barra de progreso y el texto.
 */
function updateProgress() {
  const total = gameState.totalComponents;
  const placed = gameState.placedCount;
  const pct = Math.round((placed / total) * 100);

  document.getElementById('progress-fill').style.width = pct + '%';
  document.getElementById('progress-text').textContent = `${placed}/${total}`;

  // Actualizar indicador de paso
  if (placed < total) {
    const next = COMPONENTS.find(c => !gameState.placedIds.has(c.id));
    if (next) {
      document.getElementById('step-indicator').textContent =
        `Siguiente: ${next.emoji} ${next.name}`;
    }
  } else {
    document.getElementById('step-indicator').textContent = '✅ ¡PC Completa!';
  }
}

/**
 * updateScore: Actualiza el marcador con animación.
 */
function updateScore(newScore) {
  const el = document.getElementById('score-value');
  el.textContent = newScore;
  el.classList.remove('bump');
  // Trigger reflow para reiniciar la animación
  void el.offsetWidth;
  el.classList.add('bump');
}

/**
 * showMotivationMsg: Muestra un mensaje motivacional temporalmente.
 */
function showMotivationMsg(msg) {
  const el = document.getElementById('motivation-msg');
  el.textContent = msg;
  el.style.display = 'block';
  setTimeout(() => {
    el.style.display = 'none';
  }, 2500);
}

/* ══════════════════════════════════════════════════════════
   12. PANTALLA DE VICTORIA
══════════════════════════════════════════════════════════ */

/**
 * showVictory: Muestra la pantalla final con estadísticas y calificación.
 */
function showVictory() {
  // Calcular calificación
  const total = gameState.totalCorrect + gameState.totalErrors;
  const accuracy = total > 0 ? Math.round((gameState.totalCorrect / total) * 100) : 100;

  // Determinar grade según precisión
  const grade = GRADES.find(g => accuracy >= g.min);

  // Actualizar stats en la pantalla de victoria
  document.getElementById('final-score').textContent = gameState.score;
  document.getElementById('final-correct').textContent = gameState.totalCorrect;
  document.getElementById('final-errors').textContent = gameState.totalErrors;

  const gradeEl = document.getElementById('victory-grade');
  gradeEl.textContent = `${accuracy}% de precisión — ${grade.label}`;
  gradeEl.style.color = grade.color;

  // Mostrar pantalla
  showScreen('screen-victory');

  logAction(`🏆 Juego completado. Score: ${gameState.score}, Precisión: ${accuracy}%`, 'success');
}

/* ══════════════════════════════════════════════════════════
   13. SISTEMA DE TOASTS (notificaciones flotantes)
══════════════════════════════════════════════════════════ */

/**
 * showToast: Muestra una notificación flotante temporal.
 * type: 'success' | 'error' | 'info' | 'warn'
 */
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;

  container.appendChild(toast);

  // Auto-eliminar después de 3 segundos (+ 0.3s de animación de salida)
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

/* ══════════════════════════════════════════════════════════
   14. GESTIÓN DE PANTALLAS
══════════════════════════════════════════════════════════ */

/**
 * showScreen: Muestra una pantalla y oculta las demás.
 */
function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}

/* ══════════════════════════════════════════════════════════
   15. MODALES AUXILIARES (Cómo jugar, Docente)
══════════════════════════════════════════════════════════ */

/**
 * showHowToPlay: Abre el modal de instrucciones.
 */
function showHowToPlay() {
  document.getElementById('modal-howto').style.display = 'flex';
}

/**
 * closeHowTo: Cierra el modal de instrucciones.
 */
function closeHowTo() {
  document.getElementById('modal-howto').style.display = 'none';
}

/**
 * showTeacherMode: Abre el panel del docente y actualiza los datos.
 */
function showTeacherMode() {
  updateTeacherPanel();
  document.getElementById('modal-teacher').style.display = 'flex';
}

/**
 * closeTeacherModal: Cierra el panel docente.
 */
function closeTeacherModal() {
  document.getElementById('modal-teacher').style.display = 'none';
}

/**
 * updateTeacherPanel: Sincroniza los datos del docente con el estado del juego.
 */
function updateTeacherPanel() {
  document.getElementById('t-score').textContent = gameState.score;
  document.getElementById('t-placed').textContent =
    `${gameState.placedCount}/${gameState.totalComponents}`;
  document.getElementById('t-correct').textContent = gameState.totalCorrect;
  document.getElementById('t-errors').textContent = gameState.totalErrors;

  const levelNames = { facil: 'Fácil', medio: 'Medio', avanzado: 'Avanzado', null: '—' };
  document.getElementById('t-level').textContent =
    gameState.level ? levelNames[gameState.level] : '—';

  const total = gameState.totalCorrect + gameState.totalErrors;
  const acc = total > 0 ? Math.round((gameState.totalCorrect / total) * 100) + '%' : '—';
  document.getElementById('t-accuracy').textContent = acc;

  // Actualizar log
  renderTeacherLog();
}

/**
 * renderTeacherLog: Muestra el historial de acciones del alumno.
 */
function renderTeacherLog() {
  const logEl = document.getElementById('teacher-log');
  if (gameState.teacherLog.length === 0) {
    logEl.innerHTML = '<p class="log-empty">Sin actividad todavía.</p>';
    return;
  }
  logEl.innerHTML = gameState.teacherLog
    .map(entry => `<div class="log-entry ${entry.type}">[${entry.time}] ${entry.msg}</div>`)
    .join('');
  logEl.scrollTop = logEl.scrollHeight; // Scroll al final
}

/**
 * resetFromTeacher: Reinicia el juego desde el panel docente.
 */
function resetFromTeacher() {
  closeTeacherModal();
  gameState.teacherLog = []; // Limpiar log también
  resetGame();
}

/**
 * exportProgress: Muestra el progreso en la consola del navegador.
 * El docente puede abrir DevTools (F12) para verlo.
 */
function exportProgress() {
  const report = {
    nivel: gameState.level,
    puntos: gameState.score,
    componentesColocados: gameState.placedCount,
    respuestasCorrectas: gameState.totalCorrect,
    errores: gameState.totalErrors,
    precision: gameState.totalCorrect + gameState.totalErrors > 0
      ? Math.round(gameState.totalCorrect / (gameState.totalCorrect + gameState.totalErrors) * 100) + '%'
      : '—',
    historial: gameState.teacherLog
  };

  console.log('══════ REPORTE ALUMNO - PC BUILDER ══════');
  console.table(report);
  console.log('Historial detallado:', gameState.teacherLog);

  showToast('📤 Reporte exportado a la consola del navegador (F12)', 'info');
}

/* ══════════════════════════════════════════════════════════
   16. REGISTRO DE ACCIONES (para modo docente)
══════════════════════════════════════════════════════════ */

/**
 * logAction: Registra una acción en el historial del docente.
 * type: 'info' | 'success' | 'error' | 'warn'
 */
function logAction(msg, type = 'info') {
  const now = new Date();
  const time = now.toLocaleTimeString('es-UY', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  gameState.teacherLog.push({ time, msg, type });
}

/* ══════════════════════════════════════════════════════════
   17. INICIALIZACIÓN AL CARGAR LA PÁGINA
   Se ejecuta cuando el DOM está completamente listo.
══════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  // La pantalla de inicio ya está activa por CSS (.screen.active)
  // Solo necesitamos mostrarla explícitamente
  showScreen('screen-intro');

  console.log('🖥️ PC Builder cargado correctamente.');
  console.log('Componentes disponibles:', COMPONENTS.length);
  console.log('Para acceder al modo docente: Clic en "Modo Docente" en la pantalla de inicio.');
});
