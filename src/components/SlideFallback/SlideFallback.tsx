import { Slide } from '#components/Slide/Slide';

export function SlideFallback() {
  return (
    <Slide isPending>
      <output>Loading</output>
    </Slide>
  );
}
