import { createSignal } from 'solid-js';
import './Counter.css';
import RenderChildren from './RenderChildren';
import { Title } from '@solidjs/meta';

export default function Counter() {
  const [count, setCount] = createSignal(12);
  return (
    <>
      <RenderChildren>TN {count()} TN</RenderChildren>
      <button
        class="increment"
        onClick={() => setCount(count() + 1)}
        type="button"
      >
        Clicks: {count()}
      </button>
    </>
  );
}
