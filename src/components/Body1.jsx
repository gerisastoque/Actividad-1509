import React, { useContext } from 'react'
import { NameContext } from '../context/nameContex';

const Body1 = () => {
    const { name } = useContext(NameContext);
  
    return (
      <p>
        I'm the ProfileChild of the Profile of {name || "Anonymous"}
      </p>
    );
}

export default Body1