import React from 'react'
import { useState } from 'react';

function Radiobutton() {
    const [selectedOption, setSelectedOption] = useState("");
  return (

    <>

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
    <input type="radio" name="choice" id="option5" style={{appearance:"none",width:"20px",height:"20px",borderRadius:"50%",border:"2px solid black"}}/>M
    <label htmlFor="option5">option5</label>
{/* input[type="radio"] {
    appearance: none;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    border: 2px solid #000;
    display: inline-block;
} */}
    

    </>
  )
}

export default Radiobutton