import React, {useState} from "react";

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