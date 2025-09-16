import React, { useContext, useState } from "react";
import { NameContext } from "../context/nameContex";

const Header = () => {
  const { name, setName } = useContext(NameContext);
  const [nameInput, setNameInput] = useState('');

  const handleSubmit = () =>{
    setName(nameInput)
  }

  return (
    <>
      <div>
        <h1> Welcome, {name || "Anonymous"}. I'm the header</h1>
      </div>

      <input type="text" 
      placeholder="Enter your name"
      value={name}
      onChange={(e) => setNameInput(e.target.value) }/>

      <button onClick={handleSubmit}>Update</button>
    </>
    
  );
};

export default Header;
