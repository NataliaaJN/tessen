import {
  accordionContract,
  numberInputContract,
  passwordInputContract,
  otpInputContract,
  inputGroupContract,
  fieldsetContract,
  listboxContract,
  multiSelectContract,
  calendarContract,
  datePickerContract,
  fileUploadContract,
  treeContract,
  meterGroupContract,
  avatarGroupContract,
  toolbarContract,
  splitterContract,
  scrollTopContract,
  contextMenuContract,
  alertContract,
  alertDialogContract,
  aspectRatioContract,
  avatarContract,
  badgeContract,
  breadcrumbsContract,
  buttonContract,
  buttonGroupContract,
  cardContract,
  checkboxContract,
  comboboxContract,
  containerContract,
  dialogContract,
  drawerContract,
  ratingContract,
  segmentedControlContract,
  stepperContract,
  tagContract,
  timelineContract,
  highlightContract,
  shimmerTextContract,
  textSwapContract,
  typewriterContract,
  scrambleTextContract,
  marqueeContract,
  magneticContract,
  compareSliderContract,
  flipCardContract,
  veilContract,
  glideNavContract,
  dockContract,
  cardStackContract,
  morphIslandContract,
  orbitMenuContract,
  sortableListContract,
  statusButtonContract,
  tactileButtonContract,
  odometerContract,
  wavyTextContract,
  loaderContract,
  borderBeamContract,
  foilContract,
  signatureContract,
  progressRingContract,
  burstContract,
  knobContract,
  cardDeckContract,
  thumbnailCarouselContract,
  progressCarouselContract,
  coverflowContract,
  carouselContract,
  quantityStackContract,
  crossingListContract,
  bookingFlowContract,
  stageDetailContract,
  gatherSelectContract,
  magnifierContract,
  processRingContract,
  transferBridgeContract,
  depthTrailContract,
  approvalStampContract,
  tideMenuContract,
  prismViewsContract,
  layerRevealContract,
  beamLinkContract,
  splitFlapContract,
  accordionGalleryContract,
  expandingCardsContract,
  stackingCardsContract,
  swapGridContract,
  cardFanContract,
  dropZoneContract,
  scrollFadeContract,
  receiptContract,
  textRepelContract,
  weightWaveContract,
  rollTextContract,
  pointerTrailContract,
  logoCarouselContract,
  preloaderContract,
  flipGridContract,
  floatingMenuContract,
  underlayNavContract,
  slideshowContract,
  splitRevealContract,
  pixelRevealContract,
  radialGalleryContract,
  dividerContract,
  countUpContract,
  holdButtonContract,
  revealContract,
  spotlightCardContract,
  textRevealContract,
  dropdownMenuContract,
  emptyStateContract,
  fieldContract,
  gridContract,
  iconButtonContract,
  inputContract,
  linkContract,
  listContract,
  nativeSelectContract,
  paginationContract,
  popoverContract,
  progressContract,
  radioGroupContract,
  selectContract,
  skeletonContract,
  sliderContract,
  spinnerContract,
  stackContract,
  switchContract,
  tableContract,
  tabsContract,
  textareaContract,
  toastContract,
  toggleButtonContract,
  tooltipContract,
  visuallyHiddenContract,
} from '@tessen-ui/core';
import type { SceneNode } from '@tessen-ui/core';
import { defineRecipe, flag, h, num, text, withSlots } from './define.ts';
import type { Recipe } from './types.ts';

const fruits = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana', disabled: true },
  { value: 'cherry', label: 'Cherry' },
];

const fill = {
  display: 'grid',
  placeItems: 'center',
  blockSize: '100%',
  background: 'var(--tessen-color-surface-subtle)',
};

const word = (s: string | number | boolean): string => String(s);

// ── Actions ─────────────────────────────────────────────────────────────────
const button = defineRecipe({
  contract: buttonContract,
  controls: [text('text', 'Text', 'Button')],
  build: (s, root) => h('Button', root, word(s['text'] ?? '')),
});

const buttonGroup = defineRecipe({
  contract: buttonGroupContract,
  defaults: { attached: true },
  build: (_s, root) =>
    h(
      'ButtonGroup',
      { 'aria-label': 'Align', ...root },
      h('ToggleButton', {}, 'Left'),
      h('ToggleButton', { defaultPressed: true }, 'Center'),
      h('ToggleButton', {}, 'Right'),
    ),
});

const iconButton = defineRecipe({
  contract: iconButtonContract,
  defaults: { label: 'Close' },
  controls: [text('icon', 'Icon', '×')],
  build: (s, root) => h('IconButton', root, word(s['icon'] ?? '')),
});

const link = defineRecipe({
  contract: linkContract,
  controls: [text('href', 'Href', '/components/'), text('text', 'Text', 'Components')],
  build: (s, root) => h('Link', { ...root, href: word(s['href'] ?? '') }, word(s['text'] ?? '')),
});

const toggleButton = defineRecipe({
  contract: toggleButtonContract,
  controls: [flag('defaultPressed', 'Pressed at start'), text('text', 'Text', 'Bold')],
  build: (s, root) =>
    h(
      'ToggleButton',
      { ...root, defaultPressed: s['defaultPressed'] === true ? true : undefined },
      word(s['text'] ?? ''),
    ),
});

// ── Feedback ────────────────────────────────────────────────────────────────
const spinner = defineRecipe({
  contract: spinnerContract,
  build: (_s, root) => h('Spinner', root),
});

const alert = defineRecipe({
  contract: alertContract,
  defaults: { title: 'Heads up' },
  controls: [text('text', 'Text', 'Something you should know.')],
  build: (s, root) => h('Alert', root, word(s['text'] ?? '')),
});

const badge = defineRecipe({
  contract: badgeContract,
  controls: [text('text', 'Text', 'Badge')],
  build: (s, root) => h('Badge', root, word(s['text'] ?? '')),
});

const progress = defineRecipe({
  contract: progressContract,
  controls: [
    flag('indeterminate', 'Indeterminate'),
    num('value', 'Value', 40, { min: 0, max: 100 }),
  ],
  build: (s, root) =>
    h('Progress', {
      'aria-label': 'Upload',
      ...root,
      value: s['indeterminate'] === true ? undefined : Number(s['value']),
    }),
});

const skeleton = defineRecipe({
  contract: skeletonContract,
  build: (s, root) =>
    h('Skeleton', {
      ...root,
      style:
        s['shape'] === 'circle'
          ? { inlineSize: '3rem', blockSize: '3rem' }
          : { inlineSize: '16rem', blockSize: '1rem' },
    }),
});

