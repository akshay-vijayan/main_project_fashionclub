import React from 'react'
import { useState } from 'react';

function Radiobutton() {
    import { useState } from "react";
    const [selectedOption, setSelectedOption] = useState("");
  return (
    <>

function RadioExample() {

  return (
    <div>
      <h3>Select an option:</h3>
      <label>
        <input
          type="radio"
          value="option1"
          checked={selectedOption === "option1"}
          onChange={(e) => setSelectedOption(e.target.value)}
        />
        Option 1
      </label>
      <br />
      <label>
        <input
          type="radio"
          value="option2"
          checked={selectedOption === "option2"}
          onChange={(e) => setSelectedOption(e.target.value)}
        />
        Option 2
      </label>
      <br />
      <p>Selected: {selectedOption || "None"}</p>
    </div>
  );
}

export default RadioExample;


    </>
  )
}

export default Radiobutton