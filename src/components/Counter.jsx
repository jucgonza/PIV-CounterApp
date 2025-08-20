import { useState } from 'react';
import './Counter.css';

function Counter() {
    const [count, setCount] = useState(window.localStorage.getItem('counterValue') ? parseInt(window.localStorage.getItem('counterValue')) : 0);

    const incrementCounter = () => {
        setCount(count + 1);
        window.localStorage.setItem('counterValue', count + 1);
    }

    const decreaseCounter = () => {
        setCount(count - 1);   
        window.localStorage.setItem('counterValue', count - 1);
    }

    return (
        <div id="counter-container">
            <button onClick={incrementCounter}>&#x25B2;</button>
            <span id="counter-value">{count}</span>
            <button onClick={decreaseCounter}>&#9660;</button>
        </div>
    )
}

export default Counter