const toast = defineRecipe({
  contract: toastContract,
  controls: [
    text('title', 'Toast title', 'Saved'),
    text('description', 'Toast text', 'Changes stored'),
  ],
  build: (s, root) => ({
    setup: {
      uses: ['createToaster'],
      lines: ['const toaster = createToaster();'],
      names: ['toaster'],
    },
    root: h(
      'div',
      {},
      h(
        'Button',
        {
          onClick: {
            $expr: `() => toaster.create({ title: '${word(s['title'] ?? '').replace(/'/g, "\\'")}', description: '${word(s['description'] ?? '').replace(/'/g, "\\'")}' })`,
          },
        },
        'Notify',
      ),
      h('Toaster', { ...root, toaster: { $expr: 'toaster' } }),
    ),
  }),
});

const emptyState = defineRecipe({
  contract: emptyStateContract,
  defaults: { title: 'No projects', description: 'Create one to start.' },
  controls: [text('icon', 'Icon', '★')],
  build: (s, root) => {
    const node = h('EmptyState', root, h('Button', {}, 'Create'));
    return s['icon'] ? withSlots(node, { icon: [word(s['icon'])] }) : node;
  },
});

// ── Forms ───────────────────────────────────────────────────────────────────
const field = defineRecipe({
  contract: fieldContract,
  build: (_s, root) =>
    h(
      'Field',
      root,
      h('FieldLabel', {}, 'Email'),
      h('Input', { type: 'email', placeholder: 'you@example.com' }),
      h('FieldDescription', {}, 'We never share it.'),
      h('FieldError', {}, 'Enter a valid email'),
    ),
});

const input = defineRecipe({
  contract: inputContract,
  controls: [
    {
      kind: 'select',
      name: 'type',
      label: 'Type',
      options: ['text', 'email', 'password', 'search', 'number', 'url'],
      default: 'text',
    },
  ],
  defaults: { placeholder: 'Type here' },
  build: (_s, root) => h('Input', { 'aria-label': 'Example input', ...root }),
});

const textarea = defineRecipe({
  contract: textareaContract,
  defaults: { placeholder: 'Anything we should know?' },
  build: (_s, root) => h('Textarea', { 'aria-label': 'Notes', ...root }),
});

const nativeSelect = defineRecipe({
  contract: nativeSelectContract,
  build: (_s, root) =>
    h(
      'Field',
      {},
      h('FieldLabel', {}, 'Country'),
      h(
        'NativeSelect',
        { ...root, defaultValue: 'fr' },
        h('option', { value: 'es' }, 'Spain'),
        h('option', { value: 'fr' }, 'France'),
      ),
    ),
});

const checkbox = defineRecipe({
  contract: checkboxContract,
  controls: [flag('defaultChecked', 'Checked at start'), text('text', 'Text', 'Accept terms')],
  build: (s, root) =>
    h(
      'Checkbox',
      { ...root, defaultChecked: s['defaultChecked'] === true ? true : undefined },
      word(s['text'] ?? ''),
    ),
});

const radioGroup = defineRecipe({
  contract: radioGroupContract,
  build: (_s, root) =>
    h(
      'RadioGroup',
      { 'aria-label': 'Plan', defaultValue: 'pro', ...root },
      h('Radio', { value: 'free' }, 'Free'),
      h('Radio', { value: 'pro' }, 'Pro'),
      h('Radio', { value: 'team' }, 'Team'),
    ),
});

const switchRecipe = defineRecipe({
  contract: switchContract,
  controls: [flag('defaultChecked', 'On at start'), text('text', 'Text', 'Notifications')],
  build: (s, root) =>
    h(
      'Switch',
      { ...root, defaultChecked: s['defaultChecked'] === true ? true : undefined },
      word(s['text'] ?? ''),
    ),
});

const select = defineRecipe({
  contract: selectContract,
  defaults: { label: 'Fruit', placeholder: 'Choose a fruit' },
  build: (_s, root) => h('Select', { ...root, items: fruits }),
});

const combobox = defineRecipe({
  contract: comboboxContract,
  defaults: { label: 'Search fruit', placeholder: 'Type to filter' },
  build: (_s, root) => h('Combobox', { ...root, items: fruits }),
});

const slider = defineRecipe({
  contract: sliderContract,
  defaults: { label: 'Volume' },
  controls: [
    num('defaultValue', 'Start value', 40, { min: 0, max: 100 }),
    num('min', 'Min', 0),
    num('max', 'Max', 100),
    num('step', 'Step', 1, { min: 1 }),
  ],
  build: (_s, root) => h('Slider', { ...root, style: { maxInlineSize: '20rem' } }),
});

// ── Overlays ────────────────────────────────────────────────────────────────
// `size` is listed on the contract's root but both frameworks take it on the content part.
const dialog = defineRecipe({
  contract: dialogContract,
  build: (_s, { size, ...root }) =>
    h(
      'Dialog',
      root,
      h('DialogTrigger', {}, 'Delete account'),
      h(
        'DialogContent',
        { size },
        h('DialogTitle', {}, 'Delete account?'),
        h('DialogDescription', {}, 'This cannot be undone.'),
        h('DialogClose', {}, 'Cancel'),
      ),
    ),
});

const alertDialog = defineRecipe({
  contract: alertDialogContract,
  build: (_s, { size, ...root }) =>
    h(
      'AlertDialog',
      root,
      h('AlertDialogTrigger', {}, 'Delete item'),
      h(
        'AlertDialogContent',
        { size },
        h('AlertDialogTitle', {}, 'Delete item?'),
        h('AlertDialogDescription', {}, 'This cannot be undone.'),
        h('AlertDialogCancel', {}, 'Keep'),
        h('AlertDialogAction', { tone: 'danger' }, 'Remove'),
      ),
    ),
});

const popover = defineRecipe({
  contract: popoverContract,
  build: (_s, root) =>
    h(
      'Popover',
      root,
      h('PopoverTrigger', {}, 'Details'),
      h(
        'PopoverContent',
        {},
        h('PopoverTitle', {}, 'Shipping'),
        h('PopoverDescription', {}, 'Arrives in two days.'),
        h('PopoverClose', {}, 'Close'),
      ),
    ),
});

const dropdownMenu = defineRecipe({
  contract: dropdownMenuContract,
  build: (_s, root) =>
    h(
      'DropdownMenu',
      root,
      h('DropdownMenuTrigger', {}, 'Actions'),
      h(
        'DropdownMenuContent',
        {},
        h('DropdownMenuItem', { value: 'edit' }, 'Edit'),
        h('DropdownMenuItem', { value: 'duplicate', disabled: true }, 'Duplicate'),
        h('DropdownMenuSeparator'),
        h('DropdownMenuItem', { value: 'delete' }, 'Delete'),
      ),
    ),
});

const tooltip = defineRecipe({
  contract: tooltipContract,
  controls: [text('text', 'Tooltip text', 'Save the file')],
  build: (s, root) =>
    h(
      'Tooltip',
      root,
      h('TooltipTrigger', {}, 'Save'),
      h('TooltipContent', {}, word(s['text'] ?? '')),
    ),
});

