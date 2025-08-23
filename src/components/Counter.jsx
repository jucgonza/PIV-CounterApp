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

    // Function to reset the counter to zero and update localStorage
    const resetCounter = () => {
        setCount(0);
        window.localStorage.setItem('counterValue', 0); 
    }

    // Renders the counter component with buttons to incremente, decrement and reset the value
    return (
        <div id="counter-container" className="flex flex-col items-center">
            <button id="counter-up" className="counter-button" onClick={incrementCounter}>&#x25B2;</button>
            <span id="counter-value" className="my-2">{count}</span>
            <button id="counter-down" className="counter-button" onClick={decreaseCounter}>&#9660;</button>
            <button id="counter-reset" className="counter-button mt-3" onClick={resetCounter}>&#8634;</button>
        </div>
    )
}

export default Counter