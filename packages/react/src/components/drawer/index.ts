// A drawer is a dialog docked to an edge: only the surface differs.
export {
  Dialog as Drawer,
  DialogClose as DrawerClose,
  DialogDescription as DrawerDescription,
  DialogTitle as DrawerTitle,
  DialogTrigger as DrawerTrigger,
} from '../dialog/index.ts';
export type {
  DialogCloseProps as DrawerCloseProps,
  DialogDescriptionProps as DrawerDescriptionProps,
  DialogProps as DrawerProps,
  DialogTitleProps as DrawerTitleProps,
  DialogTriggerProps as DrawerTriggerProps,
} from '../dialog/index.ts';
export { DrawerContent } from './DrawerContent.tsx';
export type { DrawerContentProps } from './DrawerContent.tsx';
