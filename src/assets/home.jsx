import React, { useState } from 'react'

const Home = () => {
    const [count, setCount] = useState(0)
    return (
        <div>
            <button onClick={() => setCount(count + 1)}>+plus</button>
            <button onClick={() => setCount(count - 1)}>-minuse</button>
            <button onClick={() => setCount(0)}>reset</button>

            <h1>{count}</h1>

            
        </div>
    )

}
export default Home