// ── Navigation and disclosure ───────────────────────────────────────────────
const tabs = defineRecipe({
  contract: tabsContract,
  build: (_s, root) =>
    h(
      'Tabs',
      { defaultValue: 'b', ...root },
      h(
        'TabList',
        { 'aria-label': 'Sections' },
        h('Tab', { value: 'a' }, 'Account'),
        h('Tab', { value: 'b' }, 'Billing'),
        h('Tab', { value: 'c' }, 'Team'),
      ),
      h('TabPanel', { value: 'a' }, 'Account panel'),
      h('TabPanel', { value: 'b' }, 'Billing panel'),
      h('TabPanel', { value: 'c' }, 'Team panel'),
    ),
});

const accordion = defineRecipe({
  contract: accordionContract,
  build: (_s, root) =>
    h(
      'Accordion',
      { defaultValue: ['one'], ...root },
      h(
        'AccordionItem',
        { value: 'one' },
        h('AccordionTrigger', {}, 'First'),
        h('AccordionContent', {}, 'First content'),
      ),
      h(
        'AccordionItem',
        { value: 'two' },
        h('AccordionTrigger', {}, 'Second'),
        h('AccordionContent', {}, 'Second content'),
      ),
    ),
});

const breadcrumbs = defineRecipe({
  contract: breadcrumbsContract,
  build: (_s, root) =>
    h(
      'Breadcrumbs',
      root,
      h('BreadcrumbItem', { href: '/' }, 'Home'),
      h('BreadcrumbItem', { href: '/components/' }, 'Components'),
      h('BreadcrumbItem', { current: true }, 'Button'),
    ),
});

const pagination = defineRecipe({
  contract: paginationContract,
  controls: [
    num('pageCount', 'Pages', 20, { min: 1 }),
    num('defaultPage', 'Start page', 10, { min: 1 }),
  ],
  build: (_s, root) => h('Pagination', { 'aria-label': 'Results', ...root }),
});

// ── Data display ────────────────────────────────────────────────────────────
const avatar = defineRecipe({
  contract: avatarContract,
  controls: [text('name', 'Name', 'Ada Lovelace')],
  build: (_s, root) => h('Avatar', root),
});

const card = defineRecipe({
  contract: cardContract,
  controls: [
    text('header', 'Header', 'Card title'),
    text('footer', 'Footer', ''),
    text('text', 'Body', 'Card content goes here.'),
  ],
  build: (s, root) => {
    const slots: Record<string, string[]> = {};
    if (s['header']) slots['header'] = [word(s['header'])];
    if (s['footer']) slots['footer'] = [word(s['footer'])];
    const node = h('Card', root, word(s['text'] ?? ''));
    return Object.keys(slots).length > 0 ? withSlots(node, slots) : node;
  },
});

const list = defineRecipe({
  contract: listContract,
  build: (_s, root) =>
    h(
      'List',
      { ...root, style: { inlineSize: '12rem' } },
      h('ListItem', {}, 'Apples'),
      h('ListItem', {}, 'Pears'),
      h('ListItem', {}, 'Plums'),
    ),
});

const table = defineRecipe({
  contract: tableContract,
  build: (_s, root) =>
    h(
      'Table',
      root,
      h('TableCaption', {}, 'Team'),
      h(
        'TableHead',
        {},
        h(
          'TableRow',
          {},
          h('TableHeaderCell', {}, 'Name'),
          h('TableHeaderCell', { numeric: true }, 'Seats'),
        ),
      ),
      h(
        'TableBody',
        {},
        h('TableRow', {}, h('TableCell', {}, 'Ada'), h('TableCell', { numeric: true }, '12')),
        h('TableRow', {}, h('TableCell', {}, 'Grace'), h('TableCell', { numeric: true }, '3')),
        h('TableRow', {}, h('TableCell', {}, 'Linus'), h('TableCell', { numeric: true }, '7')),
      ),
    ),
});

// ── Layout ──────────────────────────────────────────────────────────────────
const stack = defineRecipe({
  contract: stackContract,
  build: (_s, root) =>
    h(
      'Stack',
      root,
      h('Button', {}, 'One'),
      h('Button', { variant: 'outline' }, 'Two'),
      h('Button', { variant: 'ghost' }, 'Three'),
    ),
});

const container = defineRecipe({
  contract: containerContract,
  build: (_s, root) =>
    h('Container', root, h('p', {}, 'A container keeps the line length readable.')),
});

const grid = defineRecipe({
  contract: gridContract,
  defaults: { columns: '3' },
  build: (_s, root) =>
    h('Grid', root, ...['One', 'Two', 'Three', 'Four', 'Five', 'Six'].map((n) => h('Card', {}, n))),
});

const aspectRatio = defineRecipe({
  contract: aspectRatioContract,
  build: (_s, root) =>
    h(
      'div',
      { style: { inlineSize: '12rem' } },
      h('AspectRatio', root, h('div', { style: fill }, 'Ratio')),
    ),
});

const divider = defineRecipe({
  contract: dividerContract,
  build: (s, root): SceneNode =>
    s['orientation'] === 'vertical'
      ? h(
          'div',
          { style: { display: 'flex', gap: '0.75rem', alignItems: 'stretch', blockSize: '2rem' } },
          h('span', {}, 'One'),
          h('Divider', root),
          h('span', {}, 'Two'),
        )
      : h(
          'div',
          { style: { inlineSize: '16rem' } },
          h('p', {}, 'Above'),
          h('Divider', root),
          h('p', {}, 'Below'),
        ),
});

const visuallyHidden = defineRecipe({
  contract: visuallyHiddenContract,
  build: (_s, root) =>
    h(
      'p',
      {},
      'You can read this, ',
      h('VisuallyHidden', root, 'but this is only for screen readers, '),
      'and Tab shows it when it is focusable.',
    ),
});

// ── Form and data batch ─────────────────────────────────────────────────────
const choices = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana', disabled: true },
  { value: 'cherry', label: 'Cherry' },
];

const numberInput = defineRecipe({
  contract: numberInputContract,
  build: (_s, root) => h('NumberInput', { 'aria-label': 'Quantity', ...root, min: 0, max: 10 }),
});

const passwordInput = defineRecipe({
  contract: passwordInputContract,
  build: (_s, root) => h('PasswordInput', { 'aria-label': 'Password', ...root }),
});

const otpInput = defineRecipe({
  contract: otpInputContract,
  skip: ['length', 'boxLabel'],
  controls: [num('boxes', 'Length', 6, { min: 3, max: 8 })],
  build: (s, root) => h('OtpInput', { 'aria-label': 'Code', ...root, length: Number(s['boxes']) }),
});

const inputGroup = defineRecipe({
  contract: inputGroupContract,
  build: (_s, root) =>
    h(
      'InputGroup',
      root,
      h('InputGroupAddon', {}, 'https://'),
      h('Input', { 'aria-label': 'Domain' }),
    ),
});

