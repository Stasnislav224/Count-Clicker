import { useState } from "react";

export default function Counter () {
    const [count, setCount] = useState(0);

    const resetCount = () => {
        setCount(0);
    }

    const minusCount = () => {
        setCount(count - 1);
    }

    const plusCount = () => {
        setCount(count + 1);
    }

    return (
        <>
            <h1 className="counter__title">{count}</h1>
            <div className="counter__btn-block">
                <button type="button" onClick={minusCount}>-1</button>
                <button type="button" onClick={resetCount}>Reset</button>
                <button type="button" onClick={plusCount}>+1</button>
            </div>
        </>
    );
}