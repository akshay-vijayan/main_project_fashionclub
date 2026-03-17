import React from 'react'
import { useState } from 'react';

function Radiobutton() {
    const [selectedOption, setSelectedOption] = useState("");
  return (

    <>
    {/* <input type="radio" id="option1" name="choice">
<label for="option1">Option 1</label> */}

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




    <h1>another</h1>
    <input type="radio" name="choice" id="option5"/>
    <label htmlFor="option5">option5</label>

    

    </>
  )
}

export default Radiobutton