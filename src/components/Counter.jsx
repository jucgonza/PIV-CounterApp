import { useState } from 'react';
import './Counter.css';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div id="counter-container">
        <button onClick={ () => setCount(count + 1)}>&#x25B2;</button>
        <span id="counter-value">{count}</span>
        <button onClick={ () => setCount(count - 1)}>&#9660;</button>
    </div>
  )
}

export default Counter