const fieldset = defineRecipe({
  contract: fieldsetContract,
  skip: ['legend'],
  controls: [text('title', 'Legend', 'Address')],
  build: (s, root) =>
    h(
      'Fieldset',
      { ...root, legend: word(s['title'] ?? '') },
      h('Input', { 'aria-label': 'Street', placeholder: 'Street' }),
    ),
});

const listbox = defineRecipe({
  contract: listboxContract,
  build: (_s, root) => h('Listbox', { 'aria-label': 'Fruit', ...root, items: choices }),
});

const multiSelect = defineRecipe({
  contract: multiSelectContract,
  skip: ['label', 'maxLabels', 'countLabel'],
  build: (_s, root) => h('MultiSelect', { ...root, label: 'Fruits', items: choices }),
});

const calendar = defineRecipe({
  contract: calendarContract,
  skip: ['weekStartsOn'],
  build: (_s, root) => h('Calendar', { ...root, defaultValue: '2026-03-12' }),
});

const datePicker = defineRecipe({
  contract: datePickerContract,
  skip: ['label', 'weekStartsOn'],
  build: (_s, root) => h('DatePicker', { ...root, label: 'Due date' }),
});

const fileUpload = defineRecipe({
  contract: fileUploadContract,
  skip: ['label', 'maxSize', 'maxFiles'],
  build: (_s, root) => h('FileUpload', { ...root, label: 'Attachments' }),
});

const tree = defineRecipe({
  contract: treeContract,
  skip: ['expanded', 'defaultExpanded'],
  build: (_s, root) =>
    h('Tree', {
      'aria-label': 'Files',
      ...root,
      defaultExpanded: ['src'],
      items: [
        { value: 'src', label: 'src', children: [{ value: 'app', label: 'App' }] },
        { value: 'readme', label: 'README' },
      ],
    }),
});

const meterGroup = defineRecipe({
  contract: meterGroupContract,
  build: (_s, root) =>
    h('MeterGroup', {
      'aria-label': 'Storage',
      ...root,
      items: [
        { label: 'Photos', value: 45 },
        { label: 'Video', value: 25 },
      ],
    }),
});

const avatarGroup = defineRecipe({
  contract: avatarGroupContract,
  skip: ['moreLabel'],
  controls: [num('visible', 'Max', 3, { min: 1, max: 4 })],
  build: (s, root) =>
    h('AvatarGroup', {
      'aria-label': 'Team',
      ...root,
      max: Number(s['visible']),
      items: [
        { name: 'Ada Lovelace' },
        { name: 'Alan Turing' },
        { name: 'Grace Hopper' },
        { name: 'Katherine Johnson' },
      ],
    }),
});

const toolbar = defineRecipe({
  contract: toolbarContract,
  build: (_s, root) =>
    h(
      'Toolbar',
      { 'aria-label': 'Format', ...root },
      h('Button', { variant: 'ghost' }, 'Bold'),
      h('ToolbarSeparator'),
      h('Button', { variant: 'ghost' }, 'Link'),
    ),
});

const splitter = defineRecipe({
  contract: splitterContract,
  skip: ['size', 'defaultSize'],
  build: (_s, root) =>
    withSlots(h('Splitter', { ...root, style: { inlineSize: '20rem' } }), {
      start: ['Navigation'],
      end: ['Content'],
    }),
});

const scrollTop = defineRecipe({
  contract: scrollTopContract,
  skip: ['threshold', 'target'],
  defaults: { placement: 'sticky' },
  build: (_s, root) => h('ScrollTop', { ...root, threshold: 0 }),
});

const contextMenu = defineRecipe({
  contract: contextMenuContract,
  skip: ['defaultOpen'],
  build: (_s, root) =>
    h(
      'ContextMenu',
      root,
      h('ContextMenuTrigger', {}, 'Right click here'),
      h('ContextMenuContent', {}, h('ContextMenuItem', { value: 'copy' }, 'Copy')),
    ),
});

// ── Second batch ────────────────────────────────────────────────────────────
const tag = defineRecipe({
  contract: tagContract,
  controls: [text('text', 'Text', 'Design')],
  build: (s, root) => h('Tag', root, word(s['text'] ?? '')),
});

const rating = defineRecipe({
  contract: ratingContract,
  controls: [num('start', 'Value', 3, { min: 0, max: 5 })],
  build: (s, root) =>
    h('Rating', { 'aria-label': 'Quality', ...root, defaultValue: Number(s['start']) }),
});

const segmentedControl = defineRecipe({
  contract: segmentedControlContract,
  build: (_s, root) =>
    h(
      'SegmentedControl',
      { 'aria-label': 'View', defaultValue: 'list', ...root },
      h('SegmentedControlItem', { value: 'list' }, 'List'),
      h('SegmentedControlItem', { value: 'board' }, 'Board'),
    ),
});

const stepper = defineRecipe({
  contract: stepperContract,
  skip: ['steps', 'current'],
  controls: [num('active', 'Current', 1, { min: 0, max: 3 })],
  build: (s, root) =>
    h('Stepper', {
      'aria-label': 'Sign up',
      ...root,
      current: Number(s['active']),
      steps: [{ title: 'Account' }, { title: 'Profile' }, { title: 'Review' }],
    }),
});

const timeline = defineRecipe({
  contract: timelineContract,
  build: (_s, root) =>
    h(
      'Timeline',
      { 'aria-label': 'History', ...root },
      h('TimelineItem', { title: 'Released', time: 'Today', tone: 'success' }, 'Version 1.2'),
      h('TimelineItem', { title: 'Opened', time: 'Monday' }),
    ),
});

const drawer = defineRecipe({
  contract: drawerContract,
  build: (s) =>
    h(
      'Drawer',
      {},
      h('DrawerTrigger', {}, 'Open'),
      h(
        'DrawerContent',
        { side: word(s['side'] ?? 'end'), size: word(s['size'] ?? 'md') },
        h('DrawerTitle', {}, 'Filters'),
        h('DrawerDescription', {}, 'Narrow down the results.'),
        h('DrawerClose', {}, 'Close'),
      ),
    ),
});

const reveal = defineRecipe({
  contract: revealContract,
  build: (_s, root) =>
    h('Reveal', root, h('Card', {}, 'Observe'), h('Card', {}, 'Organise'), h('Card', {}, 'Review')),
});

const textReveal = defineRecipe({
  contract: textRevealContract,
  controls: [text('text', 'Text', 'Movement with something to say')],
  build: (_s, root) => h('TextReveal', root),
});

const countUp = defineRecipe({
  contract: countUpContract,
  skip: ['from', 'duration', 'decimals', 'locale'],
  controls: [num('amount', 'Value', 12480, { min: 0, max: 100000 })],
  build: (s, root) => h('CountUp', { ...root, value: Number(s['amount']), locale: 'en-US' }),
});

