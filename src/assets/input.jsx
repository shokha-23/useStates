import React, { useState } from 'react'

const InputComp = () => {
    const [text, setText] = useState("")
    return (
        <div>
            <input type="text" placeholder='name' onChange={(e) => setText(e.target.value)} />
            <p>salom: {text ? text:' mehmon'}</p>
        </div>
    )
}

export default InputComp
