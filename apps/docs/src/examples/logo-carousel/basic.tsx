import { LogoCarousel } from '@tessen-ui/react';

const items = [{"value":"vue","label":"Vue"},{"value":"react","label":"React"},{"value":"tokens","label":"Tokens"},{"value":"themes","label":"Themes"},{"value":"motion","label":"Motion"},{"value":"access","label":"Access"}];

export default function Example() {
  return <LogoCarousel items={items} />;
}
