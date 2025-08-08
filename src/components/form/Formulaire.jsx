import { useState } from "react"


export default function Formulaire() {
  const [nom,setNom] = useState("")
  const [email,setEmail] = useState('')
  const [message, setMessage] = useState("")

  function changeEmail(e){
    setEmail(e.target.value)
  }
  function changeNom(e){
    setNom(e.target.value)
  }

  function changeMessage(e){
    setMessage(e.target.value)
  }

  function handleClick(){
    alert(`Vos informations: \nVotre nom: ${nom}\nVotre email: ${email}\nVotre message:${message} `)
  }
  
  return (

    <div>
      <div>
        <label htmlFor="nom">votre nom</label>
        <input type="text" name="nom" id="nom" onChange={changeNom} />
      </div>
      <div>
        <label htmlFor="email">Votre email</label>
        <input type="email" name="email" id="email" onChange={changeEmail}/>
      </div>
      <div>
          <label htmlFor="message">Votre message</label>
          <textarea name="message" id="message" onChange={changeMessage}></textarea>
      </div>
      <button onClick={handleClick}>Envoyer</button>
    </div>
    
  )
}
