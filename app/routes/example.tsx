import { Section, Title } from './home/styles';

/** Single-view page: not every route needs the desktop/mobile split. */
export default function Example() {
  return (
    <Section>
      <Title>Example Page</Title>
      <p>A responsive page that does not need the desktop/mobile file split.</p>
    </Section>
  );
}
