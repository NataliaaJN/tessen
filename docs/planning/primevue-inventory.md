# Inventario PrimeVue frente a Tessen

Fecha: 2026-11-29. PrimeVue se usa solo como referencia funcional: no se ha copiado código.

**Fuente.** `primevue.dev` no se pudo abrir desde las herramientas de la sesión, así que el catálogo
sale del menú del repositorio público `primefaces/primevue` (`apps/showcase/assets/menu/menu.json`,
rama `master`, último push 2026-09-24). Ese repositorio es MIT y anuncia que ya solo recibe
correcciones de seguridad: el desarrollo continúa en PrimeUI. Las novedades posteriores a esa
fecha no están recogidas.

Leyenda: **Ya estaba** (Tessen tenía equivalente), **Nuevo** (añadido en este cambio),
**Pendiente** (tiene sentido, no se ha hecho), **Descartado**.

## Formularios

| PrimeVue | Tessen | Estado y motivo |
| --- | --- | --- |
| AutoComplete | Combobox | Ya estaba (sin sugerencias asíncronas) |
| CascadeSelect | | Descartado: caso minoritario, Select o Tree lo cubren |
| Checkbox | Checkbox | Ya estaba |
| ColorPicker | | Pendiente: `input type="color"` cubre lo básico; uno propio es un trabajo aparte |
| DatePicker | Calendar, DatePicker | **Nuevo**. Sin rangos, hora ni selector de mes y año |
| Editor | | Descartado: exige un motor de texto enriquecido de terceros |
| FloatLabel, IftaLabel | Field | Descartado: variantes visuales de la etiqueta |
| IconField | Input (`leading`, `trailing`) | Ya estaba |
| InputGroup | InputGroup | **Nuevo** |
| InputMask | | Pendiente: requiere definir formatos y comportamiento con IME |
| InputNumber | NumberInput | **Nuevo**. Sin formato de moneda ni separadores de millar |
| InputOtp | OtpInput | **Nuevo** |
| InputText | Input | Ya estaba |
| KeyFilter | | Descartado: filtrar teclas perjudica la accesibilidad; `inputmode` y `pattern` bastan |
| Knob | Knob | Ya estaba |
| Listbox | Listbox | **Nuevo**. Sin filtro ni grupos |
| MultiSelect | MultiSelect | **Nuevo**. Sin filtro ni grupos |
| Password | PasswordInput | **Nuevo**. Sin medidor de fortaleza |
| RadioButton | RadioGroup | Ya estaba |
| Rating | Rating | Ya estaba |
| Select | Select, NativeSelect | Ya estaba |
| SelectButton | SegmentedControl | Ya estaba |
| Slider | Slider | Ya estaba (sin rango de dos manejadores) |
| Textarea | Textarea | Ya estaba |
| ToggleButton | ToggleButton | Ya estaba |
| ToggleSwitch | Switch | Ya estaba |
| TreeSelect | | Pendiente: se puede componer sobre Tree |

## Botones, datos y paneles

| PrimeVue | Tessen | Estado y motivo |
| --- | --- | --- |
| Button | Button, IconButton, ButtonGroup | Ya estaba |
| SpeedDial | FloatingMenu, OrbitMenu | Ya estaba |
| SplitButton | ButtonGroup + DropdownMenu | Descartado: es composición |
| DataTable | Table | Pendiente: ordenar, filtrar y seleccionar merece su propio diseño |
| DataView | Grid, List, Pagination | Descartado: es composición |
| OrderList | SortableList | Ya estaba |
| OrganizationChart | | Descartado: caso muy específico |
| Paginator | Pagination | Ya estaba |
| PickList | TransferBridge | Pendiente: falta una variante de formulario |
| Timeline | Timeline | Ya estaba |
| Tree | Tree | **Nuevo**. Selección simple, sin casillas ni carga diferida |
| TreeTable | | Pendiente: depende de DataTable |
| VirtualScroller | | Pendiente: útil junto con DataTable y listas largas |
| Accordion | Accordion | Ya estaba |
| Card, Panel | Card, Accordion | Ya estaba |
| DeferredContent | Reveal | Descartado: la carga diferida es nativa o del framework |
| Divider | Divider | Ya estaba |
| Fieldset | Fieldset | **Nuevo** |
| ScrollPanel | ScrollFade | Descartado: mejor la barra de desplazamiento nativa |
| Splitter | Splitter | **Nuevo**. Dos paneles; se anidan para más |
| Stepper | Stepper | Ya estaba |
| Tabs | Tabs | Ya estaba |
| Toolbar | Toolbar | **Nuevo** |