const spotlightCard = defineRecipe({
  contract: spotlightCardContract,
  controls: [text('content', 'Text', 'Move the pointer over this surface.')],
  build: (s, root) => h('SpotlightCard', root, word(s['content'] ?? '')),
});

const holdButton = defineRecipe({
  contract: holdButtonContract,
  skip: ['duration'],
  controls: [text('content', 'Text', 'Hold to delete')],
  build: (s, root) => h('HoldButton', root, word(s['content'] ?? '')),
});

const highlightRecipe = defineRecipe({
  contract: highlightContract,
  skip: [],
  build: (_s, root) => h('Highlight', { ...root }, 'less but better'),
});

const shimmerTextRecipe = defineRecipe({
  contract: shimmerTextContract,
  skip: [],
  build: (_s, root) => h('ShimmerText', { ...root }, 'Preparing your workspace'),
});

const textSwapRecipe = defineRecipe({
  contract: textSwapContract,
  skip: ['words', 'interval'],
  build: (_s, root) => h('TextSwap', { ...root, words: ['faster', 'calmer', 'clearer'] }),
});

const typewriterRecipe = defineRecipe({
  contract: typewriterContract,
  skip: ['text', 'speed'],
  build: (_s, root) => h('Typewriter', { ...root, text: 'Give an idea some room.' }),
});

const scrambleTextRecipe = defineRecipe({
  contract: scrambleTextContract,
  skip: ['text', 'duration'],
  build: (_s, root) => h('ScrambleText', { ...root, text: 'ACCESS GRANTED' }),
});

const marqueeRecipe = defineRecipe({
  contract: marqueeContract,
  skip: ['duration', 'pauseLabel', 'playLabel'],
  build: (_s, root) => h('Marquee', { ...root }, 'Vue · React · Tokens · Themes · Motion'),
});

const magneticRecipe = defineRecipe({
  contract: magneticContract,
  skip: [],
  build: (_s, root) => h('Magnetic', { ...root }, 'Come closer'),
});

const compareSliderRecipe = defineRecipe({
  contract: compareSliderContract,
  skip: ['defaultValue', 'label'],
  build: (_s, root) =>
    withSlots(h('CompareSlider', { ...root }), {
      before: [h('Card', {}, 'Sketch')],
      after: [h('Card', {}, 'Final')],
    }),
});

const flipCardRecipe = defineRecipe({
  contract: flipCardContract,
  skip: ['flipLabel'],
  build: (_s, root) =>
    withSlots(h('FlipCard', { ...root }), {
      front: [h('Card', {}, 'Front')],
      back: [h('Card', {}, 'Back')],
    }),
});

const veilRecipe = defineRecipe({
  contract: veilContract,
  skip: ['revealLabel', 'hideLabel'],
  build: (_s, root) => h('Veil', { ...root }, 'A draft that is not ready yet.'),
});

const glideNavRecipe = defineRecipe({
  contract: glideNavContract,
  skip: ['items', 'value', 'defaultValue'],
  build: (_s, root) =>
    h('GlideNav', {
      'aria-label': 'Board',
      ...root,
      items: [
        { value: 'ideas', label: 'Ideas' },
        { value: 'doing', label: 'In progress' },
        { value: 'done', label: 'Done' },
      ],
    }),
});

const dockRecipe = defineRecipe({
  contract: dockContract,
  skip: ['items', 'value', 'defaultValue'],
  build: (_s, root) =>
    h('Dock', {
      'aria-label': 'Tools',
      ...root,
      items: [
        { value: 'draw', label: 'Draw', icon: '✏️' },
        { value: 'save', label: 'Save', icon: '💾' },
        { value: 'color', label: 'Color', icon: '🎨' },
      ],
    }),
});

const cardStackRecipe = defineRecipe({
  contract: cardStackContract,
  skip: ['items', 'expandLabel', 'collapseLabel'],
  build: (_s, root) =>
    h('CardStack', {
      ...root,
      items: [
        { value: 'cover', title: 'New cover proposal', description: '1 min ago' },
        { value: 'type', title: 'Comments on the type', description: '2 min ago' },
        { value: 'ready', title: 'The review is ready', description: '3 min ago' },
      ],
    }),
});

const morphIslandRecipe = defineRecipe({
  contract: morphIslandContract,
  skip: ['label'],
  build: (_s, root) =>
    h(
      'MorphIsland',
      { ...root, label: 'Everything starts here' },
      'Pick a tool without losing your place.',
    ),
});

const orbitMenuRecipe = defineRecipe({
  contract: orbitMenuContract,
  skip: ['items', 'label'],
  build: (_s, root) =>
    h('OrbitMenu', {
      ...root,
      items: [
        { value: 'draw', label: 'Draw', icon: '✏️' },
        { value: 'save', label: 'Save', icon: '💾' },
        { value: 'color', label: 'Color', icon: '🎨' },
      ],
    }),
});

const sortableListRecipe = defineRecipe({
  contract: sortableListContract,
  skip: ['items', 'moveUpLabel', 'moveDownLabel'],
  build: (_s, root) =>
    h('SortableList', {
      ...root,
      items: [
        { value: 'design', label: 'Design' },
        { value: 'build', label: 'Build' },
        { value: 'review', label: 'Review' },
      ],
    }),
});

const statusButtonRecipe = defineRecipe({
  contract: statusButtonContract,
  skip: ['loadingLabel', 'successLabel', 'errorLabel'],
  build: (_s, root) => h('StatusButton', { ...root }, 'Publish'),
});

const tactileButtonRecipe = defineRecipe({
  contract: tactileButtonContract,
  skip: [],
  build: (_s, root) => h('TactileButton', { ...root }, 'Continue'),
});

const odometerRecipe = defineRecipe({
  contract: odometerContract,
  skip: ['value', 'decimals', 'locale'],
  build: (_s, root) => h('Odometer', { ...root, value: 12480 }),
});

const wavyTextRecipe = defineRecipe({
  contract: wavyTextContract,
  skip: ['text'],
  build: (_s, root) => h('WavyText', { ...root, text: 'Loading ideas' }),
});

const loaderRecipe = defineRecipe({
  contract: loaderContract,
  skip: ['label'],
  build: (_s, root) => h('Loader', { ...root, label: 'Preparing' }),
});

const borderBeamRecipe = defineRecipe({
  contract: borderBeamContract,
  skip: [],
  build: (_s, root) => h('BorderBeam', { ...root }, 'Something is happening here.'),
});

const foilRecipe = defineRecipe({
  contract: foilContract,
  skip: [],
  build: (_s, root) => h('Foil', { ...root }, 'Collector edition'),
});

const signatureRecipe = defineRecipe({
  contract: signatureContract,
  skip: ['path', 'label', 'viewBox'],
  build: (_s, root) =>
    h('Signature', {
      ...root,
      path: 'M8 40 C 30 5, 45 5, 40 35 S 60 55, 75 28 S 100 20, 105 38 S 135 45, 150 22 S 175 30, 192 18',
      label: 'Signature',
    }),
});

