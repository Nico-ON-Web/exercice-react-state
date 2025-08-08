import { useState } from "react"


export default function Input({setParent}) {

    const [value, setValue] = useState("")

    function handleChange(event){
        setValue(event.target.value)
        setParent(event.target.value)
    }

    return (
        <div>
            <input type="text" name="texte" id="texte" onChange={handleChange}/>
            <p>{value}</p>
        </div>
    )
}