## Superposiciones, menús, archivos y mensajes

| PrimeVue | Tessen | Estado y motivo |
| --- | --- | --- |
| Dialog, Drawer, Popover, Tooltip | Mismos nombres | Ya estaba |
| ConfirmDialog | AlertDialog | Ya estaba |
| ConfirmPopup | Popover | Descartado: es composición |
| DynamicDialog | | Descartado: API imperativa; el estado declarativo lo cubre |
| FileUpload | FileUpload, DropZone | **Nuevo**. Elige y valida; no sube archivos |
| Breadcrumb | Breadcrumbs | Ya estaba |
| ContextMenu | ContextMenu | **Nuevo**. Sin submenús |
| Dock | Dock | Ya estaba |
| Menu | DropdownMenu | Ya estaba |
| Menubar, TieredMenu | | Pendiente: necesitan submenús |
| MegaMenu | | Descartado: es maquetación de cada sitio |
| PanelMenu | Accordion + List | Descartado: es composición |
| Chart | | Descartado: dependencia de terceros (Chart.js) |
| Message, Toast | Alert, Toast | Ya estaba |

## Medios y varios

| PrimeVue | Tessen | Estado y motivo |
| --- | --- | --- |
| Carousel, Galleria | Carousel, ThumbnailCarousel y otros | Ya estaba |
| Image | Magnifier | Pendiente: falta una vista ampliada a pantalla completa |
| ImageCompare | CompareSlider | Ya estaba |
| AnimateOnScroll | Reveal | Ya estaba |
| Avatar, AvatarGroup | Avatar, AvatarGroup | AvatarGroup es **Nuevo** |
| Badge, OverlayBadge | Badge | Ya estaba |
| Chip, Tag | Tag | Ya estaba |
| MeterGroup | MeterGroup | **Nuevo** |
| ProgressBar, ProgressSpinner | Progress, Spinner, ProgressRing | Ya estaba |
| ScrollTop | ScrollTop | **Nuevo** |
| Skeleton | Skeleton | Ya estaba |
| BlockUI | | Pendiente: `inert` más Spinner lo resuelve hoy |
| Inplace | | Pendiente: edición en línea, prioridad baja |
| Fluid | prop `block` | Descartado |
| FocusTrap | Dialog, Drawer | Descartado: lo resuelven las superposiciones |
| Ripple, StyleClass | | Descartado: decoración o utilidad ajena a un componente |
| Terminal | | Descartado: caso muy específico |

## Resumen

17 componentes nuevos (Calendar, DatePicker, NumberInput, PasswordInput, OtpInput, InputGroup,
Fieldset, Listbox, MultiSelect, FileUpload, Tree, MeterGroup, AvatarGroup, Toolbar, Splitter,
ScrollTop y ContextMenu), en Vue y React, sin dependencias nuevas. El total pasa de 120 a 137.

Siguientes candidatos, por este orden: DataTable, filtro en Listbox y MultiSelect, submenús (y con
ellos Menubar), ColorPicker e InputMask.

## Límites conocidos

- Los componentes nuevos no están en la galería de Theme Studio.
- DatePicker y MultiSelect usan la API Popover nativa; en un navegador sin ella el panel se
  posiciona por CSS y un contenedor con recorte puede cortarlo.
- Los límites de tamaño suben: React 112 a 123 kB, Vue 115 a 127 kB y estilos 24 a 26 kB.
- `pnpm e2e` (Playwright) no forma parte de `pnpm verify` y no se ha ejecutado.
