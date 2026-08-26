import { useState } from "react";

// This is the Button component, which renders a button that increments or decrements a count when clicked. It uses the useState hook to manage the count state and provides two buttons for increasing and decreasing the count. The current count is displayed in a paragraph element.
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
    // The component returns a div containing a paragraph that displays the current count and two buttons for incrementing and decrementing the count. The onClick event handlers for the buttons call the respective functions to update the count state.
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