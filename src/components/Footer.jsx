import React, { useContext } from 'react'
import { NameContext } from '../context/nameContex'


const Footer = () => {

        const {name} = useContext(NameContext);

  return (
    <h1>You're on the footer {name || "Anonymous"}</h1>
  )
}

export default Footer