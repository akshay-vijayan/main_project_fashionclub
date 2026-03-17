import React from 'react'

function Select() {

    import React, { useState } from "react";

const App = () => {
  const [formData, setFormData] = useState({
    model: "",
    year: "",
    color: "",
  });

  const colors = ["Red", "Blue", "Green"]; // Example colors from the Color model

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
    // You can now send the formData object to your backend
  };

  return (
   
  );
};

export default App;

  return (
    <></>
  )
}

export default Select