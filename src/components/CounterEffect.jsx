import { useEffect, useState } from 'react';

function CounterEffect() {  
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log("useEffect called because count changed:", count);
        document.title = `Count: ${count}`;
    }, [count]);

    return (
        <div className="counter-effect">
            <h2>Counter: {count}</h2>
            <button onClick={() => setCount(count + 1)}>Increment</button>
        </div>
    );
}
export default CounterEffect;
