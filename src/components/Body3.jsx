import React, { useContext } from 'react'
import { NameContext } from '../context/nameContex';

const Body3 = () => {
        const {name} = useContext(NameContext);
  
    return (
      <p>I'm the ProfileGrandChild of Profile, that means i'm the child of ProfileChild {name || "Anonymous"}</p>
    )
}

export default Body3
