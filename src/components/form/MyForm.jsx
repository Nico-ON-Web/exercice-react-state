import React, { useState } from 'react'

export default function MyForm() {

    const [nom,setNom] = useState("");
    const [email,setEmail] = useState("")
    const [message,setMessage] = useState("")

    const [modalVisibility, setModalVisibility] = useState(false)

    function handleClick(){
        setModalVisibility(true)
        //alert(`Vos informations : \n Email : ${email}\nNom : ${nom}\nMessage: ${message}`)
    }

  return (
    <div>
        {
            modalVisibility && <><div className="modale">
                <h3>Vos informations</h3>
                <h2>Nom: {nom}</h2>
                <h2>Email: {email}</h2>
                <p>Votre message : {message}</p>

                <button onClick={()=>{setModalVisibility(false)}}>Close</button>
            </div>
            <div className="mask" onClick={()=>{setModalVisibility(false)}}></div></>
        }
        <div>
            <label htmlFor="email">Votre email</label>
            <input type="email" name="email" id="email" value={email} onChange={(e)=>{setEmail(e.target.value)}}/>
        </div>
        <div>
            <label htmlFor="nom">Votre nom</label>
            <input type="text" name="nom" id="nom" value={nom} onChange={(e)=>{setNom(e.target.value)}}/>
        </div>
        <div>
            <label htmlFor="message">Votre message</label>
            <textarea name="message" id="message" value={message} onChange={(e)=>{setMessage(e.target.value)}}></textarea>
        </div>

        <button onClick={handleClick}>Envoyer</button>
    </div>
  )
}