const progressRingRecipe = defineRecipe({
  contract: progressRingContract,
  skip: ['value', 'label'],
  build: (_s, root) => h('ProgressRing', { ...root, value: 68, label: 'Upload' }),
});

const burstRecipe = defineRecipe({
  contract: burstContract,
  skip: [],
  build: (_s, root) => h('Burst', { ...root }, 'Celebrate'),
});

const knobRecipe = defineRecipe({
  contract: knobContract,
  skip: ['label', 'value', 'defaultValue', 'min', 'max', 'step'],
  build: (_s, root) => h('Knob', { ...root, label: 'Volume' }),
});

const swapGridRecipe = defineRecipe({
  contract: swapGridContract,
  skip: ['items'],
  build: (_s, root) =>
    h('SwapGrid', {
      ...root,
      items: [
        { value: 'one', label: 'Research' },
        { value: 'two', label: 'Sketch' },
        { value: 'three', label: 'Build' },
      ],
    }),
});

const stackingCardsRecipe = defineRecipe({
  contract: stackingCardsContract,
  skip: ['items'],
  build: (_s, root) =>
    h('StackingCards', {
      ...root,
      items: [
        { value: 'one', title: 'Research' },
        { value: 'two', title: 'Sketch' },
        { value: 'three', title: 'Build' },
      ],
    }),
});

const expandingCardsRecipe = defineRecipe({
  contract: expandingCardsContract,
  skip: ['items'],
  build: (_s, root) =>
    h('ExpandingCards', {
      ...root,
      items: [
        { value: 'one', title: 'Research' },
        { value: 'two', title: 'Sketch' },
        { value: 'three', title: 'Build' },
      ],
    }),
});

const accordionGalleryRecipe = defineRecipe({
  contract: accordionGalleryContract,
  skip: ['items', 'defaultValue'],
  build: (_s, root) =>
    h('AccordionGallery', {
      ...root,
      items: [
        { value: 'one', title: 'Research' },
        { value: 'two', title: 'Sketch' },
        { value: 'three', title: 'Build' },
      ],
    }),
});

const splitFlapRecipe = defineRecipe({
  contract: splitFlapContract,
  skip: ['text'],
  build: (_s, root) => h('SplitFlap', { ...root, text: 'Gate 12' }),
});

const beamLinkRecipe = defineRecipe({
  contract: beamLinkContract,
  skip: ['items', 'hub'],
  build: (_s, root) =>
    h('BeamLink', {
      ...root,
      hub: 'Inbox',
      items: [
        { value: 'one', label: 'Research' },
        { value: 'two', label: 'Sketch' },
        { value: 'three', label: 'Build' },
      ],
    }),
});

const layerRevealRecipe = defineRecipe({
  contract: layerRevealContract,
  skip: ['items'],
  build: (_s, root) =>
    h('LayerReveal', {
      ...root,
      items: [
        { value: 'base', title: 'Foundations', description: 'Tokens and type.' },
        { value: 'material', title: 'Materials', description: 'Surfaces and light.' },
        { value: 'experience', title: 'Experience', description: 'What people touch.' },
      ],
    }),
});

const prismViewsRecipe = defineRecipe({
  contract: prismViewsContract,
  skip: ['items'],
  build: (_s, root) =>
    h('PrismViews', {
      ...root,
      items: [
        { value: 'ideas', title: 'Ideas', stat: '08', description: 'Open possibilities' },
        { value: 'doing', title: 'Doing', stat: '03', description: 'With full attention' },
        { value: 'done', title: 'Done', stat: '05', description: 'A little closer' },
      ],
    }),
});

const tideMenuRecipe = defineRecipe({
  contract: tideMenuContract,
  skip: ['items'],
  build: (_s, root) =>
    h('TideMenu', {
      ...root,
      items: [
        { value: 'write', title: 'Write', description: 'Give an idea room.', icon: '✏️' },
        { value: 'color', title: 'Color', description: 'Set the mood.', icon: '🎨' },
        { value: 'sound', title: 'Sound', description: 'Add a rhythm.', icon: '🎵' },
      ],
    }),
});

const approvalStampRecipe = defineRecipe({
  contract: approvalStampContract,
  skip: ['title'],
  build: (_s, root) => h('ApprovalStamp', { ...root, title: 'Draft' }),
});

const depthTrailRecipe = defineRecipe({
  contract: depthTrailContract,
  skip: ['items'],
  build: (_s, root) =>
    h('DepthTrail', {
      ...root,
      items: [
        {
          value: 'collection',
          title: 'Collection',
          description: 'A level to discover.',
          icon: '📁',
        },
        { value: 'materials', title: 'Materials', description: 'One step deeper.', icon: '🧱' },
        { value: 'piece', title: 'Porcelain', description: 'You reached the piece.', icon: '🏺' },
      ],
    }),
});

const transferBridgeRecipe = defineRecipe({
  contract: transferBridgeContract,
  skip: ['items'],
  build: (_s, root) =>
    h('TransferBridge', {
      ...root,
      items: [
        { value: 'doc', label: 'Document', icon: '📄' },
        { value: 'image', label: 'Image', icon: '🖼️' },
        { value: 'layers', label: 'Layers', icon: '🗂️' },
        { value: 'note', label: 'Note', icon: '📝' },
      ],
    }),
});

const processRingRecipe = defineRecipe({
  contract: processRingContract,
  skip: ['items'],
  build: (_s, root) =>
    h('ProcessRing', {
      ...root,
      items: [
        { value: 'plan', label: 'Prepare', icon: '📄' },
        { value: 'review', label: 'Review', icon: '👀' },
        { value: 'approve', label: 'Approve', icon: '✅' },
        { value: 'send', label: 'Send', icon: '📨' },
      ],
    }),
});

const magnifierRecipe = defineRecipe({
  contract: magnifierContract,
  skip: [],
  build: (_s, root) => h('Magnifier', { ...root }, 'Look closer'),
});

const gatherSelectRecipe = defineRecipe({
  contract: gatherSelectContract,
  skip: ['items'],
  build: (_s, root) =>
    h('GatherSelect', {
      ...root,
      items: [
        { value: 'one', label: 'Study 1', icon: '🔶' },
        { value: 'two', label: 'Study 2', icon: '🔷' },
        { value: 'three', label: 'Study 3', icon: '🟢' },
        { value: 'four', label: 'Study 4', icon: '🟣' },
      ],
    }),
});

