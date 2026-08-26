import React, {useState} from "react";

// This is the InputForm component, which renders an input field and a submit button. It uses the useState hook to manage the input value state and provides a function to handle input changes and form submission. When the submit button is clicked, it calls the onSubmit prop function with the trimmed input value and resets the input field.
const InputForm = ({ onSubmit }) => {
    const [inputValue, setInputValue] = useState('');

    function handleInputChange (event) {
        setInputValue(event.target.value)
    }

    function handleSubmit() {
        if (inputValue.trim()) {
            onSubmit(inputValue.trim());
            setInputValue('');
        }
    }

    return (
        <div>
            <input type="text" value={inputValue} onChange={handleInputChange}/>
            <button onClick={handleSubmit}>Submit</button>
        </div>
    );
}

export default InputForm;