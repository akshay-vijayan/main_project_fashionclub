import React from 'react'
import { useState } from "react";

function Checkbox() {
    // const [selectedItems, setSelectedItems] = useState({});
     {/* // Object to store selected items */}
    //  console.log(selectedItems)
  
    // const items = ["Item 1", "Item 2", "Item 3"];
     {/* // Example checkbox items */}

     
    //  const handleCheckboxChange = (e) => {
      //  const { name, checked } = e.target;
    //    console.log(name,checked)
   
      //  setSelectedItems((prev) => ({
        //  ...prev,
        //  [name]: checked, // Add or remove item based on checkbox state
      //  }));
    //  };
 
    //  const handleSubmit = () => {
      //  const selected = Object.keys(selectedItems)
      //  console.log(selected)
      //  const x=selected.filter((item) => selectedItems[item]);
      //  console.log(x)
    //    console.log("Selected Items:", selected);
    //  };


     const [selectedItem, setSelectedItem] = useState({[]); // Object to store selected items

     const item = [
       { id: 1, name: "Item 1" },
       { id: 2, name: "Item 2" },
       { id: 3, name: "Item 3" },
       { id: 4, name: "Item 3" },
     ]; // List of objects
   
    //  const handleCheckbox = (e) => {
    //    const { name, checked } = e.target;
   
    //    setSelectedItem((prev) => ({
    //      ...prev,
    //      [name]: checked, // Add or remove item based on checkbox state
    //    }));
    //  };
   
    //  const handleSubmmit = () => {
    //    const selected = Object.keys(selectedItem)
    //    const y =selected.filter((key) => selectedItem[key]);
    //    const listofitems=item.filter((obj)=>{
    //              return y.includes(obj.name)

    //    })
    //    console.log("Selected Item:",listofitems); // Logs the selected item IDs or names
    //  };

// ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
        const handleCheckbox = (e, id) => {
  const { checked } = e.target;

  setSelectedItem((prev) => {
    if (checked) {
      return [...prev, id]; // Add item if checked
    } else {
      return prev.filter((selectedId) => selectedId !== id); // Remove item if unchecked
    }
  });
  // console.log("selected",selectedItem)
};







  return (
    <>
        <div>
          {/* <h2>Checkbox Example</h2>
          {items.map((item, index) => (
            <div key={index}>
              <input
                type="checkbox"
                name={item}
                checked={!!selectedItems[item]} // Ensure it's boolean
                onChange={handleCheckboxChange}
              />
              <label>{item}</label>
            </div>
          ))}
          <button onClick={handleSubmit}>Submit</button>
        </div>
        <div> */}





      {/* <h2>Checkbox Example with List of Objects</h2>
      {item.map((item) => (
        <div key={item.id} style={{marginBottom:"5px"}}>
          <input
            type="checkbox"
            name={item.name} // Using `name` for identification
            checked={!!selectedItem[item.name]} // Boolean value to reflect state
            onChange={handleCheckbox}
          />
          <div style={{display:"inline-block" ,paddingLeft:"55px"}}>
          <label>{item.name}</label>
          </div>
        </div>
      ))}
      <button onClick={handleSubmmit}>Submit</button> */}
    </div>
{/* ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc */}

<h1>new id check box</h1>

{item.map((item) => (
  <div key={item.id} style={{ marginBottom: "5px" }}>
    <input
      type="checkbox"
      checked={selectedItem.includes(item.id)} // Track selection by ID
      onChange={(e) => handleCheckbox(e, item.id)} // Pass ID to handler
    />
    <div style={{ display: "inline-block", paddingLeft: "55px" }}>
      <label>{item.name}</label>
    </div>
  </div>
))}












    </>
  )
}

export default Checkbox








