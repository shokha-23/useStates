import React, { useState } from 'react'

const Colorcomp = () => {
    const [color, setColor] = useState("green")
    function handlecolor() {
        setColor(color === "green" ? "red" : "green")
    }
  return (
    <div>
        <p style={{color: color}}>{color}</p>
      <button onClick={handlecolor}>Change color</button>
    </div>
  )
}

export default Colorcomp
