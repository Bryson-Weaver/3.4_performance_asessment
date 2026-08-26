import React, {useState} from "react";
import InputForm from "./InputForm";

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