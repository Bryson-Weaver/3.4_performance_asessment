import React, {useState} from "react";
import InputForm from "./InputForm";

// This is the ToDoList component, which renders a to-do list application. It uses the useState hook to manage the list of to-do items and provides functions to handle adding new items and deleting existing items. The component renders an InputForm for adding new items and displays the list of items with delete buttons for each item.
const ToDoList = () => {
    const [formData, setFormData] = useState([]);
    
    function handleDelete(index) {
        setFormData(formData => formData.filter((_, i) => i !== index));
    }

    return (
        <div>
            <h1>To-Do List</h1>
            <InputForm onSubmit={(inputValue) => setFormData([...formData, inputValue])} />
            <ul>
                {formData.map((item, index) => (
                    <li key={index}>{item}<button onClick={() => handleDelete(index)}>Delete</button></li>
                ))}
            </ul>
        </div>
    );
}

export default ToDoList;