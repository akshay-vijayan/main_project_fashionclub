import React from 'react'
import React, { useState } from "react";

function Select() {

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
    <> <div>
    <h2>Form Example</h2>
    <form onSubmit={handleSubmit}>
      <div>
        <label>
          Model:
          <input
            type="text"
            name="model"
            value={formData.model}
            onChange={handleInputChange}
            required
          />
        </label>
      </div>
      <div>
        <label>
          Year:
          <input
            type="number"
            name="year"
            value={formData.year}
            onChange={handleInputChange}
            required
          />
        </label>
      </div>
      <div>
        <label>
          Color:
          <select
            name="color"
            value={formData.color}
            onChange={handleInputChange}
            required
          >
            <option value="" disabled>
              Select a color
            </option>
            {colors.map((color, index) => (
              <option key={index} value={color}>
                {color}
              </option>
            ))}
          </select>
        </label>
      </div>
      <button type="submit">Submit</button>
    </form>
  </div></>
  )
}
}
export default Select