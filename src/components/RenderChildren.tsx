import { Title } from '@solidjs/meta';
import { children, ParentProps, Show } from 'solid-js';

export default function RenderChildren(props: ParentProps<{}>) {
  const resolved = children(() => props.children);
  return (
    <>
      <Title>{resolved()} - Something</Title>
    </>
  );
}
