import { useState } from 'react';
import './Counter.css';

function Counter() {
    // It has its own state to manage the count and uses localStorage to get default value
    const [count, setCount] = useState(window.localStorage.getItem('counterValue') ? parseInt(window.localStorage.getItem('counterValue')) : 0);

    // Function to increment the counter and update localStorage
    const incrementCounter = () => {
        setCount(count + 1);
        window.localStorage.setItem('counterValue', count + 1);
    }

    // Function to decrement the counter and update localStorage
    const decreaseCounter = () => {
        setCount(count - 1);   
        window.localStorage.setItem('counterValue', count - 1);
    }

    // Renders the counter component with buttons to incremente and decrement the value
    return (
        <div id="counter-container">
            <button id="counter-up" className="counter-button" onClick={incrementCounter}>&#x25B2;</button>
            <span id="counter-value">{count}</span>
            <button id="counter-down" className="counter-button" onClick={decreaseCounter}>&#9660;</button>
        </div>
    )
}

export default Counter