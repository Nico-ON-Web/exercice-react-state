import { useState } from "react"


export default function Saisie({upadteParent}) {
    const [value,setValue] = useState("")
    function handleChange(e){
        setValue(e.target.value)
        upadteParent(e.target.value)
    }
    return (
        <div>
            <input type="text" value={value} onChange={handleChange}/>
            <p>{value}</p>
        </div>
    )
}
