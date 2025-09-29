import React, { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);

    const increment = () => {
        if (count < 10) {
            setCount(count + 1);
        }
    };
    const decrement = () => {
        if (count > 0) {
            setCount(count - 1);
        }
    };

    const reset = () => {
        setCount(0);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginTop: '50px' }}>
            <h2>Counter: {count}</h2>
            <div >
                <button onClick={decrement} disabled={count === 0}>Decrement</button>
                <button onClick={increment} disabled={count === 10}>Increment</button>
                <button onClick={reset}>Reset</button>
            </div>
            
            <div>
                {count === 10 && <p style={{ color: 'red' }}>Maximum limit reached</p>}
            </div>
        </div>
    );
}

export default Counter;