const stageDetailRecipe = defineRecipe({
  contract: stageDetailContract,
  skip: ['items'],
  build: (_s, root) =>
    h('StageDetail', {
      ...root,
      items: [
        {
          value: 'shape',
          title: 'Form',
          description: 'A surface, an intention and room to explore.',
          icon: '🔶',
        },
        {
          value: 'matter',
          title: 'Matter',
          description: 'What it is made of changes how it feels.',
          icon: '🟩',
        },
        {
          value: 'rhythm',
          title: 'Rhythm',
          description: 'Repetition and pause give it a pulse.',
          icon: '🟡',
        },
      ],
    }),
});

const bookingFlowRecipe = defineRecipe({
  contract: bookingFlowContract,
  skip: ['days'],
  build: (_s, root) =>
    h('BookingFlow', {
      ...root,
      days: [
        { value: 'mon', weekday: 'Mon', label: '16', times: ['09:00', '11:30', '16:00'] },
        { value: 'tue', weekday: 'Tue', label: '17', times: ['10:00', '12:30'] },
        { value: 'wed', weekday: 'Wed', label: '18', times: ['09:30', '15:00', '17:30'] },
      ],
    }),
});

const crossingListRecipe = defineRecipe({
  contract: crossingListContract,
  skip: ['items'],
  build: (_s, root) =>
    h('CrossingList', {
      ...root,
      items: [
        { value: 'research', label: 'Research' },
        { value: 'prototype', label: 'Prototype' },
        { value: 'polish', label: 'Polish' },
      ],
    }),
});

const quantityStackRecipe = defineRecipe({
  contract: quantityStackContract,
  skip: ['label'],
  build: (_s, root) => h('QuantityStack', { ...root, label: 'Notebook', price: 12 }),
});

const carouselRecipe = defineRecipe({
  contract: carouselContract,
  skip: ['items'],
  build: (_s, root) =>
    h('Carousel', {
      ...root,
      items: [
        { value: 'studio', title: 'Studio', description: 'Where ideas take shape.', icon: '🎨' },
        { value: 'library', title: 'Library', description: 'References within reach.', icon: '📚' },
        { value: 'garden', title: 'Garden', description: 'A pause to think.', icon: '🌿' },
      ],
    }),
});

const coverflowRecipe = defineRecipe({
  contract: coverflowContract,
  skip: ['items'],
  build: (_s, root) =>
    h('Coverflow', {
      ...root,
      items: [
        { value: 'studio', title: 'Studio', description: 'Where ideas take shape.', icon: '🎨' },
        { value: 'library', title: 'Library', description: 'References within reach.', icon: '📚' },
        { value: 'garden', title: 'Garden', description: 'A pause to think.', icon: '🌿' },
        { value: 'workshop', title: 'Workshop', description: 'Tools and materials.', icon: '🛠️' },
        { value: 'terrace', title: 'Terrace', description: 'Fresh air for a break.', icon: '🌅' },
      ],
    }),
});

const progressCarouselRecipe = defineRecipe({
  contract: progressCarouselContract,
  skip: ['items'],
  build: (_s, root) =>
    h('ProgressCarousel', {
      ...root,
      items: [
        { value: 'studio', title: 'Studio', description: 'Where ideas take shape.', icon: '🎨' },
        { value: 'library', title: 'Library', description: 'References within reach.', icon: '📚' },
        { value: 'garden', title: 'Garden', description: 'A pause to think.', icon: '🌿' },
      ],
    }),
});

const thumbnailCarouselRecipe = defineRecipe({
  contract: thumbnailCarouselContract,
  skip: ['items'],
  build: (_s, root) =>
    h('ThumbnailCarousel', {
      ...root,
      items: [
        { value: 'studio', title: 'Studio', description: 'Where ideas take shape.', icon: '🎨' },
        { value: 'library', title: 'Library', description: 'References within reach.', icon: '📚' },
        { value: 'garden', title: 'Garden', description: 'A pause to think.', icon: '🌿' },
        { value: 'workshop', title: 'Workshop', description: 'Tools and materials.', icon: '🛠️' },
      ],
    }),
});

const cardDeckRecipe = defineRecipe({
  contract: cardDeckContract,
  skip: ['items'],
  build: (_s, root) =>
    h('CardDeck', {
      ...root,
      items: [
        { value: 'idea', title: 'Idea', description: 'Drag me away' },
        { value: 'form', title: 'Form' },
        { value: 'detail', title: 'Detail' },
      ],
    }),
});

const cardFanRecipe = defineRecipe({
  contract: cardFanContract,
  skip: ['items', 'value', 'defaultValue'],
  build: (_s, root) =>
    h('CardFan', {
      'aria-label': 'Hand',
      ...root,
      items: [
        { value: 'idea', label: 'Idea', icon: '💡' },
        { value: 'form', label: 'Form', icon: '📐' },
        { value: 'detail', label: 'Detail', icon: '🔍' },
      ],
    }),
});

const dropZoneRecipe = defineRecipe({
  contract: dropZoneContract,
  skip: ['accept'],
  build: (_s, root) => h('DropZone', { ...root }, 'Drop a file or choose one'),
});

const scrollFadeRecipe = defineRecipe({
  contract: scrollFadeContract,
  skip: ['label'],
  build: (_s, root) => h('ScrollFade', { ...root }, 'A list long enough to scroll.'),
});

const receiptRecipe = defineRecipe({
  contract: receiptContract,
  skip: ['title', 'items'],
  build: (_s, root) =>
    h('Receipt', {
      ...root,
      title: 'Receipt',
      items: [
        { value: 'plan', title: 'Pro plan', description: '192.00' },
        { value: 'total', title: 'Total paid', description: '230.40' },
      ],
    }),
});

const textRepelRecipe = defineRecipe({
  contract: textRepelContract,
  skip: ['text', 'strength'],
  build: (_s, root) => h('TextRepel', { ...root, text: 'Keep your distance' }),
});

const weightWaveRecipe = defineRecipe({
  contract: weightWaveContract,
  skip: ['text'],
  build: (_s, root) => h('WeightWave', { ...root, text: 'Feel the weight' }),
});

const rollTextRecipe = defineRecipe({
  contract: rollTextContract,
  skip: ['text'],
  build: (_s, root) => h('RollText', { ...root, text: 'Explore' }),
});

const pointerTrailRecipe = defineRecipe({
  contract: pointerTrailContract,
  skip: ['items', 'spacing'],
  build: (_s, root) =>
    h(
      'PointerTrail',
      {
        ...root,
        items: [
          { value: 'idea', label: 'Idea', icon: '💡' },
          { value: 'form', label: 'Form', icon: '📐' },
          { value: 'detail', label: 'Detail', icon: '🔍' },
          { value: 'ship', label: 'Ship', icon: '📦' },
        ],
      },
      'Move across this area',
    ),
});

const logoCarouselRecipe = defineRecipe({
  contract: logoCarouselContract,
  skip: ['items', 'columns', 'interval'],
  build: (_s, root) =>
    h('LogoCarousel', {
      ...root,
      items: [
        { value: 'vue', label: 'Vue' },
        { value: 'react', label: 'React' },
        { value: 'tokens', label: 'Tokens' },
        { value: 'themes', label: 'Themes' },
        { value: 'motion', label: 'Motion' },
        { value: 'access', label: 'Access' },
      ],
    }),
});

