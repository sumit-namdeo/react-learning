import React, { useState } from 'react'

export function Counter() {

    const [count, setCount] = useState(0)

    function handleAdd() {
        setCount(count + 1);
    }

    function handleSubtraction() {
        setCount(count - 1);
    }

    return (
        <>
            <div className="box">
                <div className="hello">
                    {count}
                </div>
                <button onClick={handleAdd} className="add">Add</button>
                <button onClick={handleSubtraction} className="sub">Subtract</button>

            </div>
        </>
    )
}
