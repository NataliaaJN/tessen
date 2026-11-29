import { Slideshow } from '@tessen-ui/react';

const items = [{"value":"one","title":"Observe","description":"Look a little slower."},{"value":"two","title":"Organise","description":"Everything finds its place."},{"value":"three","title":"Review","description":"One last look."}];

export default function Example() {
  return <Slideshow aria-label="Steps" items={items} />;
}
