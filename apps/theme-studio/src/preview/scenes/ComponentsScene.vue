<script setup lang="ts">
import {
  TAccordion,
  TAccordionContent,
  TAccordionItem,
  TAccordionTrigger,
  TAlert,
  TBadge,
  TBreadcrumbItem,
  TBreadcrumbs,
  TButton,
  TCheckbox,
  TDialog,
  TDialogClose,
  TDialogContent,
  TDialogDescription,
  TDialogTitle,
  TDialogTrigger,
  TInput,
  TPagination,
  TProgress,
  TRadio,
  TRadioGroup,
  TSlider,
  TStack,
  TSwitch,
  TTab,
  TTabList,
  TTabPanel,
  TTabs,
} from '@tessen-ui/vue';
import Piece from './Piece.vue';
import ThemeSummary from './ThemeSummary.vue';

defineProps<{ revision: string }>();
</script>

<template>
  <ThemeSummary :revision="revision" />

  <div class="gallery">
    <Piece category="Acciones" name="Button" description="Una acción, una intención.">
      <TStack gap="3" align="center">
        <TStack direction="horizontal" gap="2" wrap justify="center">
          <TButton>Principal</TButton>
          <TButton variant="outline">Explorar</TButton>
        </TStack>
        <TStack direction="horizontal" gap="2" wrap justify="center">
          <TButton variant="secondary" size="sm">Secundario</TButton>
          <TButton variant="ghost" size="sm">Fantasma</TButton>
          <TButton tone="danger" size="sm">Eliminar</TButton>
        </TStack>
      </TStack>
    </Piece>

    <Piece category="Formularios" name="Input" description="Texto, con su error a la vista.">
      <TStack gap="2" class="fill">
        <TInput aria-label="Correo" type="email" placeholder="tu@correo.com" />
        <TInput aria-label="Contraseña" invalid type="password" default-value="1234" />
        <p class="error">Usa al menos 8 caracteres.</p>
      </TStack>
    </Piece>

    <Piece
      category="Formularios"
      name="Switch y Checkbox"
      description="Encendido, apagado o parte."
    >
      <TStack gap="3">
        <TSwitch default-checked>Notificaciones</TSwitch>
        <TCheckbox default-checked>Recordarme</TCheckbox>
        <TCheckbox indeterminate>Algunos proyectos</TCheckbox>
      </TStack>
    </Piece>

    <Piece category="Formularios" name="RadioGroup" description="Una sola opción entre varias.">
      <TRadioGroup aria-label="Plan" default-value="pro">
        <TRadio value="free">Gratis</TRadio>
        <TRadio value="pro">Pro</TRadio>
        <TRadio value="team">Equipo</TRadio>
      </TRadioGroup>
    </Piece>

    <Piece category="Formularios" name="Slider" description="Un valor dentro de un rango.">
      <TSlider label="Volumen" :default-value="40" class="fill" />
    </Piece>

    <Piece category="Feedback" name="Progress" description="Cuánto falta para terminar.">
      <TStack gap="4" class="fill">
        <TProgress aria-label="Subida" :value="60" />
        <TProgress aria-label="Éxito" tone="success" :value="85" />
        <TProgress aria-label="Peligro" tone="danger" size="sm" :value="35" />
      </TStack>
    </Piece>

    <Piece category="Feedback" name="Alert" description="Avisos que explican qué ha pasado.">
      <TStack gap="2" class="fill">
        <TAlert tone="success" title="Guardado">Los cambios están publicados.</TAlert>
        <TAlert tone="danger" title="No se pudo guardar">Revisa tu conexión.</TAlert>
      </TStack>
    </Piece>

    <Piece category="Datos" name="Badge" description="Estados en una palabra.">
      <TStack direction="horizontal" gap="2" wrap justify="center">
        <TBadge tone="neutral">Neutro</TBadge>
        <TBadge tone="brand">Marca</TBadge>
        <TBadge tone="success">Correcto</TBadge>
        <TBadge tone="warning">Aviso</TBadge>
        <TBadge tone="danger">Error</TBadge>
        <TBadge tone="info">Info</TBadge>
        <TBadge variant="solid" tone="brand">Sólido</TBadge>
        <TBadge variant="outline" tone="success">Contorno</TBadge>
      </TStack>
    </Piece>

    <Piece category="Overlays" name="Dialog" description="Pide confirmación antes de seguir.">
      <TDialog>
        <TDialogTrigger class="t-button" data-variant="primary" data-size="md" data-tone="default"
          >Abrir diálogo</TDialogTrigger
        >
        <TDialogContent>
          <TDialogTitle>¿Eliminar proyecto?</TDialogTitle>
          <TDialogDescription>Esta acción no se puede deshacer.</TDialogDescription>
          <TDialogClose>Cancelar</TDialogClose>
        </TDialogContent>
      </TDialog>
    </Piece>

    <Piece category="Estructura" name="Tabs" description="Varias vistas en el mismo sitio.">
      <TTabs default-value="b" class="fill">
        <TTabList aria-label="Secciones">
          <TTab value="a">Cuenta</TTab>
          <TTab value="b">Facturas</TTab>
          <TTab value="c">Equipo</TTab>
        </TTabList>
        <TTabPanel value="a">Datos de tu cuenta.</TTabPanel>
        <TTabPanel value="b">Tu próxima factura llega el día 1.</TTabPanel>
        <TTabPanel value="c">Tres personas en el equipo.</TTabPanel>
      </TTabs>
    </Piece>

    <Piece category="Estructura" name="Pagination" description="Dónde estás y cuánto queda.">
      <TStack gap="4" align="center">
        <TBreadcrumbs>
          <TBreadcrumbItem href="#">Inicio</TBreadcrumbItem>
          <TBreadcrumbItem href="#">Proyectos</TBreadcrumbItem>
          <TBreadcrumbItem current>Rediseño</TBreadcrumbItem>
        </TBreadcrumbs>
        <TPagination aria-label="Resultados" :page-count="4" :default-page="2" />
      </TStack>
    </Piece>

    <Piece category="Estructura" name="Accordion" description="El detalle, cuando se pide.">
      <TAccordion :default-value="['uno']" variant="bordered" class="fill">
        <TAccordionItem value="uno">
          <TAccordionTrigger>¿Puedo cambiarlo?</TAccordionTrigger>
          <TAccordionContent>Sí: exporta y sustituye el archivo.</TAccordionContent>
        </TAccordionItem>
        <TAccordionItem value="dos">
          <TAccordionTrigger>¿Hay modo oscuro?</TAccordionTrigger>
          <TAccordionContent>Cada tema define claro y oscuro.</TAccordionContent>
        </TAccordionItem>
      </TAccordion>
    </Piece>
  </div>
</template>
