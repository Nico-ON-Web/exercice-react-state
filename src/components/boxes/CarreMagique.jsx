import React, { useState } from 'react'

export default function CarreMagique() {
    const [color,setColor] = useState("rgb(0,0,0)")
    
    function randomizeColor(){
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        return `rgb(${r},${g},${b})`
    }

    function handleClick(){
        setColor(randomizeColor())
    }
    return (
        <div onClick={handleClick} style={{backgroundColor: color}} className='carre-magique'>

        </div>
    )
}
