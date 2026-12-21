import React, { useEffect, useState } from 'react'

const NewInput = () => {
    const [text, setText] = useState(() => localStorage.getItem("myInput") || "");

    useEffect(() => {
        localStorage.setItem("myInput", text);
    }, [text]);
    return (
        <div>

            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type something..."
            />
        </div>
    )
}

export default NewInput