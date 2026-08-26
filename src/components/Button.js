import { useState } from "react";

const Button = () => {
    const [count, setCount] = useState(0);
    
    const handleIncrement = () => {
        setCount(count + 1);
    };

    const handleDecrement = () => {
        if (count > 0){
            setCount(count - 1);
        }
    }

    return (
        <div>
            <p>You clicked {count} times</p>
            <button onClick={handleIncrement}>
                Increase Count
            </button>
            <button onClick={handleDecrement}>
                Decrease Count
            </button>
        </div>
    );
}

export default Button;