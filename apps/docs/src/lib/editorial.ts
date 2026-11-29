// Texto editorial que los contratos no incluyen: cuándo usar un componente y qué usar en su lugar.
// Indexado por slug. `docs:check` no cubre este archivo; si falta una entrada, la sección se oculta.

export interface Editorial {
  /** Una frase: el trabajo que hace el componente. */
  use: string;
  /** Cuándo otro componente es mejor opción: `[slug, motivo]`. */
  instead?: [string, string][];
  /** Reglas de contenido y de uso, cortas para poder escanearlas. */
  rules?: string[];
}

export const editorial: Record<string, Editorial> = {
  'number-input': {
    use: 'Pide un número exacto que se puede ajustar paso a paso.',
    instead: [['slider', 'importa más la posición dentro de un rango que la cifra exacta.'], ['input', 'es un código o un teléfono, no una cantidad.']],
    rules: ['Fija `min`, `max` y `step` cuando existan.', 'El valor vacío es `null`, no cero.'],
  },
  'password-input': {
    use: 'Pide una contraseña y permite mostrarla para revisarla.',
    instead: [['otp-input', 'se escribe un código de un solo uso.']],
    rules: ['Indica `autocomplete` (`current-password` o `new-password`).', 'No bloquees pegar.'],
  },
  'otp-input': {
    use: 'Recoge un código corto de un solo uso, un carácter por casilla.',
    instead: [['input', 'la longitud no es fija.']],
    rules: ['Da un nombre accesible al grupo.', 'No envíes el formulario sin dejar corregir.'],
  },
  'input-group': {
    use: 'Une un control con un prefijo, un sufijo o un botón.',
    instead: [['input', 'basta un icono dentro del campo (`leading`/`trailing`).']],
    rules: ['El texto del complemento no sustituye a la etiqueta del campo.'],
  },
  fieldset: {
    use: 'Agrupa campos relacionados bajo un mismo título nativo.',
    instead: [['field', 'es un solo control.']],
    rules: ['Usa un `legend` corto. `disabled` desactiva todo el grupo.'],
  },
  listbox: {
    use: 'Muestra opciones siempre visibles para elegir una o varias.',
    instead: [['select', 'el espacio es escaso.'], ['radio-group', 'son pocas opciones y solo se elige una.']],
    rules: ['Da un nombre accesible a la lista.'],
  },
  'multi-select': {
    use: 'Elige varias opciones desde un campo compacto.',
    instead: [['listbox', 'las opciones deben estar siempre visibles.'], ['combobox', 'hay que filtrar una lista larga para elegir una.']],
    rules: ['El panel se abre en la capa superior del navegador: ningún contenedor lo recorta.'],
  },
  calendar: {
    use: 'Elige un día viendo el mes completo.',
    instead: [['date-picker', 'forma parte de un formulario y el espacio es escaso.']],
    rules: ['Las fechas son texto ISO `yyyy-mm-dd`.', 'Pasa `locale` para traducir meses y días.'],
  },
  'date-picker': {
    use: 'Campo de formulario que muestra una fecha y abre un calendario.',
    instead: [['calendar', 'el calendario debe estar siempre visible.'], ['input', 'la fecha es lejana y conocida, como un nacimiento.']],
    rules: ['Limita con `min` y `max`.', 'El panel se abre en la capa superior del navegador: ningún contenedor lo recorta.'],
  },
  'file-upload': {
    use: 'Elige o suelta archivos y revisa la lista antes de enviarla.',
    instead: [['drop-zone', 'solo quieres la zona animada, sin validación.']],
    rules: ['No sube nada: envía el formulario o sube los archivos tú.', 'Valida también en el servidor.'],
  },
  tree: {
    use: 'Navega y selecciona en una jerarquía con ramas que se abren.',
    instead: [['accordion', 'hay un solo nivel con contenido dentro.'], ['list', 'no hay jerarquía.']],
    rules: ['Da un nombre accesible al árbol.', 'Mantén etiquetas cortas y únicas.'],
  },
  'meter-group': {
    use: 'Reparte un total en partes dentro de una sola barra con leyenda.',
    instead: [['progress', 'mides el avance de una tarea.']],
    rules: ['No dependas del color: la leyenda lleva los datos.', 'Pocas categorías, como mucho cinco.'],
  },
  'avatar-group': {
    use: 'Resume quién participa con avatares superpuestos.',
    instead: [['avatar', 'es una sola persona.'], ['list', 'hay que ver o actuar sobre cada una.']],
    rules: ['Usa `max` para acotar y nombra el grupo.'],
  },
  toolbar: {
    use: 'Agrupa controles frecuentes con una sola parada de tabulación.',
    instead: [['button-group', 'son pocos botones relacionados.']],
    rules: ['Da un nombre accesible. Úsala a partir de tres controles.'],
  },
  splitter: {
    use: 'Reparte el espacio entre dos paneles que la persona puede redimensionar.',
    instead: [['grid', 'la proporción es fija.']],
    rules: ['Fija `min` y `max` para que ningún panel desaparezca.'],
  },
  'scroll-top': {
    use: 'Ofrece volver arriba cuando la página ya se ha desplazado.',
    rules: ['Úsalo solo en contenidos largos.', 'No tapes controles con él.'],
  },
  'context-menu': {
    use: 'Ofrece acciones sobre un elemento al hacer clic derecho o pulsación larga.',
    instead: [['dropdown-menu', 'las acciones deben descubrirse con un botón visible.']],
    rules: ['Nunca sea el único camino a una acción.'],
  },
  accordion: {
    use: 'Apila secciones de contenido relacionado para que cada persona despliegue solo lo que necesita.',
    instead: [['tabs', 'las secciones son pares y una debe estar siempre visible.']],
    rules: ['Mantén las etiquetas del disparador cortas y distintas.', 'No ocultes contenido que haya que comparar.'],
  },
  alert: {
    use: 'Muestra un mensaje que permanece en el flujo de la página y está ligado a su entorno.',
    instead: [['toast', 'el mensaje es temporal y no depende de un lugar de la página.']],
    rules: ['Di qué ocurrió y qué hacer a continuación.', 'Usa el tono que corresponde a la gravedad, no al gusto cromático.'],
  },
  'alert-dialog': {
    use: 'Interrumpe para confirmar una acción destructiva o irreversible.',
    instead: [['dialog', 'no hay una decisión arriesgada que confirmar.']],
    rules: ['Nombra la acción en el botón de confirmar («Eliminar», no «Aceptar»).', 'Pon la opción segura como primer foco.'],
  },
  'aspect-ratio': {
    use: 'Reserva una caja con proporción fija para medios o vistas previas.',
    rules: ['Úsalo para evitar saltos de layout mientras cargan las imágenes.'],
  },
  avatar: {
    use: 'Representa a una persona o entidad con una imagen, o con iniciales como alternativa.',
    rules: ['Indica siempre un nombre para que las iniciales y el nombre accesible sean correctos.'],
  },
  badge: {
    use: 'Etiqueta un estado o un recuento junto a otro contenido.',
    instead: [['button', 'el elemento es interactivo.']],
    rules: ['Una o dos palabras. No dependas solo del color para transmitir significado.'],
  },
  breadcrumbs: {
    use: 'Muestra dónde está la página actual dentro de una jerarquía y permite subir de nivel.',
    instead: [['tabs', 'cambias de vista dentro del mismo nivel.']],
    rules: ['Marca el último elemento como actual. No repitas el título de la página como enlace.'],
  },
  button: {
    use: 'Dispara una acción en el contexto actual.',
    instead: [
      ['link', 'la acción navega a otra página.'],
      ['icon-button', 'el control es un icono sin etiqueta visible.'],
    ],
    rules: ['Empieza con un verbo. Un solo botón primario por vista.', 'Usa `loading` en lugar de cambiar la etiqueta.'],
  },
  'button-group': {
    use: 'Agrupa botones relacionados para que se lean y dimensionen como un solo control.',
    rules: ['Dale un nombre accesible al grupo cuando sus botones sean interruptores.'],
  },
  card: {
    use: 'Contiene una pieza autónoma de contenido relacionado y sus acciones.',
    rules: ['No anides tarjetas. Una acción principal por tarjeta.'],
  },
  checkbox: {
    use: 'Permite activar o desactivar una o varias opciones, o aceptar algo.',
    instead: [
      ['switch', 'el cambio surte efecto de inmediato.'],
      ['radio-group', 'solo se puede elegir exactamente una opción.'],
    ],
    rules: ['La etiqueta enuncia la opción en positivo. Usa el estado indeterminado solo en selecciones padre.'],
  },
  combobox: {
    use: 'Elige de una lista larga mientras se escribe para filtrarla.',
    instead: [['select', 'la lista es corta y no hace falta filtrar.']],
    rules: ['Define siempre una etiqueta. Muestra un estado vacío claro cuando nada coincide.'],
  },
  container: {
    use: 'Limita el ancho del contenido y añade márgenes de página.',
    rules: ['Usa el tamaño más estrecho que mantenga las líneas legibles.'],
  },
  dialog: {
    use: 'Centra la atención en una tarea o contenido que necesita su propio espacio.',
    instead: [
      ['popover', 'el contenido es pequeño y depende de su disparador.'],
      ['alert-dialog', 'la persona debe confirmar una acción arriesgada.'],
    ],
    rules: ['Incluye siempre un título. Ofrece una forma visible de cerrar.'],
  },
  divider: {
    use: 'Separa grupos de contenido de forma visual y semántica.',
    rules: ['Prefiere primero el espaciado; añade un divisor solo cuando la agrupación no sea clara.'],
  },
  drawer: {
    use: 'Abre un panel lateral para una tarea secundaria sin perder de vista la página.',
    instead: [['dialog', 'la tarea es corta y requiere toda la atención.']],
    rules: ['Incluye siempre un título y una forma visible de cerrar.', 'En pantallas estrechas, prefiere `side="bottom"`.'],
  },
  rating: {
    use: 'Recoge o muestra una valoración en una escala corta.',
    instead: [['slider', 'la escala es continua o tiene muchos puntos.']],
    rules: ['Dale un nombre accesible que diga qué se valora. Usa `readOnly` para promedios enteros.'],
  },
  'segmented-control': {
    use: 'Elige entre dos y cinco opciones cortas que deben verse a la vez.',
    instead: [
      ['tabs', 'cada opción muestra un panel de contenido propio.'],
      ['select', 'hay más de cinco opciones.'],
    ],
    rules: ['Etiquetas de una palabra. Siempre debe haber una opción elegida.'],
  },
  stepper: {
    use: 'Indica en qué paso de un proceso ordenado está la persona y cuántos quedan.',
    instead: [['progress', 'solo importa el porcentaje completado.']],
    rules: ['Entre tres y seis pasos, con títulos cortos. En móvil usa la orientación vertical.'],
  },
  tag: {
    use: 'Representa un atributo o filtro aplicado que la persona puede quitar.',
    instead: [['badge', 'solo indica un estado o un recuento.']],
    rules: ['Di qué se quita en `removeLabel`. No dependas solo del color.'],
  },
  timeline: {
    use: 'Cuenta una secuencia de sucesos en orden, como un historial de actividad.',
    instead: [['stepper', 'son pasos que la persona todavía tiene que completar.']],
    rules: ['Mantén un solo orden (normalmente lo más reciente arriba).'],
  },
  'dropdown-menu': {
    use: 'Ofrece una lista de acciones desde un único disparador.',
    instead: [['select', 'la elección fija un valor en un formulario.']],
    rules: ['Los elementos son acciones, no navegación. Pon los destructivos al final.'],
  },
  'empty-state': {
    use: 'Explica por qué no hay nada que mostrar y qué hacer al respecto.',
    rules: ['Di qué falta y ofrece el siguiente paso.'],
  },
  field: {
    use: 'Conecta una etiqueta, una descripción y un error con un control de formulario.',
    rules: ['Todo control necesita etiqueta. Redacta los errores como cómo corregirlos, no solo qué falló.'],
  },
  grid: {
    use: 'Distribuye elementos en columnas iguales.',
    instead: [['stack', 'los elementos fluyen en una sola fila o columna.']],
  },
  'icon-button': {
    use: 'Dispara una acción con un icono cuando falta espacio.',
    instead: [['button', 'una etiqueta de texto cabe y aclara la acción.']],
    rules: ['`label` es obligatorio: es el nombre accesible.'],
  },
  input: {
    use: 'Recoge una línea de texto libre.',
    instead: [['textarea', 'la respuesta necesita varias líneas.']],
    rules: ['Combínalo con un Field. Un placeholder no es una etiqueta.'],
  },
  link: {
    use: 'Navega a otra página o lugar.',
    instead: [['button', 'la acción cambia algo en el mismo sitio.']],
    rules: ['Haz que el texto describa el destino. Marca los enlaces externos.'],
  },
  list: {
    use: 'Presenta una serie de elementos relacionados.',
    instead: [['table', 'cada elemento tiene varios atributos que comparar.']],
  },
  'native-select': {
    use: 'Elige una opción con el control de la plataforma.',
    instead: [['select', 'necesitas un renderizado de opciones personalizado o búsqueda.']],
    rules: ['Ideal en dispositivos táctiles y para listas cortas y sencillas.'],
  },
  pagination: {
    use: 'Recorre por páginas un conjunto grande de resultados.',
    rules: ['Dale un nombre accesible. Mantén predecible el tamaño de página.'],
  },
  popover: {
    use: 'Muestra contenido no modal anclado a su disparador.',
    instead: [
      ['tooltip', 'el contenido es una pista corta y no interactiva.'],
      ['dialog', 'la tarea requiere todo el foco de la pantalla.'],
    ],
  },
  progress: {
    use: 'Muestra cuánto ha avanzado una operación de duración conocida o desconocida.',
    instead: [['spinner', 'solo necesitas indicar que algo está cargando.']],
    rules: ['Define siempre una etiqueta accesible de lo que avanza.'],
  },
  'radio-group': {
    use: 'Elige exactamente una opción de una lista corta.',
    instead: [
      ['select', 'hay más de unas seis opciones.'],
      ['checkbox', 'se pueden elegir varias opciones.'],
    ],
  },
  select: {
    use: 'Elige un valor de una lista de opciones.',
    instead: [
      ['radio-group', 'hay pocas opciones y conviene verlas todas.'],
      ['combobox', 'la lista es larga y se debe poder buscar.'],
    ],
  },
  skeleton: {
    use: 'Mantiene la forma del contenido que todavía está cargando.',
    rules: ['Iguala el tamaño del contenido real para evitar saltos de layout.'],
  },
  slider: {
    use: 'Elige un número dentro de un rango arrastrando.',
    rules: ['Muestra el valor actual. Ofrece un campo cuando importe la precisión.'],
  },
  spinner: {
    use: 'Indica que algo breve está cargando.',
    instead: [['progress', 'se conoce la duración o la cantidad.']],
  },
  stack: {
    use: 'Espacia elementos de forma uniforme en una sola fila o columna.',
    instead: [['grid', 'necesitas una estructura de columnas.']],
  },
  switch: {
    use: 'Activa o desactiva un ajuste con efecto inmediato.',
    instead: [['checkbox', 'el cambio se aplica después, al enviar.']],
    rules: ['La etiqueta nombra el ajuste, no el estado.'],
  },
  table: {
    use: 'Compara datos estructurados entre filas y columnas.',
    instead: [['list', 'los elementos tienen un único atributo.']],
    rules: ['Añade siempre un título (caption). Alinea los números a la derecha.'],
  },
  reveal: {
    use: 'Presenta un bloque, o sus hijos en cascada, cuando entra en pantalla.',
    rules: ['Úsalo en contenido que se ve pocas veces, no en listas de trabajo diario.', 'No anides revelados.'],
  },
  'text-reveal': {
    use: 'Hace llegar un titular palabra a palabra.',
    instead: [['reveal', 'no es un titular corto.']],
    rules: ['Una vez por vista y en frases cortas.'],
  },
  'count-up': {
    use: 'Cuenta hasta una cifra para mostrar que ha llegado o que ha cambiado.',
    rules: ['Indica `locale` si la página se renderiza en servidor.', 'No lo uses en tablas ni en cifras que se comparan.'],
  },
  'spotlight-card': {
    use: 'Destaca una superficie con una luz que sigue al puntero.',
    instead: [['card', 'hay muchas tarjetas o la pantalla es de trabajo.']],
    rules: ['El efecto es decorativo: nada puede depender de él.'],
  },
  'hold-button': {
    use: 'Confirma una acción delicada manteniendo pulsado.',
    instead: [
      ['alert-dialog', 'hay que explicar las consecuencias antes de confirmar.'],
      ['button', 'la acción se puede deshacer.'],
    ],
    rules: ['Di en la etiqueta que hay que mantener pulsado.'],
  },
  "highlight": {
    use: "Marca unas palabras con un trazo que se dibuja al entrar en pantalla.",
    rules: ["Una marca por frase: si todo destaca, nada destaca."],
  },
  "shimmer-text": {
    use: "Indica que algo se está preparando con un brillo que recorre el texto.",
    instead: [["spinner","no hay una frase que mostrar."]],
    rules: ["Quítalo en cuanto termine la espera."],
  },
  "text-swap": {
    use: "Alterna varias palabras en un mismo hueco de una frase.",
    rules: ["Tres o cuatro palabras. Se detiene al pasar el cursor y con movimiento reducido."],
  },
  "typewriter": {
    use: "Escribe una frase carácter a carácter.",
    instead: [["text-reveal","es un titular."]],
    rules: ["Frases cortas y una sola vez por vista."],
  },
  "scramble-text": {
    use: "Descifra un texto corto hasta su forma final.",
    rules: ["Solo en etiquetas cortas y en contextos expresivos."],
  },
  "marquee": {
    use: "Recorre en bucle una tira de elementos secundarios, con botón de pausa.",
    rules: ["No pongas en él nada que haya que leer o pulsar a tiempo."],
  },
  "magnetic": {
    use: "Hace que un control se incline hacia el puntero.",
    rules: ["Reservado a una llamada a la acción aislada, no a barras de herramientas."],
  },
  "compare-slider": {
    use: "Compara dos estados del mismo objeto moviendo una frontera.",
    rules: ["Ambos lados deben ocupar el mismo espacio."],
  },
  "flip-card": {
    use: "Muestra dos caras de una misma ficha.",
    rules: ["La cara trasera complementa: lo imprescindible va delante."],
  },
  "veil": {
    use: "Mantiene un contenido velado hasta que se pide verlo.",
    rules: ["Es un efecto visual, no protege datos: no lo uses para secretos."],
  },
  "glide-nav": {
    use: "Elige entre pocas vistas con un resaltado que viaja hasta la elegida.",
    instead: [["tabs","cada opción tiene un panel de contenido propio."]],
    rules: ["Con teclado el cambio es instantáneo, a propósito."],
  },
  "dock": {
    use: "Agrupa herramientas que crecen bajo el puntero.",
    rules: ["De tres a siete herramientas, cada una con nombre."],
  },
  "card-stack": {
    use: "Apila avisos en una sola ficha y los despliega cuando se necesitan.",
    instead: [["list","todos deben leerse siempre."]],
    rules: ["Pon primero el más reciente."],
  },
  "morph-island": {
    use: "Una píldora que se convierte en panel sin cambiar de sitio.",
    instead: [["popover","el contenido debe flotar sobre la página."]],
    rules: ["Contenido breve: es una ampliación, no una pantalla."],
  },
  "orbit-menu": {
    use: "Despliega unas pocas acciones alrededor de un botón.",
    instead: [["dropdown-menu","hay más de seis acciones o necesitan texto."]],
    rules: ["Entre tres y seis acciones. Deja espacio libre alrededor."],
  },
  "sortable-list": {
    use: "Reordena elementos arrastrando o con botones; cada uno se desliza a su sitio.",
    rules: ["Guarda el nuevo orden al recibir `reorder`."],
  },
  "status-button": {
    use: "Un botón que cuenta en qué estado está su acción.",
    instead: [["button","basta con mostrar `loading`."]],
    rules: ["Vuelve a `idle` unos segundos después de terminar."],
  },
  "tactile-button": {
    use: "Un botón con relieve que se hunde de verdad al pulsarlo.",
    instead: [["button","la pantalla es de trabajo y hay muchos botones."]],
    rules: ["Una sola tecla destacada por vista."],
  },
  "odometer": {
    use: "Hace rodar cada cifra hasta el nuevo número.",
    instead: [["count-up","prefieres ver el número contar."]],
    rules: ["Indica `locale` si la página se renderiza en servidor."],
  },
  "wavy-text": {
    use: "Una ola recorre las letras de una frase corta.",
    rules: ["Solo para frases cortas y momentos informales."],
  },
  "loader": {
    use: "Indica una espera sin duración conocida con puntos, barras o una órbita.",
    instead: [["progress","conoces el porcentaje."],["skeleton","conoces la forma del contenido."]],
    rules: ["Dale un nombre que diga qué se espera."],
  },
  "border-beam": {
    use: "Una luz recorre el borde de una superficie para señalarla.",
    rules: ["Una por pantalla: si hay varias, ninguna destaca."],
  },
  "foil": {
    use: "Una superficie iridiscente que cambia con el puntero.",
    rules: ["Decorativa: reserva el efecto para piezas especiales."],
  },
  "signature": {
    use: "Un trazo SVG que se dibuja a sí mismo.",
    rules: ["Usa un solo trazo continuo y descríbelo en `label`."],
  },
  "progress-ring": {
    use: "Muestra un porcentaje como un anillo que se rellena.",
    instead: [["progress","hay espacio para una barra."]],
    rules: ["Para una sola cifra destacada."],
  },
  "burst": {
    use: "Lanza unas partículas al pulsar su contenido.",
    rules: ["Para logros poco frecuentes. Mete dentro un botón."],
  },
  "knob": {
    use: "Ajusta un valor girando un mando que encaja en cada muesca.",
    instead: [["slider","la precisión importa más que el carácter."]],
    rules: ["Se arrastra en vertical y se maneja con las flechas."],
  },
  "swap-grid": {
    use: "Reorganiza un panel intercambiando dos piezas, arrastrando o eligiéndolas.",
    instead: [["sortable-list","el orden es una lista y hay que insertar entre elementos."]],
    rules: ["Piezas del mismo tamaño y fáciles de reconocer."],
  },
  "stacking-cards": {
    use: "Cuenta pasos en orden mientras las tarjetas se apilan al desplazar.",
    instead: [["card-deck","se pasa de tarjeta con un gesto, sin desplazamiento."]],
    rules: ["Pocas tarjetas, cada una con una sola idea."],
  },
  "expanding-cards": {
    use: "Abre el detalle de una tarjeta sin salir del lugar.",
    instead: [["dialog","la tarea necesita interrumpir toda la página."]],
    rules: ["El detalle debe caber sin apenas desplazamiento."],
  },
  "accordion-gallery": {
    use: "Muestra pocas opciones visuales y amplía la elegida.",
    instead: [["tabs","el contenido es largo o textual."]],
    rules: ["De tres a cinco paneles."],
  },
  "split-flap": {
    use: "Presenta un texto corto que cambia, como un panel de salidas.",
    instead: [["text-swap","solo hay que sustituir una palabra con discreción."]],
    rules: ["Textos cortos, sin tildes: letras y números."],
  },
  "beam-link": {
    use: "Ilustra que varias fuentes alimentan un mismo destino.",
    instead: [["timeline","importa el orden en el tiempo."]],
    rules: ["Etiquetas de una o dos palabras."],
  },
  "layer-reveal": {
    use: "Explica cómo se relacionan unas piezas separándolas en capas.",
    instead: [["card-stack","son avisos que hay que leer."]],
    rules: ["De tres a cuatro capas."],
  },
  "prism-views": {
    use: "Gira entre pocas vistas de un mismo conjunto de datos.",
    instead: [["tabs","el contenido es largo o textual."]],
    rules: ["De tres a cuatro vistas, con textos breves."],
  },
  "tide-menu": {
    use: "Cambia de herramienta enseñando junto a ella su contexto.",
    instead: [["segmented-control","solo hay que elegir una opción."]],
    rules: ["De tres a cinco herramientas con icono."],
  },
  "approval-stamp": {
    use: "Cierra una revisión con una marca visible.",
    instead: [["status-button","la acción tarda y hay que mostrar su estado."]],
    rules: ["Etiqueta de sello de una palabra."],
  },
  "depth-trail": {
    use: "Recorre niveles dejando a la vista de dónde vienes.",
    instead: [["breadcrumbs","basta con enlaces a los niveles superiores."]],
    rules: ["Pocos niveles, con un título cada uno."],
  },
  "transfer-bridge": {
    use: "Lleva piezas elegidas a un destino y muestra el recorrido.",
    instead: [["sortable-list","lo que importa es el orden."]],
    rules: ["Iconos distinguibles; el nombre se anuncia aparte."],
  },
  "process-ring": {
    use: "Avanza por etapas manteniendo el objetivo en el centro.",
    instead: [["stepper","cada etapa tiene un formulario o texto largo."]],
    rules: ["De tres a seis etapas, de una palabra."],
  },
  "magnifier": {
    use: "Amplía un detalle sin cambiar la escala del conjunto.",
    instead: [["compare-slider","hay que comparar dos estados."]],
    rules: ["El contenido debe entenderse también sin la lente."],
  },
  "gather-select": {
    use: "Reúne varias piezas y acerca las acciones a la selección.",
    instead: [["checkbox","la selección forma parte de un formulario."]],
    rules: ["La acción necesita al menos dos piezas."],
  },
  "stage-detail": {
    use: "Enseña una ficha sin perder de vista las demás.",
    instead: [["expanding-cards","el detalle debe ocupar todo el espacio."]],
    rules: ["Tres o cuatro fichas."],
  },
  "booking-flow": {
    use: "Reserva día y hora en una sola superficie.",
    instead: [["stepper","la reserva pide más datos."]],
    rules: ["Pocos días y pocas horas visibles."],
  },
  "crossing-list": {
    use: "Pasa tareas entre dos estados sin perder de vista cuál es cuál.",
    instead: [["checkbox","la tarea no necesita cambiar de sitio."]],
    rules: ["Nombres de una o dos palabras."],
  },
  "quantity-stack": {
    use: "Elige cuántas unidades se quieren y resume el total.",
    instead: [["slider","el valor es continuo."]],
    rules: ["Un solo producto por pieza."],
  },
  "carousel": {
    use: "Recorre fichas deslizando, con flechas o con puntos.",
    instead: [["grid","hay que verlas todas a la vez."]],
    rules: ["Lo importante, en la primera ficha."],
  },
  "coverflow": {
    use: "Hojea portadas en profundidad con la elegida de frente.",
    instead: [["carousel","cada ficha tiene texto que leer."]],
    rules: ["Cinco portadas o más."],
  },
  "progress-carousel": {
    use: "Presenta destacados que avanzan solos y muestran cuánto queda.",
    instead: [["carousel","la persona debe marcar el ritmo."]],
    rules: ["Tres o cuatro destacados con títulos cortos."],
  },
  "thumbnail-carousel": {
    use: "Una galería con miniaturas para saltar a cualquier imagen.",
    instead: [["carousel","no hace falta saltar entre fichas."]],
    rules: ["Miniaturas que se distingan entre sí."],
  },
  "card-deck": {
    use: "Recorre un mazo de tarjetas arrastrando la de arriba hasta el fondo.",
    instead: [["card-stack","hay que ver todos los avisos a la vez."]],
    rules: ["Una idea por tarjeta, con título corto."],
  },
  "card-fan": {
    use: "Presenta pocas opciones como una mano de cartas.",
    instead: [["radio-group","es un formulario."]],
    rules: ["De tres a cinco cartas."],
  },
  "drop-zone": {
    use: "Un destino para archivos que reacciona cuando algo se acerca.",
    rules: ["Debe poder usarse también sin arrastrar: al pulsar abre el selector."],
  },
  "scroll-fade": {
    use: "Una zona con desplazamiento cuyos bordes se difuminan mientras quede contenido.",
    rules: ["Nombra la región con `label`."],
  },
  "receipt": {
    use: "Un resguardo que sale de su ranura para confirmar una operación.",
    instead: [["alert","basta con un mensaje."]],
    rules: ["Ábrelo cuando la operación haya terminado."],
  },
  "text-repel": {
    use: "Las letras se apartan del puntero.",
    rules: ["Solo en titulares decorativos."],
  },
  "weight-wave": {
    use: "El grosor de cada letra sigue al puntero.",
    rules: ["Necesita una fuente variable para verse suave."],
  },
  "roll-text": {
    use: "Las letras ruedan al pasar por encima de un enlace o botón.",
    rules: ["Una o dos palabras."],
  },
  "pointer-trail": {
    use: "Deja un rastro de marcas detrás del puntero.",
    rules: ["Decorativo: en portadas, nunca sobre controles."],
  },
  "logo-carousel": {
    use: "Unas pocas casillas se turnan para mostrar muchos nombres.",
    instead: [["marquee","prefieres un desplazamiento continuo."]],
    rules: ["Se detiene al pasar el cursor."],
  },
  "preloader": {
    use: "Un telón que cuenta la carga y se levanta al terminar.",
    instead: [["loader","no conoces el porcentaje."]],
    rules: ["Solo si la espera es real; nunca la inventes."],
  },
  "flip-grid": {
    use: "Filtra una cuadrícula y lleva cada pieza a su nuevo sitio.",
    rules: ["Pocos filtros y piezas pequeñas."],
  },
  "floating-menu": {
    use: "Un botón que se despliega en una ficha de opciones.",
    instead: [["dropdown-menu","necesitas el patrón de menú completo."]],
    rules: ["Hasta seis opciones."],
  },
  "underlay-nav": {
    use: "La página se aparta para mostrar la navegación que hay debajo.",
    instead: [["drawer","el menú debe cubrir la página."]],
    rules: ["Para la navegación principal de pantallas pequeñas."],
  },
  "slideshow": {
    use: "Pasa fichas de una en una con una cortinilla.",
    instead: [["tabs","cada ficha tiene un nombre que conviene ver."]],
    rules: ["No avanza sola: manda la persona."],
  },
  "split-reveal": {
    use: "Una cubierta que se parte en dos para descubrir un contenido.",
    rules: ["Para una revelación puntual, como un lanzamiento."],
  },
  "pixel-reveal": {
    use: "Descubre un contenido bloque a bloque al entrar en pantalla.",
    instead: [["reveal","quieres algo discreto."]],
    rules: ["Una vez por vista."],
  },
  "radial-gallery": {
    use: "Una rueda que lleva la pieza elegida arriba.",
    rules: ["De cuatro a ocho piezas."],
  },
  tabs: {
    use: 'Cambia entre vistas pares del mismo contexto.',
    instead: [['accordion', 'puede interesar tener varias secciones abiertas a la vez.']],
    rules: ['Etiquetas de una o dos palabras. No anides pestañas.'],
  },
  textarea: {
    use: 'Recoge texto libre de varias líneas.',
    instead: [['input', 'basta con una sola línea.']],
  },
  toast: {
    use: 'Confirma un resultado brevemente sin interrumpir.',
    instead: [['alert', 'el mensaje debe permanecer hasta que se actúe.']],
    rules: ['No pongas en un toast la única copia de información importante.'],
  },
  'toggle-button': {
    use: 'Activa o desactiva un estado desde un botón, como negrita o silenciar.',
    instead: [['switch', 'es un ajuste de un formulario.']],
  },
  tooltip: {
    use: 'Nombra o describe brevemente un control al pasar el cursor o enfocarlo.',
    instead: [['popover', 'el contenido es interactivo o más largo.']],
    rules: ['Nunca escondas información esencial en un tooltip.'],
  },
  'visually-hidden': {
    use: 'Aporta texto para tecnologías de apoyo sin mostrarlo.',
    rules: ['Úsalo para nombrar controles solo con icono y dar contexto a enlaces repetidos.'],
  },
};
