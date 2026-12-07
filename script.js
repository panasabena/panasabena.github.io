/* =========================================================
   Francisco Alfredo Sabena · Interactive CV
   Vanilla JS. No build. Sections:
   1. Config + i18n   2. Utils   3. Audio   4. Sequencer
   5. Terminal        6. Pixel art + icons  7. Scenes
   8. Router + HUD    9. Input
   ========================================================= */
(() => {
  'use strict';

  /* ---------- 1. Config + i18n ---------- */
  const PDF = {
    en: 'CV-Francisco-Alfredo-Sabena-EN.pdf',
    es: 'CV-Francisco-Alfredo-Sabena-ES.pdf',
  };

  const CH = [
    { id: 1, short: 'DOS', name: 'MS-DOS' },
    { id: 2, short: '98', name: 'Windows 98' },
    { id: 3, short: 'XP', name: 'Windows XP' },
    { id: 4, short: 'Vista', name: 'Windows Vista' },
    { id: 5, short: 'Linux', name: 'Ubuntu Linux' },
    { id: 6, short: 'Mac', name: 'macOS' },
  ];

  const T = {
    en: {
      pdf: 'Download CV (PDF)',
      pdfShort: 'CV',
      skipKey: 'press any key to skip',
      skipTap: 'tap to skip',
      mute: 'Mute sound',
      unmute: 'Turn sound on',
      langGroup: 'Language',
      chapters: 'Chapters',
      chapterLabel: (n, name) => `Chapter ${n} · ${name}`,
      comingSoon: 'coming soon',
      nextTo: (name) => `Next: ${name} →`,
      power: {
        key: 'Press any key to turn on',
        tap: 'Tap to turn on',
        sub: 'Sound is on. Mute it anytime, top right.',
        skip: 'Skip intro & download CV (PDF)',
        start: 'Turn on & watch the story',
        dlTitle: 'Download the CV',
        dlSub: 'Same content, PDF format.',
        back: '← Or watch the story',
      },
      opening: [
        'This is not a CV.',
        'This is a story.',
        "Of a kid who's been telling computers what to do since he was 5.",
      ],
      dos: {
        story: [
          "Córdoba, Argentina. 1999. I'm 5.",
          '',
          "I'm obsessed with Prehistorik, a 1991 DOS game.",
          "It's already 8 years old when I find it. I don't care.",
          '',
          'One problem: I have no idea how to launch it.',
          'Tía Gabriela, my aunt, lives far away. She has a PC.',
          'So I call her.',
          '',
          'She dictates the commands over the phone, one at a time.',
          'I type them, letter by letter.',
        ],
        phone: 'Tía Gabriela (on the phone): "c, d, space, u, s, e, r..."',
        loading: 'LOADING...',
        pressEnter: 'PRESS ENTER',
        pkAlt: 'Prehistorik title screen: a caveman with a club, a dinosaur and a bear',
        gabriela: 'Tía Gabriela: "Okay, now press enter."',
        closing: [
          'It worked.',
          'The first time a machine did exactly what I told it to.',
          'I didn\'t know the word "problem-solving" yet.',
          'I was already doing it.',
        ],
        tryCmds: 'Try: help · whoami · prehistorik · win (to continue)',
        inputLabel: 'DOS command',
        help: 'Tía Gabriela on the phone. Prehistorik. 1991 game, 1999 kid. The rest is history.',
        whoami: 'francisco, age 5, future forward deployed engineer.',
        cddot: "Bad command or file name — but you'll learn.",
        bad: 'Bad command or file name',
        startingWin: 'Starting Windows 98...',
        files: 'file(s)',
      },
      w98: {
        icons: { mycomp: 'My Computer', readme: 'readme.txt', supaplex: 'Supaplex', photo: 'childhood.bmp' },
        start: 'Start',
        programs: 'Programs',
        documents: 'Documents',
        shutdown: 'Shut Down...',
        tip: 'Double-click to open',
        tipTouch: 'Tap to open',
        notepad: 'readme.txt - Notepad',
        menu: ['File', 'Edit', 'Search', 'Help'],
        readme: [
          'School years.',
          'The game is Supaplex now.',
          '',
          'No more calling Tía Gabriela.',
          'I open things myself now.',
          '',
          'My first real desktop. Windows, folders, icons.',
          'A whole world to click on.',
          '',
          'And one day, playing Supaplex, a new thought:',
          'someone made this.',
          'Someone sat down and told the computer to do all of it.',
          '',
          'I could make this.',
          '',
          "That's the day curiosity turned into intent.",
        ],
        endTip: "When you're ready: Start → Shut Down...",
        mycompTitle: 'My Computer',
        mycompMsg: 'Nothing interesting in here yet. Try readme.txt.',
        ok: 'OK',
        supTitle: 'SUPAPLEX',
        supStatus: 'LEVEL 001 · move Murphy with the arrow keys',
        supStart: 'click or press a key to play',
        supWin: 'LEVEL COMPLETE!',
        supAlt: 'Supaplex title screen: Murphy, a smiling red ball',
        supMaze: 'Supaplex level: a red ball in a green circuit maze',
        photoTitle: 'childhood.bmp - Imaging',
        photoStatus: 'childhood.bmp · 12/07/1998',
        photoAlt: 'Photo, July 1998: a kid at a beige PC playing Supaplex, smiling at the camera',
        shuttingDown: 'Windows is shutting down...',
        safe: "It's now safe to turn off\nyour computer.",
        minimize: 'Minimize', maximize: 'Maximize', close: 'Close',
      },
      soon: {
        title: 'Under construction',
        body: 'Chapters 3 to 6 come next, once DOS and Windows 98 get your OK.',
        replay: '↺ Replay from the start',
      },
    },

    es: {
      pdf: 'Descargar CV (PDF)',
      pdfShort: 'CV',
      skipKey: 'presioná cualquier tecla para saltear',
      skipTap: 'tocá para saltear',
      mute: 'Silenciar',
      unmute: 'Activar sonido',
      langGroup: 'Idioma',
      chapters: 'Capítulos',
      chapterLabel: (n, name) => `Capítulo ${n} · ${name}`,
      comingSoon: 'próximamente',
      nextTo: (name) => `Siguiente: ${name} →`,
      power: {
        key: 'Presioná cualquier tecla para encender',
        tap: 'Tocá para encender',
        sub: 'Con sonido. Podés silenciarlo arriba a la derecha.',
        skip: 'Saltar intro y descargar CV (PDF)',
        start: 'Encender y ver la historia',
        dlTitle: 'Descargar el CV',
        dlSub: 'El mismo contenido, en PDF.',
        back: '← O mirá la historia',
      },
      opening: [
        'Esto no es un CV.',
        'Es una historia.',
        'La de un chico que les da órdenes a las computadoras desde los 5 años.',
      ],
      dos: {
        story: [
          'Córdoba, Argentina. 1999. Tengo 5 años.',
          '',
          'Estoy obsesionado con Prehistorik, un juego de DOS de 1991.',
          'Cuando lo encuentro ya tiene 8 años. No me importa.',
          '',
          'Un problema: no tengo idea de cómo abrirlo.',
          'La tía Gabriela vive lejos. Tiene una PC.',
          'Así que la llamo.',
          '',
          'Me dicta los comandos por teléfono, uno por uno.',
          'Yo los tipeo, letra por letra.',
        ],
        phone: 'Tía Gabriela (por teléfono): "c, d, espacio, u, s, e, r..."',
        loading: 'CARGANDO...',
        pressEnter: 'APRETÁ ENTER',
        pkAlt: 'Pantalla de título de Prehistorik: un cavernícola con un garrote, un dinosaurio y un oso',
        gabriela: 'Tía Gabriela: "Ahora sí, apretá enter."',
        closing: [
          'Funcionó.',
          'La primera vez que una máquina hizo exactamente lo que le dije.',
          'Todavía no sabía qué era "resolver problemas".',
          'Ya lo estaba haciendo.',
        ],
        tryCmds: 'Probá: help · whoami · prehistorik · win (para seguir)',
        inputLabel: 'Comando de DOS',
        help: 'La tía Gabriela al teléfono. Prehistorik. Juego de 1991, chico de 1999. El resto es historia.',
        whoami: 'francisco, 5 años, futuro forward deployed engineer.',
        cddot: 'Comando o nombre de archivo incorrecto. Ya vas a aprender.',
        bad: 'Comando o nombre de archivo incorrecto',
        startingWin: 'Iniciando Windows 98...',
        files: 'archivo(s)',
      },
      w98: {
        icons: { mycomp: 'Mi PC', readme: 'readme.txt', supaplex: 'Supaplex', photo: 'infancia.bmp' },
        start: 'Inicio',
        programs: 'Programas',
        documents: 'Documentos',
        shutdown: 'Apagar el sistema...',
        tip: 'Doble clic para abrir',
        tipTouch: 'Tocá para abrir',
        notepad: 'readme.txt - Bloc de notas',
        menu: ['Archivo', 'Edición', 'Buscar', 'Ayuda'],
        readme: [
          'Años de escuela.',
          'Ahora el juego es Supaplex.',
          '',
          'Ya no llamo a la tía Gabriela.',
          'Ahora abro las cosas yo solo.',
          '',
          'Mi primer escritorio de verdad. Ventanas, carpetas, íconos.',
          'Un mundo entero para hacer clic.',
          '',
          'Y un día, jugando al Supaplex, una idea nueva:',
          'alguien hizo esto.',
          'Alguien se sentó y le dijo a la computadora que haga todo esto.',
          '',
          'Esto lo podría hacer yo.',
          '',
          'Ese día la curiosidad se volvió intención.',
        ],
        endTip: 'Cuando quieras: Inicio → Apagar el sistema...',
        mycompTitle: 'Mi PC',
        mycompMsg: 'Todavía no hay nada interesante acá. Probá readme.txt.',
        ok: 'Aceptar',
        supTitle: 'SUPAPLEX',
        supStatus: 'NIVEL 001 · mové a Murphy con las flechas',
        supStart: 'click o una tecla para jugar',
        supWin: '¡NIVEL COMPLETO!',
        supAlt: 'Pantalla de título de Supaplex: Murphy, una pelota roja sonriente',
        supMaze: 'Nivel de Supaplex: una pelota roja en un laberinto de circuitos verde',
        photoTitle: 'infancia.bmp - Imagen',
        photoStatus: 'infancia.bmp · 12/07/1998',
        photoAlt: 'Foto, julio de 1998: un chico frente a una PC beige jugando al Supaplex, sonriendo a la cámara',
        shuttingDown: 'Windows se está cerrando...',
        safe: 'Ahora puede apagar\nel equipo.',
        minimize: 'Minimizar', maximize: 'Maximizar', close: 'Cerrar',
      },
      soon: {
        title: 'En construcción',
        body: 'Los capítulos 3 a 6 vienen después de que apruebes DOS y Windows 98.',
        replay: '↺ Ver desde el principio',
      },
    },
  };


  /* ---------- 1b. Copy for chapters 3-6 + CV (source of truth) ---------- */
  const T2 = {
    en: {
      xp: {
        welcome: 'welcome',
        icons: { txt: 'teenage_years.txt', bin: 'Recycle Bin' },
        start: 'start',
        user: 'francisco',
        turnOff: 'Turn Off Computer',
        notepad: 'teenage_years.txt - Notepad',
        menu: ['File', 'Edit', 'Format', 'View', 'Help'],
        text: [
          'Teenage years.',
          '',
          'Now the computer is mine. Which means I can break it.',
          '',
          "I open things I'm not supposed to open.",
          "I change settings I don't understand.",
          'Something stops working.',
          'I figure out why. I fix it.',
          '',
          'Then I break something else, on purpose this time,',
          'just to see what happens.',
          '',
          'Nobody called it engineering.',
          'It was curiosity with no undo button.',
          '',
          'But that loop never left me:',
          'break it, understand it, fix it.',
        ],
        binTitle: 'Recycle Bin',
        binMsg: 'Full. Of things I broke and then fixed.',
        ok: 'OK',
        balloonTitle: 'System Restore',
        balloon: 'Your computer was restored to an earlier state. Again.',
        tip: 'Double-click to open',
        tipTouch: 'Tap to open',
        close: 'Close', minimize: 'Minimize', maximize: 'Maximize',
      },
      vista: {
        title: 'Welcome Center',
        notResp: ' (Not Responding)',
        welcomeH: 'Welcome to Windows Vista',
        welcomeP: 'Loading memories of this era...',
        modalTitle: 'Windows Vista',
        modalMsg: 'Windows Vista is not responding',
        modalSub: 'If you close the program, you might lose information. Like this whole era.',
        closeProg: 'Close the program',
        waitProg: 'Wait for the program to respond',
        bsod: [
          'A problem has been detected and this chapter has been shut down',
          'to prevent damage to your career.',
          '',
          'MEMORY_NOT_FOUND',
          '',
          "Honestly, I don't even remember this one. Nobody does.",
          '',
          'Technical information:',
          '',
          '*** STOP: 0x00002007 (0x0000VISTA, 0x00000000, 0x00000000, 0x00000000)',
        ],
        skip: 'skip →',
      },
      linux: {
        grubTitle: 'GNU GRUB  version 2.06',
        grubItems: ['Ubuntu', 'Advanced options for Ubuntu', 'Memory test (memtest86+)'],
        grubHelp: 'Use the ↑ and ↓ keys to select which entry is highlighted.',
        grubAuto: (n) => `The highlighted entry will be executed automatically in ${n}s.`,
        activities: 'Activities',
        title: 'francisco@unc: ~',
        intro: [
          '# Córdoba. University. Industrial Engineering at UNC.',
          "# Systems, processes, bottlenecks. The engineer's mind gets installed.",
        ],
        mid: ['# Then data science, and real jobs where data turned into decisions.'],
        outro: ['# Next stop: building the thing, not just measuring it.'],
        hint: '# Try: help · ls · python3 stats.py · mysql-workbench faesa_db.mwb · exit (to continue)',
        inputLabel: 'Shell command',
        help: 'Commands: ls, whoami, cat <file>, python3 faesa_kpis.py, python3 stats.py, mysql, mysql-workbench faesa_db.mwb, echo $STACK, clear, exit',
        whoami: 'francisco · industrial engineer · data & BI',
        sudo: 'francisco is not in the sudoers file. This incident will be reported.',
        notFound: (c) => `${c}: command not found`,
        noFile: (f) => `cat: ${f}: No such file or directory`,
        tools: 'tools',
        stack: 'Python (Pandas, NumPy, Scikit-learn) · SQL / MySQL · Power BI · Power Query · MicroStrategy · Advanced Excel · ETL',
        kpiNote: ['# FAESA: the KPIs behind those dashboards. Illustrative data, real structure.'],
        sqlNote: ['# Knowing how the tables connect is half the job.'],
        dsNote: ['# And the Data Science side: probability, statistics, distributions.'],
        figHint: 'close the window to continue',
        query: 'SELECT c.name, DAYNAME(a.date) AS day, COUNT(*) AS n FROM absences a JOIN operators o USING (operator_id) JOIN production_cells c USING (cell_id) GROUP BY 1, 2 ORDER BY n DESC LIMIT 3;',
        queryOut: ['+--------+--------+----+', '| name   | day    | n  |', '+--------+--------+----+', '| Cell 3 | Monday | 14 |', '| Cell 1 | Monday | 11 |', '| Cell 3 | Friday |  9 |', '+--------+--------+----+', '3 rows in set (0.02 sec)'],
        viz: {
          kpiTitle: 'FAESA · production KPIs (illustrative data)',
          k1: 'Productivity by production cell', k1y: 'units / hour', cell: 'Cell', target: 'target',
          k2: 'Stock and estimated stock-out', day: 'day', units: 'units', observed: 'stock', forecast: 'forecast', reorder: 'reorder point', stockout: 'est. stock-out',
          k3: 'Absenteeism by weekday', absences: 'absences', days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], critical: 'critical days',
          k4: 'Input consumption', week: 'week', inputs: ['Input A', 'Input B', 'Input C'],
          statsTitle: 'Probability & statistics · seaborn (illustrative data)',
          s1: 'Production time per order', minutes: 'minutes', density: 'density', normalFit: 'normal fit',
          s2: 'Demand vs. production', demand: 'demand (units)', production: 'production (units)', ci: '95% CI',
          s3: 'Cycle time by cell', s4: 'Correlation matrix', vars: ['demand', 'production', 'stock', 'absences', 'cycle time'],
          er: {
            cells: ['production_cells', [['cell_id', 'pk'], ['name', '']]],
            operators: ['operators', [['operator_id', 'pk'], ['full_name', ''], ['cell_id', 'fk'], ['shift', '']]],
            absences: ['absences', [['absence_id', 'pk'], ['operator_id', 'fk'], ['date', ''], ['reason', '']]],
            orders: ['production_orders', [['order_id', 'pk'], ['product_id', 'fk'], ['cell_id', 'fk'], ['due_date', ''], ['qty', '']]],
            log: ['production_log', [['log_id', 'pk'], ['order_id', 'fk'], ['operator_id', 'fk'], ['started_at', ''], ['ended_at', ''], ['units', '']]],
            products: ['products', [['product_id', 'pk'], ['name', ''], ['family', '']]],
            stock: ['stock', [['stock_id', 'pk'], ['product_id', 'fk'], ['date', ''], ['qty', '']]],
          },
          erNote: 'faesa_db · simplified, illustrative schema',
          erAlt: 'Entity-relationship diagram of a production database: cells, operators, absences, orders, production log, products and stock',
        },
      },
      mac: {
        app: 'Francisco',
        menu: ['File', 'Edit', 'View', 'Window', 'Help'],
        intro: ['Today. Still telling computers what to do.', "Now there's a customer on the other end of the line."],
        h: { now: 'Now', before: 'Before this', stack: 'Tech stack', skills: 'Core skills', edu: 'Education & certifications', contact: 'Contact' },
        side: 'Side project',
        cta: 'Want the PDF version?',
        ctaBtn: 'Download CV (PDF)',
        footer: 'Made with curiosity since 1999.',
        replay: '↺ Watch it again from the start',
        dock: { terminal: 'Terminal: back to Linux', mail: 'Email', wa: 'WhatsApp', li: 'LinkedIn', gh: 'GitHub', pdf: 'Download CV (PDF)' },
        photoAlt: 'Francisco Alfredo Sabena',
      },
    },
    es: {
      xp: {
        welcome: 'bienvenido',
        icons: { txt: 'teenage_years.txt', bin: 'Papelera de reciclaje' },
        start: 'inicio',
        user: 'francisco',
        turnOff: 'Apagar equipo',
        notepad: 'teenage_years.txt - Bloc de notas',
        menu: ['Archivo', 'Edición', 'Formato', 'Ver', 'Ayuda'],
        text: [
          'Adolescencia.',
          '',
          'Ahora la computadora es mía. O sea que la puedo romper.',
          '',
          'Abro cosas que no tendría que abrir.',
          'Cambio configuraciones que no entiendo.',
          'Algo deja de andar.',
          'Averiguo por qué. Lo arreglo.',
          '',
          'Después rompo otra cosa, esta vez a propósito,',
          'solo para ver qué pasa.',
          '',
          'Nadie lo llamaba ingeniería.',
          'Era curiosidad sin botón de deshacer.',
          '',
          'Pero ese ciclo nunca se fue:',
          'romper, entender, arreglar.',
        ],
        binTitle: 'Papelera de reciclaje',
        binMsg: 'Llena. De cosas que rompí y después arreglé.',
        ok: 'Aceptar',
        balloonTitle: 'Restaurar sistema',
        balloon: 'Se restauró el equipo a un estado anterior. Otra vez.',
        tip: 'Doble clic para abrir',
        tipTouch: 'Tocá para abrir',
        close: 'Cerrar', minimize: 'Minimizar', maximize: 'Maximizar',
      },
      vista: {
        title: 'Centro de bienvenida',
        notResp: ' (No responde)',
        welcomeH: 'Bienvenido a Windows Vista',
        welcomeP: 'Cargando recuerdos de esta época...',
        modalTitle: 'Windows Vista',
        modalMsg: 'Windows Vista no responde',
        modalSub: 'Si cerrás el programa, se puede perder información. Como toda esta época.',
        closeProg: 'Cerrar el programa',
        waitProg: 'Esperar a que el programa responda',
        bsod: [
          'Se detectó un problema y este capítulo se cerró',
          'para evitar daños a tu carrera.',
          '',
          'MEMORY_NOT_FOUND',
          '',
          'La verdad, de este no me acuerdo. Nadie se acuerda.',
          '',
          'Información técnica:',
          '',
          '*** STOP: 0x00002007 (0x0000VISTA, 0x00000000, 0x00000000, 0x00000000)',
        ],
        skip: 'saltear →',
      },
      linux: {
        grubTitle: 'GNU GRUB  versión 2.06',
        grubItems: ['Ubuntu', 'Opciones avanzadas para Ubuntu', 'Prueba de memoria (memtest86+)'],
        grubHelp: 'Use las teclas ↑ y ↓ para seleccionar la entrada resaltada.',
        grubAuto: (n) => `La entrada resaltada se ejecutará automáticamente en ${n}s.`,
        activities: 'Actividades',
        title: 'francisco@unc: ~',
        intro: [
          '# Córdoba. Universidad. Ingeniería Industrial en la UNC.',
          '# Sistemas, procesos, cuellos de botella. Se instala la cabeza de ingeniero.',
        ],
        mid: ['# Después, data science y trabajos reales, donde los datos se volvían decisiones.'],
        outro: ['# Próxima parada: construir la cosa, no solo medirla.'],
        hint: '# Probá: help · ls · python3 stats.py · mysql-workbench faesa_db.mwb · exit (para seguir)',
        inputLabel: 'Comando de la terminal',
        help: 'Comandos: ls, whoami, cat <archivo>, python3 faesa_kpis.py, python3 stats.py, mysql, mysql-workbench faesa_db.mwb, echo $STACK, clear, exit',
        whoami: 'francisco · ingeniero industrial · datos y BI',
        sudo: 'francisco no está en el archivo sudoers. Se informará de este incidente.',
        notFound: (c) => `${c}: no se encontró la orden`,
        noFile: (f) => `cat: ${f}: No existe el archivo o el directorio`,
        tools: 'herramientas',
        stack: 'Python (Pandas, NumPy, Scikit-learn) · SQL / MySQL · Power BI · Power Query · MicroStrategy · Excel avanzado · ETL',
        kpiNote: ['# FAESA: los KPIs detrás de esos dashboards. Datos ilustrativos, estructura real.'],
        sqlNote: ['# Saber cómo se conectan las tablas es la mitad del trabajo.'],
        dsNote: ['# Y el lado de Data Science: probabilidad, estadística, distribuciones.'],
        figHint: 'cerrá la ventana para seguir',
        query: 'SELECT c.nombre, DAYNAME(a.fecha) AS dia, COUNT(*) AS n FROM ausencias a JOIN operarios o USING (id_operario) JOIN celdas c USING (id_celda) GROUP BY 1, 2 ORDER BY n DESC LIMIT 3;',
        queryOut: ['+---------+---------+----+', '| nombre  | dia     | n  |', '+---------+---------+----+', '| Celda 3 | lunes   | 14 |', '| Celda 1 | lunes   | 11 |', '| Celda 3 | viernes |  9 |', '+---------+---------+----+', '3 rows in set (0.02 sec)'],
        viz: {
          kpiTitle: 'FAESA · KPIs de producción (datos ilustrativos)',
          k1: 'Productividad por celda', k1y: 'unidades / hora', cell: 'Celda', target: 'objetivo',
          k2: 'Stock y fecha estimada de quiebre', day: 'día', units: 'unidades', observed: 'stock', forecast: 'proyección', reorder: 'punto de pedido', stockout: 'quiebre estimado',
          k3: 'Ausentismo por día de la semana', absences: 'ausencias', days: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'], critical: 'días críticos',
          k4: 'Consumo de insumos', week: 'semana', inputs: ['Insumo A', 'Insumo B', 'Insumo C'],
          statsTitle: 'Probabilidad y estadística · seaborn (datos ilustrativos)',
          s1: 'Tiempo de producción por orden', minutes: 'minutos', density: 'densidad', normalFit: 'ajuste normal',
          s2: 'Demanda vs. producción', demand: 'demanda (unidades)', production: 'producción (unidades)', ci: 'IC 95%',
          s3: 'Tiempo de ciclo por celda', s4: 'Matriz de correlación', vars: ['demanda', 'producción', 'stock', 'ausencias', 't. de ciclo'],
          er: {
            cells: ['celdas', [['id_celda', 'pk'], ['nombre', '']]],
            operators: ['operarios', [['id_operario', 'pk'], ['nombre', ''], ['id_celda', 'fk'], ['turno', '']]],
            absences: ['ausencias', [['id_ausencia', 'pk'], ['id_operario', 'fk'], ['fecha', ''], ['motivo', '']]],
            orders: ['ordenes_produccion', [['id_orden', 'pk'], ['id_producto', 'fk'], ['id_celda', 'fk'], ['fecha_entrega', ''], ['cantidad', '']]],
            log: ['registro_produccion', [['id_registro', 'pk'], ['id_orden', 'fk'], ['id_operario', 'fk'], ['inicio', ''], ['fin', ''], ['unidades', '']]],
            products: ['productos', [['id_producto', 'pk'], ['nombre', ''], ['familia', '']]],
            stock: ['stock', [['id_stock', 'pk'], ['id_producto', 'fk'], ['fecha', ''], ['cantidad', '']]],
          },
          erNote: 'faesa_db · esquema simplificado e ilustrativo',
          erAlt: 'Diagrama entidad-relación de una base de producción: celdas, operarios, ausencias, órdenes, registro de producción, productos y stock',
        },
      },
      mac: {
        app: 'Francisco',
        menu: ['Archivo', 'Edición', 'Visualización', 'Ventana', 'Ayuda'],
        intro: ['Hoy. Sigo dándoles órdenes a las computadoras.', 'Ahora del otro lado de la línea hay un cliente.'],
        h: { now: 'Hoy', before: 'Antes de esto', stack: 'Stack técnico', skills: 'Competencias clave', edu: 'Educación y certificaciones', contact: 'Contacto' },
        side: 'Proyecto propio',
        cta: '¿Querés la versión en PDF?',
        ctaBtn: 'Descargar CV (PDF)',
        footer: 'Hecho con curiosidad desde 1999.',
        replay: '↺ Verlo de nuevo desde el principio',
        dock: { terminal: 'Terminal: volver a Linux', mail: 'Email', wa: 'WhatsApp', li: 'LinkedIn', gh: 'GitHub', pdf: 'Descargar CV (PDF)' },
        photoAlt: 'Francisco Alfredo Sabena',
      },
    },
  };
  Object.assign(T.en, T2.en);
  Object.assign(T.es, T2.es);

  const CONTACT = {
    phone: '+54 9 351 517 3052',
    wa: 'https://wa.me/5493515173052',
    email: 'alfre_sabena@hotmail.com',
    linkedin: 'https://www.linkedin.com/in/francisco-alfredo-sabena/',
    github: 'https://github.com/panasabena',
  };

  // Verbatim from the 2026 CV (EN / ES). Jobs in chronological order.
  const CV = {
    en: {
      title: 'Industrial Engineering | AI Automation Engineer | AI Solution Architect | Forward Deployed Engineer',
      location: 'Córdoba, Argentina (remote-first)',
      tagline: ['8+ years in tech', 'Customer-facing', 'Zero to production', 'High agency'],
      summary: "Forward Deployed Engineer with a builder mindset: I embed with the customer's problem, build the solution and take it to production. I work directly with Taller's CTO, turning scattered requests into completed outcomes: tailored product sandboxes and demos, fast AI implementations, customer project launches, compliance (SOC 2 / Vanta) and vendor conversations. I bring 8+ years in data analytics and BI (MicroStrategy, Power BI, SQL, Python) plus hands-on experience shipping production conversational AI: I single-handedly built a multi-tenant cloud-native CRM with AI voice agents (sub-600 ms latency, 20+ features shipped). I move comfortably between technical detail, customer context and business priorities.",
      jobs: [
        { k: 'faesa1', role: 'Data Analysis & Production Control', org: 'FAESA - Fábrica Argentina de Elásticos', dates: '2018 - 2020', tools: 'ETL · Database · Power BI', bullets: [
          'Took part in ETL processes, extracting data from multiple sources to improve data availability.',
          'Owned production data entry, gaining in-depth knowledge of the database structure and table-linking logic.',
          'Automated workflows and built custom KPIs in Power BI, reducing daily analysis time.',
        ] },
        { k: 'faesa2', role: 'Production Planning & Control Manager', org: 'FAESA - Fábrica Argentina de Elásticos', dates: '2020 - 2021', tools: 'Dashboards · Reporting · Production scheduling', bullets: [
          'Designed dashboards for productivity, input consumption, stock levels and estimated stock-out dates, used by Production, Purchasing and Warehouse.',
          'Analyzed absenteeism by operator, frequency and critical weekdays, enabling HR to take proactive, data-driven action.',
          'Produced strategic reports for management on best-selling products, key customers, production costs and average production times.',
          'Planned and scheduled production based on demand trends, inventory levels and priorities across production cells.',
        ] },
        { k: 'mstr', role: 'BI Consultant', org: 'MicroStrategy', dates: '2021 - 2023', tools: 'MicroStrategy · Dossiers · BI architecture', bullets: [
          'Developed dossiers, analysis flows, and data and application architecture for BI solutions in corporate environments.',
          'Worked with clients in the pharmaceutical, restaurant, banking and health insurance industries, tailoring each solution to their business.',
          'Delivered executive dashboards under tight deadlines for top management and C-level stakeholders.',
        ] },
        { k: 'da', role: 'Data Analyst', org: 'Taller Technologies | Remote - California, USA', dates: 'Jul 2023 - May 2026', tools: 'Salesforce · Jira · Snowflake', bullets: [
          'Audited billing and contract tickets before they entered the automated pipeline, validating required fields, dates and attachments to ensure data integrity.',
          'Detected and resolved data exclusions that would have broken downstream automations, acting as a quality checkpoint.',
          'Trained two cross-functional teams on data quality protocols and proper ticket handling.',
          'Collaborated with distributed teams in the US, India and Brazil using Salesforce, Jira and Snowflake to prioritize issues and track them to resolution.',
        ] },
        { k: 'ra', side: true, role: 'Founder & Developer', org: 'Real Automations | Conversational AI CRM SaaS for SMBs', dates: 'Mar 2026 - Present', tools: 'PostgreSQL · Twilio · Deepgram · ElevenLabs · WhatsApp Business', bullets: [
          'Designed a cloud-native multi-tenant architecture and PostgreSQL data model.',
          'Integrated voice agents, WhatsApp Business and speech synthesis (Twilio, Deepgram, ElevenLabs) with sub-600 ms latency.',
          'Built lead-interest detection, parametrized sales prompting, a credit monitoring dashboard and a superadmin panel.',
          'Managed the backlog end to end: 20+ features shipped, latency optimization and server migration.',
        ] },
        { k: 'top', role: 'Technical Operations Partner to the CTO', org: 'Taller Technologies | Remote - California, USA', dates: 'May 2026 - Present', tools: 'Sandboxes · Demos · AI implementations · SOC 2 / Vanta',
          lead: 'Report directly to the CTO, absorbing technical, operational and customer-facing execution so the CTO can focus on product strategy, AI product go-to-market, and customer relationships.',
          bullets: [
          "Build and configure custom sandboxes of the company's AI staffing platform for prospects and customers (access, companies, contacts, datasets, workflows), including light data migrations from their ATS, cutting time from customer interest to a usable trial.",
          "Prepare tailored product demos: research the prospect's industry, processes and pain points, and design the demo flow with Sales, Customer Success and Account Management.",
          'Own short-cycle AI implementations (2-4 weeks): custom workflows, PoCs and industry-specific versions, including adapting the platform to non-IT industries.',
          'Take ownership of new projects in their first weeks after kickoff, aligning internal owners and escalating risks, blockers and scope changes with enough context for fast decisions.',
          "Drive compliance work (SOC 2, Vanta, security reviews, policy documentation) and represent the CTO's office in vendor calls with providers such as Slack and Azure.",
        ] },
      ],
      stack: [
        ['AI & LLMs', 'Claude, OpenAI API, Cursor, Prompt Engineering, AI agents'],
        ['Voice & messaging', 'Twilio, Deepgram, ElevenLabs, WhatsApp Business API'],
        ['Backend & Cloud', 'Python, FastAPI, PostgreSQL, Docker, AWS, Azure, Railway, Supabase'],
        ['Data & BI', 'SQL / MySQL, Snowflake, Power BI, MicroStrategy, Advanced Excel, Power Query, ETL'],
        ['Operations & compliance', 'Jira, Salesforce, Slack, Vanta, SOC 2'],
        ['Libraries', 'Pandas, NumPy, Scikit-learn, Matplotlib, Seaborn'],
      ],
      skills: ['Technical Operations', 'Solutions Engineering', 'Demos & PoCs', 'Sandboxes & pilots', 'Customer implementation', 'Project management', 'ATS data migration', 'SOC 2 / Vanta', 'Vendor management', 'Stakeholder management', 'Technical documentation', 'Team onboarding'],
      education: [
        ['Industrial Engineering', 'UNC - National University of Córdoba'],
        ['Applied Sciences High School Diploma', 'UNC - National University of Córdoba'],
        ['Data Science', 'Acamica / Digital House'],
        ['Analytics Architect / Application Architect', 'MicroStrategy Bootcamp (2 certifications)'],
        ['Data Architect / Data Analyst', 'MicroStrategy Bootcamp (2 certifications)'],
        ['SQL Database Administrator', 'Coderhouse'],
      ],
    },
    es: {
      title: 'Industrial Engineering | AI Automation Engineer | AI Solution Architect | Forward Deployed Engineer',
      location: 'Córdoba, Argentina (remoto)',
      tagline: ['+8 años en tecnología', 'De cara al cliente', 'De cero a producción', 'Alta autonomía'],
      summary: 'Forward Deployed Engineer con perfil builder: me meto en el problema del cliente, construyo la solución y la llevo a producción. Hoy trabajo directamente con el CTO de Taller convirtiendo pedidos dispersos en resultados concretos: sandboxes y demos de producto a medida, implementaciones rápidas de IA, arranque de proyectos con clientes, compliance (SOC 2 / Vanta) y conversaciones con proveedores. Combino más de 8 años en analítica de datos y BI (MicroStrategy, Power BI, SQL, Python) con experiencia construyendo sistemas de IA conversacional en producción: desarrollé en solitario un CRM cloud-native multi-tenant con agentes de voz (latencia <600 ms, +20 funcionalidades entregadas). Me muevo con comodidad entre el detalle técnico, el contexto del cliente y las prioridades del negocio.',
      jobs: [
        { k: 'faesa1', role: 'Análisis de Datos y Control de Producción', org: 'FAESA Fábrica Argentina de Elásticos', dates: '2018 - 2020', tools: 'ETL · Base de datos · Power BI', bullets: [
          'Participé en procesos ETL extrayendo datos de múltiples fuentes para mejorar la disponibilidad de información.',
          'Fui responsable de la carga de datos de producción, con conocimiento profundo de la estructura de la base y la lógica entre tablas.',
          'Automaticé flujos y desarrollé indicadores en Power BI, reduciendo los tiempos de análisis diario.',
        ] },
        { k: 'faesa2', role: 'Jefe de Planificación y Control de Producción', org: 'FAESA Fábrica Argentina de Elásticos', dates: '2020 - 2021', tools: 'Dashboards · Reportes · Planificación de producción', bullets: [
          'Diseñé dashboards de productividad, consumo de insumos, stock y fechas estimadas de quiebre de stock, usados por Producción, Compras y Depósito.',
          'Analicé el ausentismo por operario, frecuencia y días críticos, permitiendo a RR.HH. tomar medidas proactivas basadas en datos.',
          'Elaboré reportes estratégicos para la dirección sobre productos más vendidos, clientes clave, costos de producción y tiempos promedio.',
          'Planifiqué y programé la producción según tendencias de demanda, inventario y prioridades entre celdas productivas.',
        ] },
        { k: 'mstr', role: 'BI Consultant', org: 'MicroStrategy', dates: '2021 - 2023', tools: 'MicroStrategy · Dossiers · Arquitectura BI', bullets: [
          'Desarrollé dossiers, flujos de análisis y arquitectura de datos y de aplicaciones para soluciones de BI en entornos corporativos.',
          'Trabajé con clientes de las industrias farmacéutica, gastronómica, bancaria y de seguros de salud, adaptando cada solución a su negocio.',
          'Entregué tableros ejecutivos bajo alta presión para direcciones generales y C-level.',
        ] },
        { k: 'da', role: 'Analista de Datos', org: 'Taller Technologies | Remoto - California, USA', dates: 'Jul 2023 - May 2026', tools: 'Salesforce · Jira · Snowflake', bullets: [
          'Audité tickets de facturación y contratos antes de su ingreso al pipeline automático, validando campos obligatorios, fechas y adjuntos para asegurar la integridad de los datos.',
          'Detecté y resolví exclusiones que habrían interrumpido automatizaciones posteriores, funcionando como punto de control de calidad.',
          'Capacité a dos equipos multidisciplinarios en protocolos de calidad de datos y manejo de tickets.',
          'Colaboré con equipos en Estados Unidos, India y Brasil usando Salesforce, Jira y Snowflake para priorizar incidencias y llevarlas hasta su cierre.',
        ] },
        { k: 'ra', side: true, role: 'Fundador y desarrollador', org: 'Real Automations | SaaS CRM con IA conversacional para PyMEs', dates: 'Mar 2026 - Presente', tools: 'PostgreSQL · Twilio · Deepgram · ElevenLabs · WhatsApp Business', bullets: [
          'Diseñé la arquitectura multi-tenant cloud-native y el modelo de datos en PostgreSQL.',
          'Integré agentes de voz, WhatsApp Business y síntesis de voz (Twilio, Deepgram, ElevenLabs) con latencia <600 ms.',
          'Desarrollé detección de interés del lead, prompt de ventas paramétrico, dashboard de créditos y panel superadmin.',
          'Gestioné el backlog de punta a punta: +20 funcionalidades entregadas, optimización de latencia y migración de servidores.',
        ] },
        { k: 'top', role: 'Technical Operations Partner to the CTO', org: 'Taller Technologies | Remoto - California, USA', dates: 'May 2026 - Presente', tools: 'Sandboxes · Demos · Implementaciones de IA · SOC 2 / Vanta',
          lead: 'Reporto directamente al CTO y absorbo trabajo técnico, operativo y de cara al cliente para liberar su tiempo hacia estrategia de producto, go-to-market de los productos de IA y relación con clientes.',
          bullets: [
          'Creo y configuro sandboxes de la plataforma de IA para staffing de la empresa para prospects y clientes (accesos, empresas, contactos, datasets, workflows) e incluyo migraciones livianas de datos desde su ATS, reduciendo el tiempo entre el interés del cliente y un trial utilizable.',
          'Preparo demos de producto a medida: investigo industria, procesos y pain points del prospect y diseño el flujo junto a Sales, Customer Success y Account Management.',
          'Lidero implementaciones cortas de IA (2 a 4 semanas): workflows custom, PoCs y versiones por industria, incluida la adaptación de la plataforma a industrias no-IT.',
          'Tomo ownership de proyectos nuevos en sus primeras semanas post-kickoff, alineando responsables internos y escalando riesgos, bloqueos y cambios de alcance con contexto para decidir rápido.',
          'Coordino el trabajo de compliance (SOC 2, Vanta, security reviews, políticas) y represento a la oficina del CTO en llamadas con proveedores como Slack y Azure.',
        ] },
      ],
      stack: [
        ['IA y LLMs', 'Claude, OpenAI API, Cursor, Prompt Engineering, agentes de IA'],
        ['Voz y mensajería', 'Twilio, Deepgram, ElevenLabs, WhatsApp Business API'],
        ['Backend y Cloud', 'Python, FastAPI, PostgreSQL, Docker, AWS, Azure, Railway, Supabase'],
        ['Datos y BI', 'SQL / MySQL, Snowflake, Power BI, MicroStrategy, Excel avanzado, Power Query, ETL'],
        ['Operaciones y compliance', 'Jira, Salesforce, Slack, Vanta, SOC 2'],
        ['Librerías', 'Pandas, NumPy, Scikit-learn, Matplotlib, Seaborn'],
      ],
      skills: ['Technical Operations', 'Solutions Engineering', 'Demos y PoCs', 'Sandboxes y pilotos', 'Implementación con clientes', 'Gestión de proyectos', 'Migración de datos (ATS)', 'SOC 2 / Vanta', 'Gestión de proveedores', 'Stakeholder management', 'Documentación técnica', 'Onboarding de equipos'],
      education: [
        ['Ingeniería Industrial', 'UNC - Universidad Nacional de Córdoba'],
        ['Bachiller en Ciencias Aplicadas', 'UNC - Universidad Nacional de Córdoba'],
        ['Data Science', 'Acamica / Digital House'],
        ['Analytics Architect / Application Architect', 'MicroStrategy Bootcamp (2 certificaciones)'],
        ['Data Architect / Data Analyst', 'MicroStrategy Bootcamp (2 certificaciones)'],
        ['SQL Database Administrator', 'Coderhouse'],
      ],
    },
  };

  /* ---------- 2. Utils ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const touch = window.matchMedia('(hover: none)').matches;
  const wide = window.matchMedia('(min-width: 701px)');
  if (reduced) document.documentElement.classList.add('rm');

  const store = {
    get(k, d) { try { const v = localStorage.getItem('fas.' + k); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('fas.' + k, v); } catch (e) { /* private mode */ } },
  };

  let lang = store.get('lang', 'en');
  if (!T[lang]) lang = 'en';
  let muted = store.get('muted', '0') === '1';
  const t = () => T[lang];

  function el(tag, attrs = {}, html) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === false || v == null) continue;
      if (k === 'class') e.className = v;
      else if (k === 'text') e.textContent = v;
      else e.setAttribute(k, v === true ? '' : v);
    }
    if (html != null) e.innerHTML = html;
    return e;
  }
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- 3. Audio (WebAudio synthesis, no files) ---------- */
  let ac = null, master = null, noiseBuf = null;

  function unlockAudio() {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        ac = new AC();
        master = ac.createGain();
        master.gain.value = muted ? 0 : 0.9;
        master.connect(ac.destination);
        noiseBuf = ac.createBuffer(1, Math.floor(ac.sampleRate * 0.05), ac.sampleRate);
        const d = noiseBuf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
      } catch (e) { ac = null; return; }
    }
    if (ac.state === 'suspended') ac.resume();
  }

  function tone(freq, at, dur, o = {}) {
    const { type = 'sine', gain = 0.1, attack = 0.01, release = 0.2, detune = 0 } = o;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type; osc.frequency.value = freq; osc.detune.value = detune;
    const sustainEnd = at + Math.max(dur, attack + 0.001);
    g.gain.setValueAtTime(0.0001, at);
    g.gain.linearRampToValueAtTime(gain, at + attack);
    g.gain.setValueAtTime(gain, sustainEnd);
    g.gain.exponentialRampToValueAtTime(0.0001, sustainEnd + release);
    osc.connect(g); g.connect(master);
    osc.start(at); osc.stop(sustainEnd + release + 0.05);
  }

  const SFX = {
    click() { // mechanical key, ~15% of the mix
      const n = ac.currentTime;
      const src = ac.createBufferSource(); src.buffer = noiseBuf;
      const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1700 + Math.random() * 2300; f.Q.value = 0.9;
      const g = ac.createGain(); g.gain.setValueAtTime(0.15, n); g.gain.exponentialRampToValueAtTime(0.0001, n + 0.035);
      src.connect(f); f.connect(g); g.connect(master);
      src.start(n); src.stop(n + 0.05);
    },
    beep() { tone(988, ac.currentTime + 0.02, 0.16, { type: 'square', gain: 0.05, attack: 0.004, release: 0.02 }); },
    err() { tone(196, ac.currentTime, 0.12, { type: 'square', gain: 0.04, attack: 0.004, release: 0.03 }); },
    power() {
      const n = ac.currentTime;
      tone(55, n, 0.25, { type: 'sawtooth', gain: 0.03, attack: 0.01, release: 0.35 });
      tone(7800, n + 0.05, 0.6, { type: 'sine', gain: 0.006, attack: 0.05, release: 0.6 }); // CRT whine
    },
    jingle() {
      const n = ac.currentTime + 0.05;
      [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5].forEach((f, i) =>
        tone(f, n + i * 0.1, 0.07, { type: 'square', gain: 0.03, attack: 0.004, release: 0.03 }));
    },
    chime98() {
      const n = ac.currentTime + 0.05;
      [311.13, 466.16, 622.25, 783.99, 932.33, 1244.5].forEach((f, i) => {
        tone(f, n + i * 0.11, 0.5, { gain: 0.055, attack: 0.02, release: 2.2 });
        tone(f * 2, n + i * 0.11, 0.15, { type: 'triangle', gain: 0.012, attack: 0.01, release: 1.1 });
      });
      tone(155.56, n, 1.2, { type: 'triangle', gain: 0.05, attack: 0.3, release: 2.5 });
      tone(233.08, n + 0.2, 1.0, { gain: 0.04, attack: 0.4, release: 2.5 });
    },
    shut98() {
      const n = ac.currentTime + 0.05;
      [1244.5, 932.33, 783.99, 622.25, 466.16].forEach((f, i) =>
        tone(f, n + i * 0.16, 0.35, { gain: 0.045, attack: 0.02, release: 1.6 }));
      tone(155.56, n + 0.3, 1, { type: 'triangle', gain: 0.04, attack: 0.3, release: 2 });
    },
    ding() {
      const n = ac.currentTime;
      tone(1318.5, n, 0.05, { gain: 0.06, attack: 0.004, release: 0.5 });
      tone(1046.5, n + 0.09, 0.05, { gain: 0.06, attack: 0.004, release: 0.7 });
    },
  };

  function sfx(name) {
    if (!ac || muted || !SFX[name]) return;
    try { SFX[name](); } catch (e) { /* ignore */ }
  }

  /* ---------- 4. Sequencer (typing, beats, skip) ---------- */
  // A Seq runs one scene. part() starts a sub-sequence; skip() fast-forwards
  // only the current sub-sequence; cancel() kills the scene.
  class Seq {
    constructor(instant = false) {
      this.alive = true;
      this.instant = instant;
      this.skipped = instant;
      this.wakers = [];
    }
    part() { if (!this.instant && this.alive) this.skipped = false; }
    skip() { this.skipped = true; const w = this.wakers; this.wakers = []; w.forEach((f) => f()); }
    cancel() { this.alive = false; this.skip(); }
    wait(ms) {
      if (this.skipped || ms <= 0) return Promise.resolve();
      return new Promise((res) => {
        let id = 0;
        const done = () => { clearTimeout(id); res(); };
        id = setTimeout(() => { this.wakers = this.wakers.filter((f) => f !== done); res(); }, ms);
        this.wakers.push(done);
      });
    }
    play(name) { if (this.alive && !this.instant) sfx(name); }
    async typeInto(node, text, speed = 34, onStep) {
      const chars = Array.from(String(text).normalize('NFC')); // keeps ñ, á, ¿, ¡ as single glyphs
      if (this.skipped) { node.appendData(chars.join('')); if (onStep) onStep(); return; }
      if (reduced) { node.appendData(chars.join('')); if (onStep) onStep(); await this.wait(160); return; }
      for (let i = 0; i < chars.length; i++) {
        if (this.skipped) { node.appendData(chars.slice(i).join('')); if (onStep) onStep(); return; }
        const ch = chars[i];
        node.appendData(ch);
        if (onStep) onStep();
        if (ch.trim()) this.play('click');
        let d = speed * (0.55 + Math.random() * 0.9);
        if ('.!?…'.includes(ch)) d += speed * 5;
        else if (',;:'.includes(ch)) d += speed * 2.5;
        await this.wait(d);
      }
    }
  }

  /* ---------- 5. Terminal ---------- */
  function makeTerm(parent, cls) {
    const wrap = el('div', { class: 'term ' + (cls || ''), role: 'log', 'aria-live': 'polite' });
    const out = el('div', { class: 'term-out' });
    const cursor = el('span', { class: 'cur', 'aria-hidden': 'true' });
    wrap.append(out);
    parent.append(wrap);
    const api = {
      el: wrap, out, cursor,
      scroll() { wrap.scrollTop = wrap.scrollHeight; },
      line(text = '', lcls, prefixHTML) {
        const d = el('div', { class: 'ln' + (lcls ? ' ' + lcls : '') });
        if (prefixHTML) d.append(el('span', { class: 'pfx' }, prefixHTML));
        const node = document.createTextNode(text);
        d.append(node, cursor);
        out.append(d);
        api.scroll();
        return { d, node };
      },
      async type(seq, text, o = {}) {
        const { node, d } = api.line(o.prefix || '', o.cls, o.prefixHTML);
        await seq.typeInto(node, text, o.speed || 34, api.scroll);
        return d;
      },
      clear() { out.replaceChildren(); },
    };
    return api;
  }

  /* ---------- 6. Pixel art + icons ---------- */
  const SUPAPLEX = [
    'wwwwwwwwwwwwwwww',
    'wbbbzbbbbbibbbbw',
    'wb  bbizbb bbzbw',
    'wbm bbbbb  bibbw',
    'wbbb  zbbbbbbb w',
    'wbib bbbb zbbbbw',
    'wbbbbibb  bbbbew',
    'wwwwwwwwwwwwwwww',
  ];
  function supaplexSVG(label, grid = SUPAPLEX) {
    let g = '';
    grid.forEach((r, y) => [...r].forEach((c, x) => {
      if (c === 'w') g += `<rect x="${x}" y="${y}" width="1" height="1" fill="#8a8a8a"/><rect x="${x + 0.1}" y="${y + 0.1}" width=".8" height=".8" fill="#6a6a6a"/>`;
      else if (c === 'b') g += `<rect x="${x}" y="${y}" width="1" height="1" fill="#1d5a1d"/><rect x="${x + 0.45}" y="${y + 0.45}" width=".1" height=".1" fill="#3f9a3f"/>`;
      else if (c === 'z') g += `<rect x="${x}" y="${y}" width="1" height="1" fill="#000"/><circle cx="${x + 0.5}" cy="${y + 0.5}" r=".44" fill="#9a9a9a"/><circle cx="${x + 0.38}" cy="${y + 0.36}" r=".12" fill="#ddd"/>`;
      else if (c === 'i') g += `<rect x="${x}" y="${y}" width="1" height="1" fill="#000"/><path d="M${x + 0.5} ${y + 0.08}L${x + 0.92} ${y + 0.5}L${x + 0.5} ${y + 0.92}L${x + 0.08} ${y + 0.5}Z" fill="#e8403a"/>`;
      else if (c === 'm') g += `<rect x="${x}" y="${y}" width="1" height="1" fill="#000"/><circle cx="${x + 0.5}" cy="${y + 0.5}" r=".44" fill="#ff2a2a"/><circle cx="${x + 0.36}" cy="${y + 0.36}" r=".12" fill="#ffb3b3"/>`;
      else if (c === 'e') g += `<rect x="${x}" y="${y}" width="1" height="1" fill="#c8c8c8"/><rect x="${x + 0.2}" y="${y + 0.2}" width=".6" height=".6" fill="#3a3a3a"/>`;
      else g += `<rect x="${x}" y="${y}" width="1" height="1" fill="#000"/>`;
    }));
    return `<svg viewBox="0 0 16 8" role="img" aria-label="${esc(label)}">${g}</svg>`;
  }

  const ICON = {
    power: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 3v8"/><path d="M6.3 7.3a8 8 0 1 0 11.4 0"/></svg>',
    flag: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 3.2 7 2v5.2L1 8.4z" fill="#e5401f"/><path d="M8 1.8l7-1.3v5.3L8 7z" fill="#3cae2b"/><path d="M1 9.3l6-1.2v5.2L1 14.5z" fill="#2768d8"/><path d="M8 7.9l7-1.3v5.3L8 13.2z" fill="#f6c018"/></svg>',
    mycomp: '<svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true"><rect x="4" y="3" width="22" height="17" fill="#dcd6c4"/><rect x="4" y="3" width="22" height="1" fill="#fff"/><rect x="25" y="3" width="1" height="17" fill="#6d6a5f"/><rect x="7" y="6" width="16" height="11" fill="#0a246a"/><rect x="8" y="7" width="14" height="9" fill="#2f6fd6"/><rect x="9" y="8" width="5" height="1" fill="#9cc3ff"/><rect x="12" y="20" width="6" height="2" fill="#a9a390"/><rect x="3" y="22" width="26" height="6" fill="#dcd6c4"/><rect x="3" y="27" width="26" height="1" fill="#6d6a5f"/><rect x="5" y="24" width="8" height="1" fill="#6d6a5f"/><rect x="25" y="24" width="2" height="1" fill="#22aa22"/></svg>',
    readme: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M7.5 2.5h12l6 6v21h-18z" fill="#fff" stroke="#000"/><path d="M19.5 2.5v6h6" fill="#c0c0c0" stroke="#000"/><g fill="#000080"><rect x="10" y="12" width="12" height="1"/><rect x="10" y="15" width="10" height="1"/><rect x="10" y="18" width="12" height="1"/><rect x="10" y="21" width="8" height="1"/><rect x="10" y="24" width="11" height="1"/></g></svg>',
    supaplex: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="3" width="26" height="26" fill="#1d5a1d" stroke="#000"/><g fill="#3f9a3f"><rect x="6" y="6" width="2" height="2"/><rect x="24" y="6" width="2" height="2"/><rect x="6" y="24" width="2" height="2"/><rect x="24" y="24" width="2" height="2"/></g><circle cx="16" cy="16" r="8" fill="#ff2a2a" stroke="#600" /><circle cx="13" cy="13" r="2.4" fill="#ffb3b3"/></svg>',
    photo: '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3.5" y="6.5" width="25" height="20" fill="#fff" stroke="#000"/><rect x="5" y="8" width="22" height="17" fill="#7ec8ff"/><circle cx="22" cy="12.5" r="2.5" fill="#ffd23f"/><path d="M5 25l7-9 5 6 3-3 7 6z" fill="#2e8b57"/></svg>',
    info: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="#fff" stroke="#000"/><circle cx="16" cy="16" r="11" fill="#1c5fd4"/><rect x="14.5" y="13" width="3" height="10" fill="#fff"/><rect x="14.5" y="8" width="3" height="3" fill="#fff"/></svg>',
    shutdown: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="13" fill="#dcd6c4" stroke="#000"/><rect x="5" y="6" width="14" height="9" fill="#000"/><rect x="8" y="18" width="8" height="2" fill="#a9a390"/></svg>',
  };

  /* ---------- 7. Scenes ---------- */

  // Power-on screen: one gesture unlocks audio for the whole film.
  let powerPanel = false;
  function scenePower(root) {
    root.classList.add('crt', 'power');
    const p = t().power;
    powerPanel = false;
    const dl = (l, label) => `<a class="power-dl-btn" href="${PDF[l]}" download="${PDF[l].split('/').pop()}" lang="${l}">${label}</a>`;
    root.innerHTML = `<div class="power-inner">
      <div class="power-main">
        <button type="button" class="power-btn" aria-label="${esc(touch ? p.tap : p.key)}">${ICON.power}</button>
        <p class="power-title">${esc(touch ? p.tap : p.key)}</p>
        <p class="power-sub">${esc(p.sub)}</p>
        <div class="power-choices"><button type="button" class="power-choice power-start"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg><span>${esc(p.start)}</span></button><button type="button" class="power-choice power-skip" data-noskip><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg><span>${esc(p.skip)}</span></button></div>
      </div>
      <div class="power-dl" data-noskip hidden>
        <p class="power-title">${esc(p.dlTitle)}</p>
        <p class="power-sub">${esc(p.dlSub)}</p>
        <div class="power-dl-row">${dl('en', 'CV · English (PDF)')}${dl('es', 'CV · Español (PDF)')}</div>
        <button type="button" class="power-back">${esc(p.back)}</button>
      </div></div>`;
    const main = $('.power-main', root), panel = $('.power-dl', root);
    $('.power-skip', root).addEventListener('click', () => {
      powerPanel = true; main.hidden = true; panel.hidden = false;
      $('.power-dl-btn', panel).focus({ preventScroll: true });
    });
    $('.power-back', root).addEventListener('click', () => {
      powerPanel = false; panel.hidden = true; main.hidden = false;
      $('.power-btn', root).focus({ preventScroll: true });
    });
    if (!touch) $('.power-btn', root).focus({ preventScroll: true });
  }

  async function sceneOpening(root, seq, ctx) {
    root.classList.add('crt', 'opening');
    const term = makeTerm(root, 'open-term');
    ctx.busy(true);
    seq.part();
    await seq.wait(700);
    const lines = t().opening;
    for (let i = 0; i < lines.length; i++) {
      await term.type(seq, lines[i], { speed: 62 });
      await seq.wait(1000);
      if (i < lines.length - 1) term.line('');
    }
    if (!ctx.alive()) return;
    root.classList.add('crt-off');
    await new Promise((r) => setTimeout(r, reduced ? 0 : 480));
    ctx.go(1);
  }

  // The Prehistorik launch: typed by the DOS chapter and by the global easter egg.
  async function launchPrehistorik(term, seq) {
    const s = t().dos;
    const box = el('div', { class: 'pk', role: 'img', 'aria-label': s.pkAlt });
    box.innerHTML = `<img class="pk-img" src="assets/prehistorik.jpg" alt="" width="460" height="215" decoding="async">
      <div class="pk-status" aria-hidden="true">${esc(s.loading)}</div>`;
    term.cursor.remove();
    term.out.append(box);
    term.scroll();
    seq.play('jingle');
    await seq.wait(2700);
    $('.pk-status', box).textContent = s.pressEnter;
    box.classList.add('ready');
    term.scroll();
  }

  const GAME_DIR = 'C:\\user\\realtime\\prehistorik';

  async function sceneDOS(root, seq, ctx) {
    root.classList.add('crt', 'dos');
    const term = makeTerm(root, 'dos-term');
    const s = t().dos;
    ctx.busy(true);

    // BIOS flash
    seq.part();
    await seq.wait(250);
    seq.play('beep');
    term.line('Award Modular BIOS v4.51PG, An Energy Star Ally', 'dim');
    term.line('Copyright (C) 1984-98, Award Software, Inc.', 'dim');
    term.line('');
    term.line('PENTIUM-MMX CPU at 166MHz');
    const mem = term.line('Memory Test :      0K').node;
    for (let k = 0; k <= 32768; k += 4096) { mem.data = `Memory Test : ${String(k).padStart(6)}K`; await seq.wait(55); }
    mem.data = 'Memory Test :  32768K OK';
    await seq.wait(500);
    term.line('Detecting IDE Primary Master ... 2.1 GB');
    await seq.wait(900);
    term.clear();
    term.line('Starting MS-DOS...');
    await seq.wait(1000);
    term.line('');

    // Story
    seq.part();
    for (const l of s.story) {
      if (!l) { term.line(''); await seq.wait(350); continue; }
      await term.type(seq, l, { speed: 36 });
      await seq.wait(320);
    }
    await seq.wait(600);

    // Dictated commands
    seq.part();
    term.line('');
    await term.type(seq, s.phone, { cls: 'hi', speed: 40 });
    await seq.wait(700);
    term.line('');
    await term.type(seq, 'cd user\\realtime\\prehistorik', { prefix: 'C:\\> ', speed: 95 });
    await seq.wait(600);
    await term.type(seq, 'prehistorik.exe', { prefix: GAME_DIR + '> ', speed: 95 });
    await seq.wait(400);
    await launchPrehistorik(term, seq);
    await term.type(seq, s.gabriela, { cls: 'hi', speed: 40 });

    // Let the visitor actually press enter (or wait)
    seq.part();
    await seq.wait(4500);

    // Closing
    seq.part();
    term.line('');
    for (const l of s.closing) {
      await term.type(seq, l, { speed: 40 });
      await seq.wait(500);
    }
    await seq.wait(400);
    term.line('');
    term.line(s.tryCmds, 'dim');
    term.line('');
    ctx.busy(false);
    ctx.showNext(2);
    dosPrompt(term, ctx, s);
  }

  function dosPrompt(term, ctx, s) {
    livePrompt(term, ctx, {
      prefixText: GAME_DIR + '>', label: s.inputLabel,
      chips: ['help', 'whoami', 'cd..', 'prehistorik', 'win'],
      run: (v) => runDos(v, term, ctx, s),
    });
  }

  async function runDos(raw, term, ctx, s) {
    const low = raw.trim().toLowerCase();
    if (low === '') return true;
    if (low === 'help') term.line(s.help);
    else if (low === 'whoami') term.line(s.whoami);
    else if (low === 'cd..') { term.line(s.cddot); ctx.sfx('err'); }
    else if (low === 'prehistorik' || low === 'prehistorik.exe') {
      const q = ctx.newSeq();
      ctx.busy(true);
      await launchPrehistorik(term, q);
      term.line(s.gabriela, 'hi');
      ctx.busy(false);
    } else if (['win', 'next', 'exit'].includes(low)) {
      term.line(s.startingWin);
      await new Promise((r) => setTimeout(r, 700));
      ctx.go(2);
      return false;
    } else if (low === 'cls') { term.clear(); return true; }
    else if (low === 'ver') term.line('MS-DOS Version 6.22');
    else if (low === 'dir' || low === 'dir/w') {
      [' Directory of ' + GAME_DIR.toUpperCase(), '', '.            <DIR>', '..           <DIR>', 'PREHISTORIK  EXE', '        1 ' + s.files].forEach((l) => term.line(l));
    } else { term.line(s.bad); ctx.sfx('err'); }
    term.line('');
    return true;
  }

  async function sceneW98(root, seq, ctx) {
    root.classList.add('w98');
    const s = t().w98;
    ctx.busy(true);

    // Splash + chime
    seq.part();
    const splash = el('div', { class: 'w98-splash boot', 'aria-hidden': 'true' }, '<div class="w98-bar"></div>');
    root.append(splash);
    seq.play('chime98');
    await seq.wait(3200);
    splash.remove();

    // Desktop
    const desk = el('div', { class: 'w98-desk' });
    const icons = el('div', { class: 'w98-icons' });
    const bar = el('div', { class: 'w98-taskbar' });
    const startBtn = el('button', { type: 'button', class: 'w98-start', 'aria-haspopup': 'menu', 'aria-expanded': 'false' },
      ICON.flag + `<span>${esc(s.start)}</span>`);
    const tasks = el('div', { class: 'w98-tasks' });
    const tray = el('div', { class: 'w98-tray', 'aria-hidden': 'true' });
    const menu = el('div', { class: 'w98-startmenu', role: 'menu', hidden: true },
      `<div class="w98-band" aria-hidden="true"><b>Windows</b>98</div><div class="w98-mi-list">
        <button type="button" role="menuitem" class="w98-mi" data-act="supaplex">${ICON.supaplex}<span>${esc(s.programs)}</span></button>
        <button type="button" role="menuitem" class="w98-mi" data-act="readme">${ICON.readme}<span>${esc(s.documents)}</span></button>
        <div class="w98-sep" role="separator"></div>
        <button type="button" role="menuitem" class="w98-mi" data-act="shutdown">${ICON.shutdown}<span>${esc(s.shutdown)}</span></button>
      </div>`);
    bar.append(startBtn, tasks, tray);
    desk.append(icons);
    root.append(desk, menu, bar);

    const tick = () => { tray.textContent = new Date().toLocaleTimeString(lang === 'es' ? 'es-AR' : 'en-US', { hour: 'numeric', minute: '2-digit' }); };
    tick();
    const clock = setInterval(tick, 15000);
    ctx.onCleanup(() => clearInterval(clock));

    // Window manager
    const wins = new Map();
    let z = 20;
    let shutting = false;

    function focusWin(k) {
      wins.forEach((w, key) => {
        const on = key === k;
        w.el.classList.toggle('active', on && !w.el.hidden);
        w.task.classList.toggle('active', on && !w.el.hidden);
      });
      const w = wins.get(k);
      if (w) w.el.style.zIndex = ++z;
    }
    function hideWin(k) {
      const w = wins.get(k); if (!w) return;
      w.el.hidden = true; w.el.classList.remove('active'); w.task.classList.remove('active');
    }
    function closeWin(k) {
      const w = wins.get(k); if (!w) return;
      if (w.persistent) { hideWin(k); w.task.hidden = true; return; }
      w.el.remove(); w.task.remove(); wins.delete(k);
    }
    const dragify = (handle, w) => dragArea(handle, w, desk);
    function mkWin(k, o) {
      if (wins.has(k)) {
        const w = wins.get(k);
        w.el.hidden = false; w.task.hidden = false; focusWin(k);
        return w;
      }
      const [x, y, w0, h0] = o.pos;
      const w = el('div', {
        class: 'w98-win ' + (o.cls || ''), role: 'dialog', 'aria-label': o.title,
        style: `--x:${x};--y:${y};--w:${w0};--h:${h0}`,
      });
      const tb = el('div', { class: 'w98-title', 'data-noskip': '' },
        `<span class="w98-title-text">${o.icon || ''}<span>${esc(o.title)}</span></span>
         <span class="w98-tbtns">${o.noMinMax ? '' : `<button type="button" class="w98-tbtn" data-a="min" aria-label="${esc(s.minimize)}">_</button><button type="button" class="w98-tbtn" data-a="max" aria-label="${esc(s.maximize)}">□</button>`}<button type="button" class="w98-tbtn gap" data-a="close" aria-label="${esc(s.close)}">×</button></span>`);
      w.append(tb, o.body);
      desk.append(w);
      const task = el('button', { type: 'button', class: 'w98-task' }, (o.icon || '') + `<span>${esc(o.title)}</span>`);
      tasks.append(task);
      const rec = { el: w, task, persistent: !!o.persistent };
      wins.set(k, rec);
      w.addEventListener('pointerdown', () => focusWin(k));
      task.addEventListener('click', () => {
        if (!w.hidden && w.classList.contains('active')) hideWin(k);
        else { w.hidden = false; focusWin(k); }
      });
      tb.querySelector('[data-a=close]').addEventListener('click', () => { closeWin(k); if (o.onClose) o.onClose(); });
      const mn = tb.querySelector('[data-a=min]');
      if (mn) mn.addEventListener('click', () => hideWin(k));
      const mx = tb.querySelector('[data-a=max]');
      if (mx) mx.addEventListener('click', () => w.classList.toggle('max'));
      tb.addEventListener('dblclick', (e) => { if (!o.noMinMax && !e.target.closest('button')) w.classList.toggle('max'); });
      dragify(tb, w);
      focusWin(k);
      return rec;
    }

    // Notepad (readme)
    let npNode = null, npText = null, npCursor = null, readmeOpened = false;
    function openReadme() {
      if (!wins.has('readme')) {
        const body = el('div', { class: 'w98-body' },
          `<div class="w98-menu" aria-hidden="true">${s.menu.map((m) => `<span>${esc(m)}</span>`).join('')}</div>`);
        npText = el('div', { class: 'np-text', tabindex: '0', role: 'log', 'aria-live': 'polite', 'aria-label': s.notepad });
        npNode = document.createTextNode('');
        npCursor = el('span', { class: 'cur', 'aria-hidden': 'true' });
        npText.append(npNode, npCursor);
        body.append(npText);
        mkWin('readme', {
          title: s.notepad, icon: ICON.readme, body, persistent: true,
          pos: ['150px', '22px', 'min(620px, calc(100% - 170px))', 'min(480px, calc(100% - 44px))'],
        });
      } else mkWin('readme');
      const tip = $('.w98-tip', icons);
      if (tip) tip.remove();
      if (!readmeOpened) { readmeOpened = true; seq.skip(); } // wake the "waiting for you" beat
    }

    function openSupaplex() {
      if (wins.has('supaplex')) { mkWin('supaplex'); return; }
      const pic = el('div', { class: 'w98-pic sp-pic', 'data-noskip': '' },
        `<img src="assets/supaplex.jpg" alt="${esc(s.supAlt)}" width="560" height="315" decoding="async"><span class="sp-start">${esc(s.supStart)}</span>`);
      const status = el('div', { class: 'w98-status' }, esc(s.supStatus));
      const body = el('div', { class: 'w98-body' });
      body.append(pic, status);
      const rec = mkWin('supaplex', { title: s.supTitle, icon: ICON.supaplex, body, cls: 'fit', pos: ['calc(100% - 420px)', '40px', '380px', '250px'] });
      ctx.sfx('jingle');

      // Tiny playable level: Murphy eats base and infotrons, walls and zonks block, the exit wins.
      const grid = SUPAPLEX.map((r) => [...r]);
      let my = grid.findIndex((r) => r.includes('m'));
      let mx = grid[my].indexOf('m');
      let playing = false, won = false;
      const draw = () => { pic.innerHTML = supaplexSVG(s.supMaze, grid.map((r) => r.join(''))); };
      const start = () => { if (playing) return; playing = true; draw(); };
      const move = (dx, dy) => {
        if (!playing) { start(); return; }
        if (won) return;
        const nx = mx + dx, ny = my + dy;
        const c = grid[ny] && grid[ny][nx];
        if (!c || c === 'w' || c === 'z') { ctx.sfx('err'); return; }
        grid[my][mx] = ' ';
        mx = nx; my = ny;
        if (c === 'e') { won = true; ctx.sfx('jingle'); status.textContent = s.supWin; }
        else ctx.sfx(c === 'i' ? 'ding' : 'click');
        grid[my][mx] = 'm';
        draw();
      };
      const KEYS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
      const onKey = (e) => {
        if (!rec.el.isConnected) { document.removeEventListener('keydown', onKey, true); return; }
        if (rec.el.hidden || !rec.el.classList.contains('active')) return;
        const d = KEYS[e.key];
        if (d) { e.preventDefault(); e.stopPropagation(); move(d[0], d[1]); }
        else if (!playing && e.key.length === 1) { e.preventDefault(); e.stopPropagation(); start(); }
      };
      document.addEventListener('keydown', onKey, true);
      ctx.onCleanup(() => document.removeEventListener('keydown', onKey, true));
      // Touch / mouse: tap where you want Murphy to go, one step at a time.
      pic.addEventListener('click', (e) => {
        if (!playing) { start(); return; }
        const svg = $('svg', pic);
        const r = svg.getBoundingClientRect();
        const tx = ((e.clientX - r.left) / r.width) * 16 - (mx + 0.5);
        const ty = ((e.clientY - r.top) / r.height) * 8 - (my + 0.5);
        if (Math.abs(tx) < 0.5 && Math.abs(ty) < 0.5) return;
        if (Math.abs(tx) > Math.abs(ty)) move(Math.sign(tx), 0); else move(0, Math.sign(ty));
      });
    }

    function openPhoto() {
      const body = el('div', { class: 'w98-body' },
        `<div class="w98-pic photo-pic"><img src="assets/childhood.jpg" alt="${esc(s.photoAlt)}" width="560" height="420" decoding="async"></div><div class="w98-status">${esc(s.photoStatus)}</div>`);
      mkWin('photo', { title: s.photoTitle, icon: ICON.photo, body, cls: 'fit', pos: ['calc(100% - 380px)', 'calc(100% - 330px)', '340px', '290px'] });
    }

    function openMyComputer() {
      const body = el('div', { class: 'w98-body' },
        `<div class="w98-msg-body">${ICON.info}<div>${esc(s.mycompMsg)}</div></div><div class="w98-msg-actions"><button type="button" class="w98-btn">${esc(s.ok)}</button></div>`);
      const rec = mkWin('mycomp', { title: s.mycompTitle, body, cls: 'w98-msgbox fit', noMinMax: true, pos: ['calc(50% - 170px)', '30%', '340px', 'auto'] });
      $('.w98-btn', rec.el).addEventListener('click', () => closeWin('mycomp'));
      $('.w98-btn', rec.el).focus({ preventScroll: true });
      ctx.sfx('ding');
    }

    const OPEN = { readme: openReadme, supaplex: openSupaplex, photo: openPhoto, mycomp: openMyComputer };

    ['mycomp', 'readme', 'supaplex', 'photo'].forEach((k) => {
      const b = el('button', { type: 'button', class: 'w98-icon', 'data-k': k }, ICON[k] + `<span>${esc(s.icons[k])}</span>`);
      b.addEventListener('click', (e) => {
        icons.querySelectorAll('.w98-icon').forEach((i) => i.classList.toggle('sel', i === b));
        if (e.detail === 0 || touch) OPEN[k]();
      });
      b.addEventListener('dblclick', () => OPEN[k]());
      icons.append(b);
    });

    // Start menu
    const closeMenu = () => { menu.hidden = true; startBtn.setAttribute('aria-expanded', 'false'); };
    startBtn.addEventListener('click', () => {
      const open = menu.hidden;
      menu.hidden = !open;
      startBtn.setAttribute('aria-expanded', String(open));
      if (open) $('.w98-mi', menu).focus({ preventScroll: true });
    });
    menu.addEventListener('click', (e) => {
      const b = e.target.closest('[data-act]'); if (!b) return;
      closeMenu();
      const a = b.dataset.act;
      if (a === 'shutdown') shutdown(); else OPEN[a]();
    });
    desk.addEventListener('pointerdown', (e) => {
      if (!e.target.closest('.w98-icon')) icons.querySelectorAll('.w98-icon').forEach((i) => i.classList.remove('sel'));
      closeMenu();
    });
    ctx.onEsc(closeMenu);

    async function shutdown() {
      if (shutting) return;
      shutting = true;
      ctx.hideNext();
      const q = ctx.newSeq();
      ctx.busy(true);
      q.play('shut98');
      const sc = el('div', { class: 'w98-splash boot' }, `<p class="w98-shutmsg">${esc(s.shuttingDown)}</p>`);
      root.append(sc);
      await q.wait(1800);
      root.append(el('div', { class: 'w98-safe', text: s.safe }));
      await q.wait(2200);
      ctx.go(3);
    }

    // Story beat: invite the double-click, then open it ourselves if nobody does.
    seq.part();
    await seq.wait(900);
    if (!readmeOpened) {
      const rb = $('[data-k=readme]', icons);
      rb.append(el('span', { class: 'w98-tip', 'aria-hidden': 'true', text: touch ? s.tipTouch : s.tip }));
      await seq.wait(4200);
    }
    openReadme();

    seq.part();
    await seq.wait(350);
    const scrollNp = () => { npText.scrollTop = npText.scrollHeight; };
    for (const l of s.readme) {
      await seq.typeInto(npNode, l + '\n', 30, scrollNp);
      await seq.wait(l ? 260 : 120);
    }
    if (shutting) return;
    ctx.busy(false);
    ctx.showNext(3);
    const tip = el('span', { class: 'w98-tip up', 'aria-hidden': 'true', text: s.endTip });
    startBtn.style.position = 'relative';
    startBtn.append(tip);
    const tipT = setTimeout(() => tip.remove(), 7000);
    ctx.onCleanup(() => clearTimeout(tipT));
  }

  function sceneSoon(root, seq, ctx, id) {
    root.classList.add('soon');
    const c = CH.find((x) => x.id === id) || CH[2];
    const s = t().soon;
    root.innerHTML = `<div class="soon-card"><p class="soon-k">${esc(t().chapterLabel(c.id, c.name))}</p>
      <h2>${esc(s.title)}</h2><p>${esc(s.body)}</p><button type="button">${esc(s.replay)}</button></div>`;
    $('button', root).addEventListener('click', () => ctx.go('opening'));
  }


  /* ---------- 7b. Shared helpers for chapters 3-6 ---------- */
  Object.assign(SFX, {
    chimeXP() {
      const n = ac.currentTime + 0.05;
      tone(155.56, n, 1.4, { type: 'triangle', gain: 0.04, attack: 0.5, release: 2 });
      tone(311.13, n, 1.4, { type: 'triangle', gain: 0.03, attack: 0.5, release: 2 });
      tone(466.16, n + 0.05, 1.3, { gain: 0.03, attack: 0.5, release: 2 });
      [1244.5, 932.33, 622.25, 932.33].forEach((f, i) =>
        tone(f, n + 0.25 + i * 0.3, 0.1, { gain: 0.04, attack: 0.01, release: 1.4 }));
    },
    chimeUbuntu() {
      const n = ac.currentTime + 0.05;
      [0, 0.22, 0.44].forEach((d) => tone(98, n + d, 0.05, { gain: 0.1, attack: 0.003, release: 0.25 }));
      [523.25, 659.25, 783.99, 659.25, 1046.5].forEach((f, i) =>
        tone(f, n + 0.7 + i * 0.15, 0.05, { gain: 0.05, attack: 0.003, release: 0.6 }));
    },
    chimeMac() {
      const n = ac.currentTime + 0.05;
      [92.5, 185, 233.08, 277.18, 369.99, 554.37].forEach((f) => {
        tone(f, n, 0.6, { type: 'triangle', gain: 0.03, attack: 0.02, release: 3.2 });
        tone(f * 1.003, n, 0.6, { gain: 0.02, attack: 0.02, release: 3.2 });
      });
    },
    vistaErr() {
      const n = ac.currentTime;
      tone(659.25, n, 0.08, { type: 'triangle', gain: 0.06, attack: 0.005, release: 0.4 });
      tone(493.88, n + 0.12, 0.1, { type: 'triangle', gain: 0.06, attack: 0.005, release: 0.6 });
    },
    glitch() {
      const n = ac.currentTime;
      for (let i = 0; i < 4; i++) tone(80 + Math.random() * 900, n + i * 0.07, 0.03, { type: 'square', gain: 0.02, attack: 0.002, release: 0.02 });
    },
    bsod() { tone(55, ac.currentTime, 0.3, { type: 'square', gain: 0.025, attack: 0.005, release: 0.1 }); },
  });

  Object.assign(ICON, {
    bin: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 9h16l-2 19H10z" fill="#d7e7f7" stroke="#4a6d94"/><path d="M7 7h18v3H7z" fill="#a9c4e0" stroke="#4a6d94"/><g stroke="#7d9cbf"><path d="M12.5 12l.8 13"/><path d="M16 12v13"/><path d="M19.5 12l-.8 13"/></g><path d="M11 14l9 6M20 14l-8 7" stroke="#d24b3e" stroke-width="1.4"/></svg>',
    txt: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M7.5 2.5h12l6 6v21h-18z" fill="#fff" stroke="#6b7b8c"/><path d="M19.5 2.5v6h6" fill="#dfe8f2" stroke="#6b7b8c"/><g fill="#4b6fb5"><rect x="10" y="12" width="12" height="1.2"/><rect x="10" y="15" width="10" height="1.2"/><rect x="10" y="18" width="12" height="1.2"/><rect x="10" y="21" width="7" height="1.2"/></g></svg>',
    avatar: '<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="4" fill="#f6c56b"/><circle cx="20" cy="16" r="7" fill="#7a4a1e"/><rect x="9" y="25" width="22" height="15" rx="8" fill="#2f6fd6"/></svg>',
    xpPower: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="5" fill="#e0522f" stroke="#fff"/><path d="M12 6v6" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><path d="M8 8.5a5.5 5.5 0 1 0 8 0" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>',
    warn: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3 30 28H2z" fill="#f2c200" stroke="#7a6100"/><rect x="14.6" y="11" width="2.8" height="9" fill="#000"/><rect x="14.6" y="22" width="2.8" height="2.8" fill="#000"/></svg>',
    ubuntu: '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#E95420"/><circle cx="20" cy="20" r="10.5" fill="none" stroke="#fff" stroke-width="3.6"/><g fill="#fff" stroke="#E95420" stroke-width="2.2"><circle cx="30.5" cy="20" r="4.2"/><circle cx="14.75" cy="29.1" r="4.2"/><circle cx="14.75" cy="10.9" r="4.2"/></g></svg>',
    apple: '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M21.6 16.9c0-2.6 2.1-3.9 2.2-4-1.2-1.8-3.1-2-3.8-2-1.6-.2-3.1.9-3.9.9-.8 0-2.1-.9-3.4-.9-1.7 0-3.4 1-4.3 2.6-1.8 3.2-.5 7.9 1.3 10.5.9 1.3 1.9 2.7 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.6 1-1.5 1.4-2.9 1.4-3-.1 0-2.6-1-2.5-4.1zM19.1 9.2c.7-.9 1.2-2 1.1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3-1.5z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
  });

  function dragArea(handle, w, area) {
    handle.addEventListener('pointerdown', (e) => {
      if (!wide.matches || e.target.closest('button') || w.classList.contains('max')) return;
      const r = w.getBoundingClientRect();
      const dr = area.getBoundingClientRect();
      const ox = e.clientX - r.left, oy = e.clientY - r.top;
      handle.setPointerCapture(e.pointerId);
      const mv = (ev) => {
        const x = Math.max(60 - r.width, Math.min(dr.width - 60, ev.clientX - dr.left - ox));
        const y = Math.max(0, Math.min(dr.height - 24, ev.clientY - dr.top - oy));
        w.style.setProperty('--x', x + 'px');
        w.style.setProperty('--y', y + 'px');
      };
      const up = () => { handle.removeEventListener('pointermove', mv); handle.removeEventListener('pointerup', up); handle.removeEventListener('pointercancel', up); };
      handle.addEventListener('pointermove', mv);
      handle.addEventListener('pointerup', up);
      handle.addEventListener('pointercancel', up);
    });
  }

  function clockText(withDay) {
    const d = new Date();
    const loc = lang === 'es' ? 'es-AR' : 'en-US';
    const time = d.toLocaleTimeString(loc, { hour: 'numeric', minute: '2-digit' });
    return withDay ? d.toLocaleDateString(loc, { weekday: 'short', day: 'numeric', month: 'short' }) + '  ' + time : time;
  }
  function startClock(node, ctx, withDay) {
    const tick = () => { node.textContent = clockText(withDay); };
    tick();
    const id = setInterval(tick, 15000);
    ctx.onCleanup(() => clearInterval(id));
  }

  /* ---------- Chapter 3 · Windows XP ---------- */
  async function sceneXP(root, seq, ctx) {
    root.classList.add('xp');
    const s = t().xp;
    ctx.busy(true);

    seq.part();
    const boot = el('div', { class: 'xp-boot', 'aria-hidden': 'true' },
      `<div class="xp-logo"><div class="w98-flag xp-flag"><i></i><i></i><i></i><i></i></div><div class="xp-word">Windows<sup>xp</sup></div></div><div class="xp-load"><span><i></i><i></i><i></i></span></div>`);
    root.append(boot);
    await seq.wait(2800);
    boot.remove();
    const welcome = el('div', { class: 'xp-welcome', 'aria-hidden': 'true' }, `<span>${esc(s.welcome)}</span>`);
    root.append(welcome);
    seq.play('chimeXP');
    await seq.wait(1500);
    welcome.remove();

    // Desktop
    const desk = el('div', { class: 'xp-desk' });
    const icons = el('div', { class: 'w98-icons xp-icons' });
    const bar = el('div', { class: 'xp-taskbar' });
    const startBtn = el('button', { type: 'button', class: 'xp-start', 'aria-haspopup': 'menu', 'aria-expanded': 'false' },
      `${ICON.flag}<span>${esc(s.start)}</span>`);
    const tasks = el('div', { class: 'xp-tasks' });
    const tray = el('div', { class: 'xp-tray' }, '<span class="xp-clock"></span>');
    bar.append(startBtn, tasks, tray);
    const menu = el('div', { class: 'xp-startmenu', role: 'menu', hidden: true },
      `<div class="xp-sm-top">${ICON.avatar}<b>${esc(s.user)}</b></div>
       <div class="xp-sm-body">
         <button type="button" role="menuitem" class="xp-mi" data-act="txt">${ICON.txt}<span>${esc(s.icons.txt)}</span></button>
         <button type="button" role="menuitem" class="xp-mi" data-act="bin">${ICON.bin}<span>${esc(s.icons.bin)}</span></button>
       </div>
       <div class="xp-sm-bottom"><button type="button" role="menuitem" class="xp-off" data-act="off">${ICON.xpPower}<span>${esc(s.turnOff)}</span></button></div>`);
    desk.append(icons);
    root.append(desk, menu, bar);
    startClock($('.xp-clock', tray), ctx);

    let z = 20;
    const wins = {};
    function xpWin(k, o) {
      if (wins[k]) { wins[k].el.hidden = false; wins[k].task.hidden = false; front(k); return wins[k]; }
      const [x, y, w0, h0] = o.pos;
      const w = el('div', { class: 'xp-win ' + (o.cls || ''), role: 'dialog', 'aria-label': o.title, style: `--x:${x};--y:${y};--w:${w0};--h:${h0}` });
      const tb = el('div', { class: 'xp-title', 'data-noskip': '' },
        `<span class="xp-title-text">${o.icon || ''}<span>${esc(o.title)}</span></span><span class="xp-btns">${o.noMinMax ? '' : `<button type="button" class="xp-b" data-a="min" aria-label="${esc(s.minimize)}"><i class="mn"></i></button><button type="button" class="xp-b" data-a="max" aria-label="${esc(s.maximize)}"><i class="mx"></i></button>`}<button type="button" class="xp-b xp-x" data-a="close" aria-label="${esc(s.close)}">✕</button></span>`);
      w.append(tb, o.body);
      desk.append(w);
      const task = el('button', { type: 'button', class: 'xp-task' }, (o.icon || '') + `<span>${esc(o.title)}</span>`);
      tasks.append(task);
      const rec = { el: w, task };
      wins[k] = rec;
      const hide = () => { w.hidden = true; task.classList.remove('active'); };
      w.addEventListener('pointerdown', () => front(k));
      task.addEventListener('click', () => { if (!w.hidden && task.classList.contains('active')) hide(); else { w.hidden = false; front(k); } });
      tb.querySelector('[data-a=close]').addEventListener('click', () => { hide(); task.hidden = true; });
      const mn = tb.querySelector('[data-a=min]'); if (mn) mn.addEventListener('click', hide);
      const mx = tb.querySelector('[data-a=max]'); if (mx) mx.addEventListener('click', () => w.classList.toggle('max'));
      dragArea(tb, w, desk);
      front(k);
      return rec;
    }
    function front(k) {
      Object.entries(wins).forEach(([key, r]) => {
        const on = key === k && !r.el.hidden;
        r.el.classList.toggle('active', on);
        r.task.classList.toggle('active', on);
      });
      if (wins[k]) wins[k].el.style.zIndex = ++z;
    }

    let npNode = null, npText = null, opened = false;
    function openTxt() {
      if (!wins.txt) {
        const body = el('div', { class: 'xp-body' },
          `<div class="xp-menu" aria-hidden="true">${s.menu.map((m) => `<span>${esc(m)}</span>`).join('')}</div>`);
        npText = el('div', { class: 'np-text xp-np', tabindex: '0', role: 'log', 'aria-live': 'polite', 'aria-label': s.notepad });
        npNode = document.createTextNode('');
        npText.append(npNode, el('span', { class: 'cur', 'aria-hidden': 'true' }));
        body.append(npText);
        xpWin('txt', { title: s.notepad, icon: ICON.txt, body, pos: ['160px', '28px', 'min(600px, calc(100% - 190px))', 'min(470px, calc(100% - 50px))'] });
      } else xpWin('txt');
      const tip = $('.w98-tip', icons); if (tip) tip.remove();
      if (!opened) { opened = true; seq.skip(); }
    }
    function openBin() {
      const body = el('div', { class: 'xp-body' },
        `<div class="w98-msg-body">${ICON.bin}<div>${esc(s.binMsg)}</div></div><div class="w98-msg-actions"><button type="button" class="xp-btn">${esc(s.ok)}</button></div>`);
      const rec = xpWin('bin', { title: s.binTitle, body, cls: 'xp-msg', noMinMax: true, pos: ['calc(50% - 170px)', '28%', '340px', 'auto'] });
      const ok = $('.xp-btn', rec.el);
      ok.onclick = () => { rec.el.hidden = true; rec.task.hidden = true; };
      ok.focus({ preventScroll: true });
      ctx.sfx('ding');
    }
    const OPEN = { txt: openTxt, bin: openBin };
    ['txt', 'bin'].forEach((k) => {
      const b = el('button', { type: 'button', class: 'w98-icon xp-icon', 'data-k': k }, ICON[k] + `<span>${esc(s.icons[k])}</span>`);
      b.addEventListener('click', (e) => {
        icons.querySelectorAll('.w98-icon').forEach((i) => i.classList.toggle('sel', i === b));
        if (e.detail === 0 || touch) OPEN[k]();
      });
      b.addEventListener('dblclick', () => OPEN[k]());
      icons.append(b);
    });

    const closeMenu = () => { menu.hidden = true; startBtn.setAttribute('aria-expanded', 'false'); };
    startBtn.addEventListener('click', () => {
      const open = menu.hidden;
      menu.hidden = !open;
      startBtn.setAttribute('aria-expanded', String(open));
      if (open) $('.xp-mi', menu).focus({ preventScroll: true });
    });
    menu.addEventListener('click', (e) => {
      const b = e.target.closest('[data-act]'); if (!b) return;
      closeMenu();
      if (b.dataset.act === 'off') ctx.go(4); else OPEN[b.dataset.act]();
    });
    desk.addEventListener('pointerdown', closeMenu);
    ctx.onEsc(closeMenu);

    seq.part();
    await seq.wait(900);
    if (!opened) {
      $('[data-k=txt]', icons).append(el('span', { class: 'w98-tip xp-tip', 'aria-hidden': 'true', text: touch ? s.tipTouch : s.tip }));
      await seq.wait(3800);
    }
    openTxt();

    seq.part();
    await seq.wait(350);
    const scrollNp = () => { npText.scrollTop = npText.scrollHeight; };
    for (const l of s.text) {
      await seq.typeInto(npNode, l + '\n', 30, scrollNp);
      await seq.wait(l ? 240 : 120);
    }
    await seq.wait(600);
    const balloon = el('div', { class: 'xp-balloon', role: 'status' },
      `<b>${ICON.info}${esc(s.balloonTitle)}</b><p>${esc(s.balloon)}</p><button type="button" class="xp-bclose" aria-label="${esc(s.close)}">✕</button>`);
    $('.xp-bclose', balloon).addEventListener('click', () => balloon.remove());
    root.append(balloon);
    const bT = setTimeout(() => balloon.remove(), 7000);
    ctx.onCleanup(() => clearTimeout(bT));
    seq.play('ding');
    ctx.busy(false);
    ctx.showNext(4);
  }

  /* ---------- Chapter 4 · Windows Vista (the 10-second gag) ---------- */
  async function sceneVista(root, seq, ctx) {
    root.classList.add('vista');
    const s = t().vista;
    ctx.busy(true);
    seq.part();
    root.innerHTML = `<div class="vista-desk" aria-hidden="true">
        <div class="vista-win">
          <div class="vista-title"><span class="vt">${esc(s.title)}</span><span class="vista-btns"><i></i><i></i><i class="x">✕</i></span></div>
          <div class="vista-body"><div class="vista-orb big"></div><div><h3>${esc(s.welcomeH)}</h3><p>${esc(s.welcomeP)}</p><div class="vista-prog"><i></i></div></div></div>
          <div class="vista-white"></div>
        </div>
      </div>
      <div class="vista-bar" aria-hidden="true"><span class="vista-orb"></span><span class="vista-clock"></span></div>`;
    startClock($('.vista-clock', root), ctx);
    const win = $('.vista-win', root);
    await seq.wait(1400);
    win.classList.add('glitch');
    seq.play('glitch');
    await seq.wait(1600);
    win.classList.remove('glitch');
    win.classList.add('hung');
    root.classList.add('wait-cursor');
    $('.vt', win).textContent = s.title + s.notResp;
    await seq.wait(1900);
    const modal = el('div', { class: 'vista-modal', role: 'alertdialog', 'aria-label': s.modalMsg },
      `<div class="vm-title">${esc(s.modalTitle)}</div>
       <div class="vm-body">${ICON.warn}<div><b>${esc(s.modalMsg)}</b><p>${esc(s.modalSub)}</p></div></div>
       <div class="vm-actions"><button type="button">${esc(s.closeProg)}</button><button type="button">${esc(s.waitProg)}</button></div>`);
    modal.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => seq.skip()));
    root.append(modal);
    seq.play('vistaErr');
    await seq.wait(3000);

    root.classList.remove('wait-cursor');
    seq.play('bsod');
    const bsod = el('div', { class: 'bsod', role: 'alert' });
    bsod.append(el('pre', { text: s.bsod.join('\n') }));
    const skip = el('button', { type: 'button', class: 'bsod-skip', text: s.skip });
    skip.addEventListener('click', () => ctx.go(5));
    bsod.append(skip);
    root.append(bsod);
    ctx.busy(false);
    if (!touch) skip.focus({ preventScroll: true });
  }

  /* ---------- Chapter 5 · Ubuntu Linux ---------- */
  function educationLines(cv) {
    return cv.education.map(([a, b]) => [`• ${a} · ${b}`, '']);
  }
  function careerLines(cv, s) {
    const out = [];
    cv.jobs.slice(0, 3).forEach((j) => {
      out.push([`==> ${j.dates} · ${j.org}`, 'or']);
      out.push([`    ${j.role}`, 'b']);
      out.push([`    [${s.tools}] ${j.tools}`, 'tl']);
      j.bullets.forEach((b) => out.push([`- ${b}`, 'gy']));
      out.push(['', '']);
    });
    return out;
  }

  async function sceneLinux(root, seq, ctx) {
    root.classList.add('linux');
    const s = t().linux;
    const cv = CV[lang];
    ctx.busy(true);

    seq.part();
    const grub = el('div', { class: 'grub', 'aria-hidden': 'true' },
      `<div class="grub-head">${esc(s.grubTitle)}</div>
       <div class="grub-box">${s.grubItems.map((x, i) => `<div class="grub-it${i === 0 ? ' on' : ''}">${i === 0 ? '*' : '&nbsp;'}${esc(x)}</div>`).join('')}</div>
       <div class="grub-foot"><p>${esc(s.grubHelp)}</p><p class="grub-count"></p></div>`);
    root.append(grub);
    const cnt = $('.grub-count', grub);
    for (let n = 3; n > 0; n--) { cnt.textContent = s.grubAuto(n); await seq.wait(800); }
    grub.remove();
    const splash = el('div', { class: 'ub-splash', 'aria-hidden': 'true' },
      `${ICON.ubuntu}<div class="ub-word">ubuntu</div><div class="ub-dots"><i></i><i></i><i></i><i></i><i></i></div>`);
    root.append(splash);
    seq.play('chimeUbuntu');
    await seq.wait(2400);
    splash.remove();

    root.insertAdjacentHTML('beforeend', `
      <div class="ub-top" aria-hidden="true"><span>${esc(s.activities)}</span><span class="ub-clock"></span><span class="ub-sys">▾</span></div>
      <div class="ub-dock" aria-hidden="true"><i class="d-term on"></i><i class="d-files"></i><i class="d-web"></i><i class="d-cfg"></i><i class="d-grid"></i></div>`);
    startClock($('.ub-clock', root), ctx, true);
    const win = el('div', { class: 'ub-win', role: 'region', 'aria-label': s.title });
    win.append(el('div', { class: 'ub-title', 'data-noskip': '' },
      `<span></span><span>${esc(s.title)}</span><span class="ub-btns" aria-hidden="true"><i></i><i></i><i class="x">✕</i></span>`));
    const body = el('div', { class: 'ub-body' });
    win.append(body);
    root.append(win);
    const term = makeTerm(body, 'ub-term');
    const PS = '<span class="ps-u">francisco@unc</span>:<span class="ps-p">~</span>$ ';

    const print = async (lines) => {
      for (const [txt, cls] of lines) { term.line(txt, cls); await seq.wait(cls === 'gy' ? 70 : 110); }
    };
    const cmd = async (c) => {
      await term.type(seq, c, { prefixHTML: PS, speed: 70 });
      await seq.wait(350);
    };

    seq.part();
    await seq.wait(500);
    for (const l of s.intro) { await term.type(seq, l, { cls: 'cm', speed: 30 }); await seq.wait(350); }
    await cmd('cat education.log');
    await print(educationLines(cv));
    term.line('');
    seq.part();
    for (const l of s.mid) { await term.type(seq, l, { cls: 'cm', speed: 30 }); await seq.wait(350); }
    await cmd('cat career.log');
    await print(careerLines(cv, s));

    const MYSQL = '<span class="ps-m">mysql&gt;</span> ';
    const comment = async (lines) => { for (const l of lines) { await term.type(seq, l, { cls: 'cm', speed: 30 }); await seq.wait(300); } };
    const showFig = async (name, ms) => {
      seq.part();
      const f = figWindow(root, Object.assign(vizProgram(name, s.viz), { hint: s.figHint }));
      await Promise.race([seq.wait(ms), f.closed]);
      f.close();
      seq.part();
    };

    // FAESA KPIs (matplotlib)
    seq.part();
    await comment(s.kpiNote);
    await cmd('python3 faesa_kpis.py');
    await showFig('kpi', 7500);
    term.line('');

    // MySQL: joins + ER diagram
    await comment(s.sqlNote);
    await cmd('mysql -u francisco -p faesa_db');
    term.line('Enter password: ********', 'dm');
    term.line('Welcome to the MySQL monitor.  Commands end with ; or \\g.', 'dm');
    await seq.wait(300);
    await term.type(seq, s.query, { prefixHTML: MYSQL, speed: 20 });
    await seq.wait(350);
    await print(s.queryOut.map((l) => [l, 'tl']));
    await term.type(seq, 'exit', { prefixHTML: MYSQL, speed: 70 });
    term.line('Bye');
    await cmd('mysql-workbench faesa_db.mwb');
    await showFig('er', 7000);
    term.line('');

    // Data science (seaborn)
    await comment(s.dsNote);
    await cmd('python3 stats.py');
    await showFig('stats', 8000);
    term.line('');

    seq.part();
    await cmd('echo $STACK');
    term.line(s.stack, 'tl');
    term.line('');
    for (const l of s.outro) { await term.type(seq, l, { cls: 'cm', speed: 30 }); await seq.wait(300); }
    term.line(s.hint, 'cm');
    ctx.busy(false);
    ctx.showNext(6);
    livePrompt(term, ctx, {
      prefixHTML: PS, label: s.inputLabel,
      chips: ['ls', 'python3 faesa_kpis.py', 'python3 stats.py', 'mysql-workbench faesa_db.mwb', 'cat career.log', 'exit'],
      run: (v) => runLinux(v, term, ctx, s, cv, root),
    });
  }

  async function runLinux(raw, term, ctx, s, cv, root) {
    const v = raw.trim();
    if (!v) return true;
    const [c, ...args] = v.split(/\s+/);
    const low = c.toLowerCase();
    const dump = (lines) => lines.forEach(([txt, cls]) => term.line(txt, cls));
    if (low === 'help') term.line(s.help);
    else if (low === 'ls') term.line('career.log  education.log  faesa_db.mwb  faesa_kpis.py  stack.txt  stats.py', 'tl');
    else if (low === 'whoami') term.line(s.whoami);
    else if (low === 'clear') { term.clear(); return true; }
    else if (low === 'cat') {
      const f = args[0] || '';
      if (f === 'career.log') dump(careerLines(cv, s));
      else if (f === 'education.log') dump(educationLines(cv));
      else if (f === 'stack.txt') term.line(s.stack, 'tl');
      else { term.line(s.noFile(f)); ctx.sfx('err'); }
    } else if (low === 'echo') term.line(args.join(' ') === '$STACK' ? s.stack : args.join(' '));
    else if (low === 'sudo') { term.line(s.sudo); ctx.sfx('err'); }
    else if ((low === 'python3' || low === 'python') && ['faesa_kpis.py', 'stats.py'].includes(args[0])) {
      await openViz(args[0] === 'stats.py' ? 'stats' : 'kpi');
    } else if (low === 'python3' || low === 'python') {
      term.line(args[0] ? `${low}: can't open file '${args[0]}': [Errno 2] No such file or directory` : 'Python 3.10.12 · try: python3 stats.py');
    } else if (low === 'mysql-workbench') await openViz('er');
    else if (low === 'mysql') {
      term.line('Welcome to the MySQL monitor.  Commands end with ; or \\g.', 'dm');
      term.line('', '', '<span class="ps-m">mysql&gt;</span> ' + esc(s.query));
      s.queryOut.forEach((l) => term.line(l, 'tl'));
      term.line('Bye');
    }
    else if (['exit', 'next', 'logout', 'reboot'].includes(low)) { ctx.go(6); return false; }
    else { term.line(s.notFound(c)); ctx.sfx('err'); }
    return true;

    async function openViz(name) {
      const q = ctx.newSeq();
      ctx.busy(true);
      const f = figWindow(root, Object.assign(vizProgram(name, s.viz), { hint: s.figHint }));
      await Promise.race([q.wait(600000), f.closed]);
      f.close();
      ctx.busy(false);
    }
  }

  /* ---------- Chapter 6 · macOS (the present) ---------- */
  async function sceneMac(root, seq, ctx) {
    root.classList.add('mac');
    const s = t().mac;
    const cv = CV[lang];
    ctx.busy(true);

    seq.part();
    const boot = el('div', { class: 'mac-boot', 'aria-hidden': 'true' }, `${ICON.apple}<div class="mac-prog"><i></i></div>`);
    root.append(boot);
    seq.play('chimeMac');
    await seq.wait(2600);
    boot.remove();

    const now = cv.jobs.slice(3);
    const before = cv.jobs.slice(0, 3).slice().reverse();
    const jobHTML = (j) => `<article class="mac-job rv">
        <div class="mj-date">${esc(j.dates)}</div>
        <div><h3>${esc(j.role)}${j.side ? ` <span class="mac-badge">${esc(s.side)}</span>` : ''}</h3>
        <p class="mj-org">${esc(j.org)}</p>
        ${j.lead ? `<p class="mj-lead">${esc(j.lead)}</p>` : ''}
        <ul>${j.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul></div></article>`;

    root.insertAdjacentHTML('beforeend', `
      <div class="mac-bar" aria-hidden="true"><span class="mac-apple">${ICON.apple}</span><b>${esc(s.app)}</b>${s.menu.map((m) => `<span class="mm">${esc(m)}</span>`).join('')}<span class="mac-clock"></span></div>
      <div class="mac-win" role="region" aria-label="Francisco Alfredo Sabena">
        <div class="mac-tb" data-noskip><span class="lights" aria-hidden="true"><i></i><i></i><i></i></span><span class="mac-tt">Francisco Alfredo Sabena</span></div>
        <div class="mac-scroll">
          <header class="mac-hero rv">
            <img class="mac-photo" src="assets/photo.jpg" alt="${esc(s.photoAlt)}" width="104" height="104" decoding="async">
            <div><h1>Francisco Alfredo Sabena</h1>
              <p class="mac-role">${esc(cv.title)}</p>
              <p class="mac-loc">${ICON.pin}${esc(cv.location)}</p>
              <ul class="mac-pills">${cv.tagline.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
          </header>
          <div class="mac-intro" aria-live="polite"><p></p><p></p></div>
          <p class="mac-summary rv">${esc(cv.summary)}</p>
          <section class="rv"><h2>${esc(s.h.now)}</h2>${now.map(jobHTML).join('')}</section>
          <section class="rv"><h2>${esc(s.h.before)}</h2><ul class="mac-before">${before.map((j) => `<li><span><b>${esc(j.role)}</b> · ${esc(j.org)}</span><span class="mj-date">${esc(j.dates)}</span></li>`).join('')}</ul></section>
          <section class="rv"><h2>${esc(s.h.stack)}</h2><dl class="mac-stack">${cv.stack.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl></section>
          <section class="rv"><h2>${esc(s.h.skills)}</h2><ul class="mac-chips">${cv.skills.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
          <section class="rv"><h2>${esc(s.h.edu)}</h2><ul class="mac-edu">${cv.education.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ul></section>
          <section class="mac-cta rv">
            <h2>${esc(s.cta)}</h2>
            <a class="mac-btn" href="${PDF[lang]}" download="${PDF[lang].split('/').pop()}">${ICON.dl}${esc(s.ctaBtn)}</a>
            <div class="mac-contact" aria-label="${esc(s.h.contact)}">
              <a href="${CONTACT.wa}" target="_blank" rel="noopener">WhatsApp · ${esc(CONTACT.phone)}</a>
              <a href="mailto:${CONTACT.email}">${esc(CONTACT.email)}</a>
              <a href="${CONTACT.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
              <a href="${CONTACT.github}" target="_blank" rel="noopener">GitHub</a>
            </div>
          </section>
          <footer class="mac-foot rv"><span>${esc(s.footer)}</span><button type="button" class="mac-replay">${esc(s.replay)}</button></footer>
        </div>
      </div>
      <nav class="mac-dock" aria-label="Dock">
        <button type="button" class="dk dk-term" data-go="5" aria-label="${esc(s.dock.terminal)}" title="${esc(s.dock.terminal)}"><span>&gt;_</span></button>
        <a class="dk dk-mail" href="mailto:${CONTACT.email}" aria-label="${esc(s.dock.mail)}" title="${esc(s.dock.mail)}"><span>✉</span></a>
        <a class="dk dk-wa" href="${CONTACT.wa}" target="_blank" rel="noopener" aria-label="${esc(s.dock.wa)}" title="${esc(s.dock.wa)}"><span>✆</span></a>
        <a class="dk dk-li" href="${CONTACT.linkedin}" target="_blank" rel="noopener" aria-label="${esc(s.dock.li)}" title="${esc(s.dock.li)}"><span>in</span></a>
        <a class="dk dk-gh" href="${CONTACT.github}" target="_blank" rel="noopener" aria-label="${esc(s.dock.gh)}" title="${esc(s.dock.gh)}"><span>{ }</span></a>
        <i class="dk-sep" aria-hidden="true"></i>
        <a class="dk dk-pdf" href="${PDF[lang]}" download="${PDF[lang].split('/').pop()}" aria-label="${esc(s.dock.pdf)}" title="${esc(s.dock.pdf)}"><span>PDF</span></a>
      </nav>`);
    startClock($('.mac-clock', root), ctx, true);
    $('.dk-term', root).addEventListener('click', () => ctx.go(5));
    $('.mac-replay', root).addEventListener('click', () => ctx.go('opening'));
    const img = $('.mac-photo', root);
    img.addEventListener('error', () => img.remove());

    const scroller = $('.mac-scroll', root);
    const reveal = (n) => n.classList.add('in');
    const rv = Array.from(root.querySelectorAll('.rv'));

    seq.part();
    await seq.wait(300);
    reveal(rv[0]);
    await seq.wait(500);
    const ps = root.querySelectorAll('.mac-intro p');
    for (let i = 0; i < s.intro.length; i++) {
      const node = document.createTextNode('');
      ps[i].append(node);
      await seq.typeInto(node, s.intro[i], 42);
      await seq.wait(500);
    }
    for (const n of rv.slice(1)) {
      reveal(n);
      await seq.wait(220);
    }
    if (seq.instant) scroller.scrollTop = 0;
    ctx.busy(false);
  }


  /* ---------- 7c. Data viz for the Linux chapter (SVG, seeded, illustrative data) ---------- */
  const MPL = ['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd'];
  const SNS = ['#4c72b0', '#dd8452', '#55a868', '#c44e52', '#8172b3'];

  function rng(seed) {
    return () => {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
  }
  function randn(r) { let u = 0, v = 0; while (!u) u = r(); while (!v) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function niceTicks(min, max, n = 5) {
    const raw = (max - min) / n;
    const mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const e = raw / mag;
    const step = (e >= 7.5 ? 10 : e >= 3.5 ? 5 : e >= 1.5 ? 2 : 1) * mag;
    const out = [];
    for (let v = Math.ceil(min / step) * step; v <= max + 1e-9; v += step) out.push(+v.toFixed(10));
    return out;
  }
  const fmtN = (v) => String(+v.toFixed(2));
  const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
  const stdev = (a) => { const m = mean(a); return Math.sqrt(a.reduce((s, v) => s + (v - m) ** 2, 0) / (a.length - 1)); };
  const pearson = (a, b) => {
    const ma = mean(a), mb = mean(b);
    let sab = 0, saa = 0, sbb = 0;
    a.forEach((v, i) => { sab += (v - ma) * (b[i] - mb); saa += (v - ma) ** 2; sbb += (b[i] - mb) ** 2; });
    return sab / Math.sqrt(saa * sbb);
  };
  const quant = (s, q) => { const p = (s.length - 1) * q, lo = Math.floor(p); return s[lo] + (s[Math.min(lo + 1, s.length - 1)] - s[lo]) * (p - lo); };
  const tx = (x, y, s, o = '') => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" ${o}>${esc(s)}</text>`;
  const pathOf = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  function mix(a, b, k) {
    const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const A = p(a), B = p(b);
    return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join('');
  }

  function axes(o) {
    const L = o.x0 + 58, R = o.x0 + o.w - 16, T = o.y0 + 34, B = o.y0 + o.h - 46;
    const X = (v) => L + (v - o.xmin) / (o.xmax - o.xmin) * (R - L);
    const Y = (v) => B - (v - o.ymin) / (o.ymax - o.ymin) * (B - T);
    let bg = '', fg = '';
    if (o.sns) bg += `<rect x="${L}" y="${T}" width="${R - L}" height="${B - T}" fill="#eaeaf2"/>`;
    (o.yticks || niceTicks(o.ymin, o.ymax)).forEach((v) => {
      const y = Y(v);
      if (o.sns) bg += `<line x1="${L}" x2="${R}" y1="${y}" y2="${y}" stroke="#fff"/>`;
      else fg += `<line x1="${L - 4}" x2="${L}" y1="${y}" y2="${y}" stroke="#000" stroke-width=".8"/>`;
      fg += tx(L - 7, y + 4, fmtN(v), 'text-anchor="end"');
    });
    const xt = o.xcat || niceTicks(o.xmin, o.xmax).map((v) => [v, fmtN(v)]);
    xt.forEach(([v, lab]) => {
      const x = X(v);
      if (o.sns && !o.xcat) bg += `<line x1="${x}" x2="${x}" y1="${T}" y2="${B}" stroke="#fff"/>`;
      if (!o.sns) fg += `<line x1="${x}" x2="${x}" y1="${B}" y2="${B + 4}" stroke="#000" stroke-width=".8"/>`;
      fg += tx(x, B + 17, lab, 'text-anchor="middle"');
    });
    if (!o.sns) fg += `<rect x="${L}" y="${T}" width="${R - L}" height="${B - T}" fill="none" stroke="#000" stroke-width=".8"/>`;
    fg += tx((L + R) / 2, T - 12, o.title, 'text-anchor="middle" font-size="13"');
    if (o.xlabel) fg += tx((L + R) / 2, B + 36, o.xlabel, 'text-anchor="middle"');
    if (o.ylabel) { const cx = o.x0 + 14, cy = (T + B) / 2; fg += tx(cx, cy, o.ylabel, `text-anchor="middle" transform="rotate(-90 ${cx} ${cy.toFixed(1)})"`); }
    return { X, Y, L, R, T, B, bg, fg };
  }

  function legendBox(xRight, yTop, items) {
    const w = 40 + Math.max(...items.map((i) => i[1].length)) * 6.3;
    const h = items.length * 17 + 8;
    let g = `<rect x="${xRight - w}" y="${yTop}" width="${w}" height="${h}" fill="#fff" fill-opacity=".9" stroke="#ccc" rx="3"/>`;
    items.forEach(([c, l, k], i) => {
      const yy = yTop + 15 + i * 17, x0 = xRight - w + 8;
      g += k === 'box'
        ? `<rect x="${x0}" y="${yy - 8}" width="18" height="9" fill="${c}" fill-opacity=".6"/>`
        : `<line x1="${x0}" x2="${x0 + 18}" y1="${yy - 4}" y2="${yy - 4}" stroke="${c}" stroke-width="2"${k === 'dash' ? ' stroke-dasharray="5 3"' : ''}/>`;
      g += tx(x0 + 25, yy, l);
    });
    return g;
  }

  function figureSVG(suptitle, panels, two) {
    const PW = 480, PH = 330, top = 44;
    const W = two ? PW * 2 : PW, H = top + (two ? 2 : 4) * PH;
    const body = panels.map((p, i) => p(two ? (i % 2) * PW : 0, top + (two ? Math.floor(i / 2) : i) * PH, PW, PH)).join('');
    return `<svg class="fig-svg" viewBox="0 0 ${W} ${H}" font-family="DejaVu Sans, Verdana, sans-serif" font-size="11" fill="#000" role="img" aria-label="${esc(suptitle)}"><rect width="${W}" height="${H}" fill="#fff"/>${tx(W / 2, 28, suptitle, 'text-anchor="middle" font-size="15" font-weight="600"')}${body}</svg>`;
  }

  // matplotlib-style FAESA KPI dashboard
  function kpiSVG(V, two) {
    const p1 = (x0, y0, w, h) => {
      const vals = [42, 47, 39, 51, 45], target = 45;
      const a = axes({ x0, y0, w, h, xmin: -0.6, xmax: 4.6, ymin: 0, ymax: 60, title: V.k1, ylabel: V.k1y, xcat: vals.map((_, i) => [i, `${V.cell} ${i + 1}`]) });
      const bw = a.X(0.36) - a.X(0);
      let d = vals.map((v, i) => `<rect class="bar" style="animation-delay:${i * 80}ms" x="${(a.X(i) - bw).toFixed(1)}" y="${a.Y(v).toFixed(1)}" width="${(bw * 2).toFixed(1)}" height="${(a.Y(0) - a.Y(v)).toFixed(1)}" fill="${MPL[0]}"/>`).join('');
      d += `<line x1="${a.L}" x2="${a.R}" y1="${a.Y(target)}" y2="${a.Y(target)}" stroke="${MPL[3]}" stroke-width="1.6" stroke-dasharray="6 4"/>`;
      return a.bg + d + a.fg + legendBox(a.R - 6, a.T + 6, [[MPL[3], V.target, 'dash']]);
    };
    const p2 = (x0, y0, w, h) => {
      const r = rng(7), obs = [];
      let s = 520;
      for (let day = 0; day <= 20; day++) { obs.push([day, s]); s -= 14 + randn(r) * 4; }
      const last = obs[obs.length - 1];
      const rate = (obs[0][1] - last[1]) / last[0];
      const out = last[0] + last[1] / rate;
      const a = axes({ x0, y0, w, h, xmin: 0, xmax: 40, ymin: 0, ymax: 600, title: V.k2, xlabel: V.day, ylabel: V.units });
      let d = `<line x1="${a.L}" x2="${a.R}" y1="${a.Y(150)}" y2="${a.Y(150)}" stroke="#7f7f7f" stroke-width="1.3" stroke-dasharray="6 4"/>`;
      d += `<path class="draw" pathLength="1" d="${pathOf(obs.map(([x, y]) => [a.X(x), a.Y(y)]))}" fill="none" stroke="${MPL[0]}" stroke-width="2"/>`;
      d += `<line x1="${a.X(last[0])}" y1="${a.Y(last[1])}" x2="${a.X(out)}" y2="${a.Y(0)}" stroke="${MPL[1]}" stroke-width="2" stroke-dasharray="6 4"/>`;
      d += `<line x1="${a.X(out)}" x2="${a.X(out)}" y1="${a.T}" y2="${a.B}" stroke="${MPL[3]}" stroke-width="1.2" stroke-dasharray="2 3"/>`;
      d += tx(a.X(out) - 5, a.B - 8, `${V.stockout}: ${V.day} ${Math.round(out)}`, `text-anchor="end" fill="${MPL[3]}"`);
      return a.bg + d + a.fg + legendBox(a.R - 6, a.T + 6, [[MPL[0], V.observed, 'line'], [MPL[1], V.forecast, 'dash'], ['#7f7f7f', V.reorder, 'dash']]);
    };
    const p3 = (x0, y0, w, h) => {
      const vals = [14, 7, 6, 8, 11];
      const a = axes({ x0, y0, w, h, xmin: -0.6, xmax: 4.6, ymin: 0, ymax: 16, title: V.k3, ylabel: V.absences, xcat: V.days.map((dd, i) => [i, dd]) });
      const bw = a.X(0.36) - a.X(0);
      const d = vals.map((v, i) => `<rect class="bar" style="animation-delay:${i * 80}ms" x="${(a.X(i) - bw).toFixed(1)}" y="${a.Y(v).toFixed(1)}" width="${(bw * 2).toFixed(1)}" height="${(a.Y(0) - a.Y(v)).toFixed(1)}" fill="${i === 0 || i === 4 ? MPL[3] : MPL[0]}"/>`).join('');
      return a.bg + d + a.fg + legendBox(a.R - 6, a.T + 6, [[MPL[3], V.critical, 'box']]);
    };
    const p4 = (x0, y0, w, h) => {
      const r = rng(19), bases = [320, 210, 140];
      const series = bases.map((b, k) => Array.from({ length: 12 }, (_, i) => [i + 1, b + 28 * Math.sin((i + k * 2) / 2) + randn(r) * 10]));
      const a = axes({ x0, y0, w, h, xmin: 0.5, xmax: 12.5, ymin: 0, ymax: 400, title: V.k4, xlabel: V.week, ylabel: 'kg', xcat: [2, 4, 6, 8, 10, 12].map((v) => [v, String(v)]) });
      let d = '';
      series.forEach((sr, k) => {
        const pts = sr.map(([x, y]) => [a.X(x), a.Y(y)]);
        d += `<path class="draw" pathLength="1" d="${pathOf(pts)}" fill="none" stroke="${MPL[k]}" stroke-width="1.8"/>`;
        d += pts.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="${MPL[k]}"/>`).join('');
      });
      return a.bg + d + a.fg + legendBox(a.R - 6, a.B - 65, V.inputs.map((l, k) => [MPL[k], l, 'line']));
    };
    return figureSVG(V.kpiTitle, [p1, p2, p3, p4], two);
  }

  // seaborn-style probability & statistics panel
  function statsSVG(V, two) {
    const r = rng(23), n = 60, dem = [], prod = [];
    for (let i = 0; i < n; i++) { const x = 200 + r() * 600; dem.push(x); prod.push(0.9 * x + 40 + randn(r) * 45); }

    const p1 = (x0, y0, w, h) => {
      const rr = rng(11), xs = Array.from({ length: 400 }, () => 48 + 7 * randn(rr));
      const m = mean(xs), s = stdev(xs);
      const lo = 25, hi = 72, nb = 22, bw = (hi - lo) / nb;
      const counts = new Array(nb).fill(0);
      xs.forEach((v) => { const b = Math.floor((v - lo) / bw); if (b >= 0 && b < nb) counts[b]++; });
      const dens = counts.map((c) => c / (xs.length * bw));
      const ymax = Math.ceil(Math.max(...dens) * 1.3 * 100) / 100;
      const a = axes({ x0, y0, w, h, xmin: lo, xmax: hi, ymin: 0, ymax, title: V.s1, xlabel: V.minutes, ylabel: V.density, sns: true, yticks: niceTicks(0, ymax, 4) });
      let d = dens.map((v, i) => `<rect class="bar" style="animation-delay:${i * 25}ms" x="${a.X(lo + i * bw).toFixed(1)}" y="${a.Y(v).toFixed(1)}" width="${(a.X(bw) - a.X(0)).toFixed(1)}" height="${(a.Y(0) - a.Y(v)).toFixed(1)}" fill="${SNS[0]}" fill-opacity=".55" stroke="#fff" stroke-width=".8"/>`).join('');
      const kb = 1.06 * s * Math.pow(xs.length, -0.2);
      const grid = Array.from({ length: 120 }, (_, i) => lo + (hi - lo) * i / 119);
      const kde = grid.map((x) => [x, xs.reduce((acc, v) => acc + Math.exp(-0.5 * ((x - v) / kb) ** 2), 0) / (xs.length * kb * Math.sqrt(2 * Math.PI))]);
      const pdf = grid.map((x) => [x, Math.exp(-0.5 * ((x - m) / s) ** 2) / (s * Math.sqrt(2 * Math.PI))]);
      d += `<path class="draw" pathLength="1" d="${pathOf(kde.map(([x, y]) => [a.X(x), a.Y(y)]))}" fill="none" stroke="${SNS[0]}" stroke-width="2.2"/>`;
      d += `<path d="${pathOf(pdf.map(([x, y]) => [a.X(x), a.Y(y)]))}" fill="none" stroke="${SNS[1]}" stroke-width="2" stroke-dasharray="6 4"/>`;
      d += tx(a.L + 8, a.T + 16, `μ = ${m.toFixed(1)}   σ = ${s.toFixed(1)}`, 'font-size="12"');
      return a.bg + d + a.fg + legendBox(a.R - 6, a.T + 6, [[SNS[0], 'KDE', 'line'], [SNS[1], V.normalFit, 'dash']]);
    };
    const p2 = (x0, y0, w, h) => {
      const mx = mean(dem), my = mean(prod);
      let sxx = 0, sxy = 0;
      dem.forEach((x, i) => { sxx += (x - mx) ** 2; sxy += (x - mx) * (prod[i] - my); });
      const b = sxy / sxx, a0 = my - b * mx;
      const se = Math.sqrt(dem.reduce((acc, x, i) => acc + (prod[i] - (a0 + b * x)) ** 2, 0) / (n - 2));
      const a = axes({ x0, y0, w, h, xmin: 150, xmax: 850, ymin: 100, ymax: 850, title: V.s2, xlabel: V.demand, ylabel: V.production, sns: true });
      const xsl = Array.from({ length: 30 }, (_, i) => 190 + i * (620 / 29));
      const band = xsl.map((x) => [x, a0 + b * x, 1.96 * se * Math.sqrt(1 / n + (x - mx) ** 2 / sxx)]);
      const poly = band.map(([x, y, e]) => [a.X(x), a.Y(y + e)]).concat(band.slice().reverse().map(([x, y, e]) => [a.X(x), a.Y(y - e)]));
      let d = `<path d="${pathOf(poly)} Z" fill="${SNS[0]}" fill-opacity=".2"/>`;
      d += dem.map((x, i) => `<circle cx="${a.X(x).toFixed(1)}" cy="${a.Y(prod[i]).toFixed(1)}" r="3.3" fill="${SNS[0]}" fill-opacity=".8" stroke="#fff" stroke-width=".6"/>`).join('');
      d += `<path class="draw" pathLength="1" d="${pathOf([[a.X(190), a.Y(a0 + b * 190)], [a.X(810), a.Y(a0 + b * 810)]])}" fill="none" stroke="${SNS[0]}" stroke-width="2.2"/>`;
      d += tx(a.L + 8, a.T + 16, `r = ${pearson(dem, prod).toFixed(2)}   ŷ = ${b.toFixed(2)}x + ${a0.toFixed(0)}`, 'font-size="12"');
      return a.bg + d + a.fg + legendBox(a.R - 6, a.B - 30, [[SNS[0], V.ci, 'box']]);
    };
    const p3 = (x0, y0, w, h) => {
      const rr = rng(31), mus = [46, 52, 44, 58, 49], sds = [5, 7, 4, 9, 6];
      const groups = mus.map((mu, i) => Array.from({ length: 40 }, () => mu + sds[i] * randn(rr)).sort((p, q) => p - q));
      const a = axes({ x0, y0, w, h, xmin: -0.6, xmax: 4.6, ymin: 20, ymax: 90, title: V.s3, ylabel: V.minutes, sns: true, xcat: groups.map((_, i) => [i, `${V.cell} ${i + 1}`]) });
      const bw = a.X(0.3) - a.X(0);
      let d = '';
      groups.forEach((g, i) => {
        const q1 = quant(g, 0.25), q2 = quant(g, 0.5), q3 = quant(g, 0.75), iqr = q3 - q1;
        const lo = g.find((v) => v >= q1 - 1.5 * iqr), hi = [...g].reverse().find((v) => v <= q3 + 1.5 * iqr);
        const cx = a.X(i), ink = '#3d3d3d';
        d += `<line x1="${cx}" x2="${cx}" y1="${a.Y(hi)}" y2="${a.Y(q3)}" stroke="${ink}" stroke-width="1.2"/><line x1="${cx}" x2="${cx}" y1="${a.Y(q1)}" y2="${a.Y(lo)}" stroke="${ink}" stroke-width="1.2"/>`;
        d += `<line x1="${cx - bw / 2}" x2="${cx + bw / 2}" y1="${a.Y(hi)}" y2="${a.Y(hi)}" stroke="${ink}" stroke-width="1.2"/><line x1="${cx - bw / 2}" x2="${cx + bw / 2}" y1="${a.Y(lo)}" y2="${a.Y(lo)}" stroke="${ink}" stroke-width="1.2"/>`;
        d += `<rect class="bar" style="animation-delay:${i * 80}ms" x="${(cx - bw).toFixed(1)}" y="${a.Y(q3).toFixed(1)}" width="${(bw * 2).toFixed(1)}" height="${(a.Y(q1) - a.Y(q3)).toFixed(1)}" fill="${SNS[i]}" stroke="${ink}" stroke-width="1.2"/>`;
        d += `<line x1="${cx - bw}" x2="${cx + bw}" y1="${a.Y(q2)}" y2="${a.Y(q2)}" stroke="${ink}" stroke-width="1.6"/>`;
        g.filter((v) => v < lo || v > hi).forEach((v) => { d += `<path d="M${cx} ${a.Y(v) - 3.5}l3.5 3.5-3.5 3.5-3.5-3.5z" fill="${ink}"/>`; });
      });
      return a.bg + d + a.fg;
    };
    const p4 = (x0, y0, w, h) => {
      const rr = rng(43);
      const stock = prod.map((p) => 900 - 0.7 * p + randn(rr) * 40);
      const abs = prod.map(() => 10 + randn(rr) * 3);
      const cyc = abs.map((v, i) => 40 + 0.9 * v - 0.004 * prod[i] + randn(rr) * 2.5);
      const vars = [dem, prod, stock, abs, cyc];
      const k = vars.length, cs = Math.min((w - 170) / k, (h - 110) / k);
      const L = x0 + 100, T = y0 + 44;
      const col = (v) => (v < 0 ? mix('#f2f2f2', '#3b4cc0', -v) : mix('#f2f2f2', '#b40426', v));
      let d = tx(L + cs * k / 2, y0 + 22, V.s4, 'text-anchor="middle" font-size="13"');
      for (let i = 0; i < k; i++) {
        for (let j = 0; j < k; j++) {
          const v = i === j ? 1 : pearson(vars[i], vars[j]);
          d += `<rect x="${(L + j * cs).toFixed(1)}" y="${(T + i * cs).toFixed(1)}" width="${cs.toFixed(1)}" height="${cs.toFixed(1)}" fill="${col(v)}" stroke="#fff"/>`;
          d += tx(L + j * cs + cs / 2, T + i * cs + cs / 2 + 4, v.toFixed(2), `text-anchor="middle" font-size="10.5" fill="${Math.abs(v) > 0.55 ? '#fff' : '#222'}"`);
        }
        d += tx(L - 6, T + i * cs + cs / 2 + 4, V.vars[i], 'text-anchor="end"');
        const bx = L + i * cs + cs / 2, by = T + k * cs + 10;
        d += tx(bx, by, V.vars[i], `text-anchor="end" transform="rotate(-35 ${bx.toFixed(1)} ${by.toFixed(1)})"`);
      }
      const cbx = L + k * cs + 16, cbh = cs * k;
      d += `<defs><linearGradient id="cbar" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#3b4cc0"/><stop offset=".5" stop-color="#f2f2f2"/><stop offset="1" stop-color="#b40426"/></linearGradient></defs>`;
      d += `<rect x="${cbx}" y="${T}" width="12" height="${cbh.toFixed(1)}" fill="url(#cbar)"/>`;
      [[1, 0], [0, 0.5], [-1, 1]].forEach(([v, f]) => { d += tx(cbx + 16, T + cbh * f + 4, String(v)); });
      return d;
    };
    return figureSVG(V.statsTitle, [p1, p2, p3, p4], two);
  }

  // MySQL Workbench-style ER diagram
  function erSVG(V) {
    const W = 200;
    const pos = { cells: [40, 40], operators: [40, 200], absences: [40, 380], orders: [370, 40], log: [370, 262], products: [700, 40], stock: [700, 262] };
    const colors = { cells: '#4a7ebb', operators: '#4a7ebb', absences: '#c0504d', orders: '#e0892b', log: '#e0892b', products: '#5b9b4a', stock: '#5b9b4a' };
    const box = {};
    let tables = '';
    Object.entries(V.er).forEach(([k, [name, cols]]) => {
      const [x, y] = pos[k];
      const hh = 24 + cols.length * 18 + 6;
      box[k] = { x, y, h: hh, row: (i) => y + 24 + i * 18 + 12 };
      tables += `<g><rect x="${x}" y="${y}" width="${W}" height="${hh}" rx="4" fill="#fff" stroke="#9aa5b1"/>`;
      tables += `<rect x="${x}" y="${y}" width="${W}" height="24" rx="4" fill="${colors[k]}"/><rect x="${x}" y="${y + 12}" width="${W}" height="12" fill="${colors[k]}"/>`;
      tables += tx(x + 10, y + 16.5, name, 'fill="#fff" font-weight="700" font-size="12"');
      cols.forEach(([c, kind], i) => {
        const cy = y + 24 + i * 18 + 13;
        const fill = kind === 'pk' ? '#f2c200' : kind === 'fk' ? '#d9534f' : '#5bc0de';
        tables += `<path d="M${x + 13} ${cy - 9}l4.5 4.5-4.5 4.5-4.5-4.5z" fill="${fill}" stroke="#555" stroke-width=".5"/>`;
        tables += tx(x + 24, cy - 0.5, c + (kind === 'pk' ? '  PK' : kind === 'fk' ? '  FK' : ''), `font-size="11.5"${kind === 'pk' ? ' font-weight="700"' : ''}`);
      });
      tables += '</g>';
    });
    const B = box;
    const curve = (x1, y1, x2, y2) => `M${x1} ${y1} C${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`;
    const links = [
      `M140 ${B.operators.y} L140 ${B.cells.y + B.cells.h}`,
      `M140 ${B.absences.y} L140 ${B.operators.y + B.operators.h}`,
      curve(B.log.x, B.log.row(2), B.operators.x + W, B.operators.row(0)),
      `M470 ${B.log.y} L470 ${B.orders.y + B.orders.h}`,
      curve(B.orders.x + W, B.orders.row(1), B.products.x, B.products.row(0)),
      curve(B.orders.x, B.orders.row(2), B.cells.x + W, B.cells.row(0)),
      `M800 ${B.stock.y} L800 ${B.products.y + B.products.h}`,
    ].map((d) => `<path class="draw" pathLength="1" d="${d}" fill="none" stroke="#5d6b7a" stroke-width="1.4" marker-start="url(#many)" marker-end="url(#one)"/>`).join('');
    return `<svg class="fig-svg er-svg" viewBox="0 0 940 520" font-family="DejaVu Sans, Verdana, sans-serif" fill="#222" role="img" aria-label="${esc(V.erAlt)}">
      <defs>
        <pattern id="erdots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#d3d9e0"/></pattern>
        <marker id="many" viewBox="0 0 12 12" refX="12" refY="6" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M1 6H12M3 6L12 0M3 6L12 12M3 1V11" fill="none" stroke="#5d6b7a" stroke-width="1.3"/></marker>
        <marker id="one" viewBox="0 0 12 12" refX="12" refY="6" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto"><path d="M5 1V11M8 1V11" fill="none" stroke="#5d6b7a" stroke-width="1.3"/></marker>
      </defs>
      <rect width="940" height="520" fill="#f4f6f8"/><rect width="940" height="520" fill="url(#erdots)"/>
      ${links}${tables}
      ${tx(20, 508, V.erNote, 'font-size="11" fill="#6b7785"')}
    </svg>`;
  }

  function figWindow(root, o) {
    const w = el('div', { class: 'fig-win' + (o.mpl ? ' mpl' : ' wb'), role: 'dialog', 'aria-label': o.title });
    w.innerHTML = `<div class="fig-title" data-noskip><span></span><span class="fig-tt">${esc(o.title)}</span><button type="button" class="fig-x" aria-label="${esc(t().xp.close)}">✕</button></div>
      <div class="fig-tools" aria-hidden="true">${o.mpl ? '<i>⌂</i><i>←</i><i>→</i><i>✥</i><i>⌕</i><i>☰</i><i>⎙</i>' : '<i>▢</i><i>⇄</i><i>⌕</i>'}<span>${esc(o.hint)}</span></div>
      <div class="fig-body">${o.svg}</div>`;
    root.append(w);
    document.body.classList.add('fig-open');
    let done;
    const closed = new Promise((res) => { done = res; });
    const close = () => { document.body.classList.remove('fig-open'); if (!w.isConnected) return; w.remove(); done(); };
    $('.fig-x', w).addEventListener('click', close);
    if (!touch) $('.fig-x', w).focus({ preventScroll: true });
    return { el: w, closed, close };
  }

  // The three "programs" the Linux chapter can run (story flow and interactive prompt)
  function vizProgram(name, V) {
    if (name === 'kpi') return { title: 'Figure 1 · faesa_kpis.py', svg: kpiSVG(V, wide.matches), mpl: true };
    if (name === 'stats') return { title: 'Figure 2 · stats.py', svg: statsSVG(V, wide.matches), mpl: true };
    return { title: 'MySQL Workbench · faesa_db.mwb', svg: erSVG(V), mpl: false };
  }

  /* ---------- Generic live prompt (DOS + Linux) ---------- */
  function livePrompt(term, ctx, o) {
    term.cursor.remove();
    const row = el('div', { class: 'ln prompt' });
    const lab = el('span', { class: 'pfx' });
    if (o.prefixHTML) lab.innerHTML = o.prefixHTML; else lab.textContent = o.prefixText;
    const inp = el('input', {
      type: 'text', 'aria-label': o.label, autocomplete: 'off', autocapitalize: 'off',
      autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'go',
    });
    row.append(lab, inp);
    term.out.append(row);
    ctx.setInput(inp);
    if (!touch) inp.focus({ preventScroll: true });

    if (!term.el.dataset.wired) {
      term.el.dataset.wired = '1';
      term.el.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        const i = term.out.querySelector('.prompt input');
        if (i) i.focus({ preventScroll: true });
      });
      if (touch && o.chips) {
        const chips = el('div', { class: 'chips' });
        o.chips.forEach((c) => {
          const b = el('button', { type: 'button', text: c });
          b.addEventListener('click', () => {
            const i = term.out.querySelector('.prompt input');
            if (i) { i.value = c; i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' })); }
          });
          chips.append(b);
        });
        term.el.append(chips);
      }
    }
    term.scroll();

    inp.addEventListener('keydown', async (e) => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      const v = inp.value;
      row.replaceChildren(lab, el('span', { text: (o.prefixHTML ? '' : '') + v }));
      ctx.setInput(null);
      const again = await o.run(v);
      if (again && ctx.alive()) livePrompt(term, ctx, o);
    });
  }

  const SCENES = { power: scenePower, opening: sceneOpening, 1: sceneDOS, 2: sceneW98, 3: sceneXP, 4: sceneVista, 5: sceneLinux, 6: sceneMac };

  /* ---------- 8. Router + HUD ---------- */
  const hud = {
    stage: $('#stage'), ch: $('#hudCh'), mute: $('#mute'), pdf: $('#pdf'),
    hint: $('#hint'), next: $('#nextBtn'), langGroup: $('#langGroup'),
    langBtns: Array.from(document.querySelectorAll('[data-lang]')),
  };
  let cur = null;
  let nextTarget = null;

  function setBusy(b) { hud.hint.hidden = !b; }
  function hideNext() { nextTarget = null; hud.next.hidden = true; hud.next.classList.remove('guide'); }
  function showNext(n) {
    nextTarget = n;
    const c = CH.find((x) => x.id === n);
    hud.next.textContent = t().nextTo(c ? c.name : '');
    hud.next.hidden = false;
    hud.next.classList.add('guide');
    guideToNext(n);
  }

  // A ghost mouse pointer glides to the Next button and clicks it (once per chapter),
  // so it's obvious that's the way forward.
  const guided = new Set();
  const GHOST = '<svg viewBox="0 0 16 24" aria-hidden="true"><path d="M1 1v19l5-5 3.5 7.5 3-1.4L9 13.8h7z" fill="#fff" stroke="#000" stroke-width="1.4" stroke-linejoin="round"/></svg>';
  function guideToNext(n) {
    if (guided.has(n)) return;
    guided.add(n);
    setTimeout(() => { if (nextTarget === n) ghostTo(hud.next, () => nextTarget === n); }, 700);
  }

  function ghostTo(target, valid) {
    if (reduced || !target.animate) return;
    const b = target.getBoundingClientRect();
    if (!b.width) return;
    const g = el('div', { class: 'ghost-cursor', 'aria-hidden': 'true' }, GHOST);
    document.body.append(g);
    const x0 = innerWidth * 0.5, y0 = Math.min(innerHeight * 0.45, b.top - 120);
    const x1 = b.left + b.width * 0.6, y1 = b.top + b.height * 0.55;
    const at = (x, y, k = 1) => `translate(${x}px, ${y}px) scale(${k})`;
    const a = g.animate([
      { transform: at(x0, y0), opacity: 0 },
      { transform: at(x0, y0), opacity: 1, offset: 0.12 },
      { transform: at(x1, y1), opacity: 1, offset: 0.62, easing: 'ease-in' },
      { transform: at(x1, y1, 0.8), opacity: 1, offset: 0.7 },
      { transform: at(x1, y1), opacity: 1, offset: 0.78 },
      { transform: at(x1, y1), opacity: 0 },
    ], { duration: 2600, easing: 'ease-in-out' });
    setTimeout(() => { if (valid()) { target.classList.add('press'); sfx('click'); setTimeout(() => target.classList.remove('press'), 180); } }, 2600 * 0.7);
    a.onfinish = () => g.remove();
  }

  function go(id, opts = {}) {
    if (cur) {
      cur.seq.cancel();
      cur.cleanups.splice(0).forEach((f) => { try { f(); } catch (e) { /* ignore */ } });
    }
    hideNext();
    setBusy(false);
    document.body.classList.remove('fig-open');
    const seq = new Seq(!!opts.instant);
    const label = typeof id === 'number' ? t().chapterLabel(id, CH[id - 1].name) : 'Intro';
    const root = el('section', { class: 'scene', 'aria-label': label });
    hud.stage.replaceChildren(root);
    document.body.dataset.scene = String(id);
    const c = { id, seq, cleanups: [], input: null, esc: null };
    cur = c;
    markCurrent();
    try {
      const url = location.pathname + location.search + (typeof id === 'number' ? '#' + id : '');
      history.replaceState(null, '', url);
    } catch (e) { /* file:// in some browsers */ }

    const ctx = {
      alive: () => cur === c && c.seq.alive,
      busy: (b) => { if (cur === c) setBusy(b); },
      showNext: (n) => { if (cur === c) showNext(n); },
      hideNext: () => { if (cur === c) hideNext(); },
      go: (n, o) => { if (cur === c) go(n, o); },
      sfx: (n) => { if (cur === c) sfx(n); },
      setInput: (i) => { c.input = i; },
      onEsc: (f) => { c.esc = f; },
      onCleanup: (f) => { if (cur !== c) f(); else c.cleanups.push(f); },
      newSeq: () => { c.seq.cancel(); c.seq = new Seq(); return c.seq; },
    };
    const fn = SCENES[id];
    Promise.resolve()
      .then(() => (fn ? fn(root, seq, ctx) : sceneSoon(root, seq, ctx, id)))
      .catch((err) => console.error(err));
  }

  function markCurrent() {
    hud.ch.querySelectorAll('button').forEach((b) => {
      if (cur && String(cur.id) === b.dataset.ch) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
    });
  }

  function renderChapters() {
    hud.ch.replaceChildren();
    CH.forEach((c) => {
      const built = !!SCENES[c.id];
      const label = t().chapterLabel(c.id, c.name) + (built ? '' : ' · ' + t().comingSoon);
      const b = el('button', { type: 'button', 'data-ch': c.id, 'aria-label': label, title: label, disabled: !built },
        `<span class="n">${c.id}</span><span class="s">${c.short}</span>`);
      b.addEventListener('click', () => { unlockAudio(); go(c.id); });
      hud.ch.append(b);
    });
    markCurrent();
  }

  function applyLang() {
    const s = t();
    document.documentElement.lang = lang;
    hud.langBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    hud.langGroup.setAttribute('aria-label', s.langGroup);
    hud.ch.setAttribute('aria-label', s.chapters);
    hud.pdf.href = PDF[lang];
    hud.pdf.setAttribute('download', PDF[lang].split('/').pop());
    hud.pdf.setAttribute('aria-label', s.pdf);
    $('.long', hud.pdf).textContent = s.pdf;
    $('.short', hud.pdf).textContent = s.pdfShort;
    hud.hint.textContent = touch ? s.skipTap : s.skipKey;
    hud.mute.setAttribute('aria-label', muted ? s.unmute : s.mute);
    hud.mute.setAttribute('aria-pressed', String(muted));
    if (nextTarget) showNext(nextTarget);
    renderChapters();
  }

  hud.langBtns.forEach((b) => b.addEventListener('click', () => {
    const l = b.dataset.lang;
    if (l === lang) return;
    lang = l;
    store.set('lang', l);
    applyLang();
    if (!cur) return;
    // Re-render the current scene in the new language, already typed out.
    if (cur.id === 'power' || cur.id === 'opening') go(cur.id);
    else go(cur.id, { instant: true });
  }));

  hud.mute.addEventListener('click', () => {
    muted = !muted;
    store.set('muted', muted ? '1' : '0');
    unlockAudio();
    if (master) master.gain.value = muted ? 0 : 0.9;
    applyLang();
  });

  hud.next.addEventListener('click', () => { if (nextTarget) go(nextTarget); });

  /* ---------- Global easter egg: type "prehistorik" anywhere ---------- */
  let pk = null;
  let pkBuf = '';
  function openPk() {
    if (pk) return;
    const ov = el('div', { class: 'pk-overlay', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Prehistorik' });
    const box = el('div', { class: 'pk-overlay-box crt' });
    ov.append(box);
    document.body.append(ov);
    const q = new Seq();
    const term = makeTerm(box, 'dos-term');
    const close = () => { if (!pk) return; q.cancel(); ov.remove(); pk = null; };
    pk = { close };
    ov.addEventListener('pointerdown', close);
    (async () => {
      term.line('C:\\> cd user\\realtime\\prehistorik');
      term.line(GAME_DIR + '> prehistorik.exe');
      await launchPrehistorik(term, q);
      term.line(t().dos.gabriela, 'hi');
      await q.wait(2600);
      close();
    })();
  }

  /* ---------- 9. Input ---------- */
  const IGNORE = new Set(['Tab', 'Shift', 'CapsLock', 'Control', 'Alt', 'Meta', 'ContextMenu']);

  const bootHash = location.hash;
  function startFromPower() {
    sfx('power');
    const m = bootHash.match(/^#([1-6])$/);
    const target = m && SCENES[+m[1]] ? +m[1] : 'opening';
    go(target);
  }

  document.addEventListener('keydown', (e) => {
    unlockAudio();
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (pk) { if (!IGNORE.has(e.key)) { pk.close(); e.preventDefault(); } return; }
    if (!cur) return;
    if (cur.id === 'power') {
      if (IGNORE.has(e.key) || powerPanel) return;
      if ((e.key === 'Enter' || e.key === ' ') && e.target.closest && e.target.closest('.power-skip')) return;
      e.preventDefault();
      startFromPower();
      return;
    }
    const tgt = e.target;
    if (tgt instanceof HTMLInputElement || tgt instanceof HTMLTextAreaElement) return;
    if (IGNORE.has(e.key)) return;
    if ((e.key === 'Enter' || e.key === ' ') && tgt.closest && tgt.closest('button, a')) return;
    if (e.key === 'Escape' && cur.esc) cur.esc();

    // Idle DOS prompt: send stray typing to it.
    if (cur.input && cur.input.isConnected && e.key.length === 1) {
      cur.input.focus({ preventScroll: true });
      return;
    }
    if (e.key.length === 1) {
      pkBuf = (pkBuf + e.key.toLowerCase()).slice(-11);
      if (pkBuf === 'prehistorik') { pkBuf = ''; openPk(); return; }
    }
    if (e.key === ' ') e.preventDefault();
    cur.seq.skip();
  });

  document.addEventListener('pointerdown', unlockAudio, { capture: true });
  hud.stage.addEventListener('pointerdown', (e) => {
    if (!cur) return;
    if (cur.id === 'power') { if (!powerPanel && !e.target.closest('[data-noskip]')) startFromPower(); return; }
    if (e.target.closest('button, a, input, [data-noskip]')) return;
    cur.seq.skip();
  });

  /* ---------- Boot ---------- */
  applyLang();
  go('power');
})();