const preloaderRecipe = defineRecipe({
  contract: preloaderContract,
  skip: ['progress', 'label'],
  build: (_s, root) =>
    h('Preloader', { ...root, progress: 40, label: 'Loading' }, 'Your workspace is ready'),
});

const flipGridRecipe = defineRecipe({
  contract: flipGridContract,
  skip: ['items', 'allLabel', 'columnOptions', 'columnsLabel'],
  build: (_s, root) =>
    h('FlipGrid', {
      columnOptions: [4, 2],
      ...root,
      items: [
        { value: 'paper', label: 'Paper', group: 'Matter' },
        { value: 'glass', label: 'Glass', group: 'Matter' },
        { value: 'grid', label: 'Grid', group: 'Form' },
        { value: 'type', label: 'Type', group: 'Form' },
      ],
    }),
});

const floatingMenuRecipe = defineRecipe({
  contract: floatingMenuContract,
  skip: ['label', 'items'],
  build: (_s, root) =>
    h('FloatingMenu', {
      ...root,
      label: 'Menu',
      items: [
        { value: 'idea', label: 'Idea', icon: '💡' },
        { value: 'form', label: 'Form', icon: '📐' },
        { value: 'detail', label: 'Detail', icon: '🔍' },
        { value: 'ship', label: 'Ship', icon: '📦' },
      ],
    }),
});

const underlayNavRecipe = defineRecipe({
  contract: underlayNavContract,
  skip: ['label', 'items'],
  build: (_s, root) =>
    h(
      'UnderlayNav',
      {
        ...root,
        label: 'Menu',
        items: [
          { value: 'idea', label: 'Idea', icon: '💡' },
          { value: 'form', label: 'Form', icon: '📐' },
          { value: 'detail', label: 'Detail', icon: '🔍' },
          { value: 'ship', label: 'Ship', icon: '📦' },
        ],
      },
      'Page content',
    ),
});

const slideshowRecipe = defineRecipe({
  contract: slideshowContract,
  skip: ['items', 'previousLabel', 'nextLabel'],
  build: (_s, root) =>
    h('Slideshow', {
      'aria-label': 'Steps',
      ...root,
      items: [
        { value: 'one', title: 'Observe', description: 'Look a little slower.' },
        { value: 'two', title: 'Organise', description: 'Everything finds its place.' },
        { value: 'three', title: 'Review', description: 'One last look.' },
      ],
    }),
});

const splitRevealRecipe = defineRecipe({
  contract: splitRevealContract,
  skip: ['openLabel', 'closeLabel'],
  build: (_s, root) => h('SplitReveal', { ...root }, 'The new collection'),
});

const pixelRevealRecipe = defineRecipe({
  contract: pixelRevealContract,
  skip: [],
  build: (_s, root) => h('PixelReveal', { ...root }, 'Pixel by pixel'),
});

const radialGalleryRecipe = defineRecipe({
  contract: radialGalleryContract,
  skip: ['items', 'value', 'defaultValue'],
  build: (_s, root) =>
    h('RadialGallery', {
      'aria-label': 'Gallery',
      ...root,
      items: [
        { value: 'idea', label: 'Idea', icon: '💡' },
        { value: 'form', label: 'Form', icon: '📐' },
        { value: 'detail', label: 'Detail', icon: '🔍' },
        { value: 'ship', label: 'Ship', icon: '📦' },
      ],
    }),
});

export const recipes: Recipe[] = [
  textRepelRecipe,
  weightWaveRecipe,
  rollTextRecipe,
  pointerTrailRecipe,
  logoCarouselRecipe,
  preloaderRecipe,
  flipGridRecipe,
  floatingMenuRecipe,
  underlayNavRecipe,
  slideshowRecipe,
  splitRevealRecipe,
  pixelRevealRecipe,
  radialGalleryRecipe,
  tactileButtonRecipe,
  odometerRecipe,
  wavyTextRecipe,
  loaderRecipe,
  borderBeamRecipe,
  foilRecipe,
  signatureRecipe,
  progressRingRecipe,
  burstRecipe,
  knobRecipe,
  cardDeckRecipe,
  thumbnailCarouselRecipe,
  progressCarouselRecipe,
  coverflowRecipe,
  carouselRecipe,
  quantityStackRecipe,
  crossingListRecipe,
  bookingFlowRecipe,
  stageDetailRecipe,
  gatherSelectRecipe,
  magnifierRecipe,
  processRingRecipe,
  transferBridgeRecipe,
  depthTrailRecipe,
  approvalStampRecipe,
  tideMenuRecipe,
  prismViewsRecipe,
  layerRevealRecipe,
  beamLinkRecipe,
  splitFlapRecipe,
  accordionGalleryRecipe,
  expandingCardsRecipe,
  stackingCardsRecipe,
  swapGridRecipe,
  cardFanRecipe,
  dropZoneRecipe,
  scrollFadeRecipe,
  receiptRecipe,
  highlightRecipe,
  shimmerTextRecipe,
  textSwapRecipe,
  typewriterRecipe,
  scrambleTextRecipe,
  marqueeRecipe,
  magneticRecipe,
  compareSliderRecipe,
  flipCardRecipe,
  veilRecipe,
  glideNavRecipe,
  dockRecipe,
  cardStackRecipe,
  morphIslandRecipe,
  orbitMenuRecipe,
  sortableListRecipe,
  statusButtonRecipe,
  reveal,
  textReveal,
  countUp,
  spotlightCard,
  holdButton,
  tag,
  rating,
  segmentedControl,
  stepper,
  timeline,
  drawer,
  button,
  buttonGroup,
  iconButton,
  link,
  toggleButton,
  spinner,
  alert,
  badge,
  progress,
  skeleton,
  toast,
  emptyState,
  field,
  input,
  textarea,
  nativeSelect,
  checkbox,
  radioGroup,
  switchRecipe,
  select,
  combobox,
  slider,
  dialog,
  alertDialog,
  popover,
  dropdownMenu,
  tooltip,
  tabs,
  accordion,
  breadcrumbs,
  pagination,
  avatar,
  card,
  list,
  table,
  stack,
  container,
  grid,
  aspectRatio,
  divider,
  visuallyHidden,
  numberInput,
  passwordInput,
  otpInput,
  inputGroup,
  fieldset,
  listbox,
  multiSelect,
  calendar,
  datePicker,
  fileUpload,
  tree,
  meterGroup,
  avatarGroup,
  toolbar,
  splitter,
  scrollTop,
  contextMenu,
].sort((a, b) => a.name.localeCompare(b.name));

export const recipeBySlug = (slug: string): Recipe | undefined =>
  recipes.find((r) => r.slug === slug);
