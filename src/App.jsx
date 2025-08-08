
import { useState } from "react"
import Input from "./components/selector/Input"
import Quantity from "./components/selector/Quantity"
import CarreMagique from './components/boxes/CarreMagique';
import Formulaire from './components/form/Formulaire';
import MyForm from "./components/form/MyForm";
import TestEffect from "./components/TestEffect";



function App() {

  const [parentValue, setParentValue] = useState("")

  const [isVisible, setIsVisible] = useState(true)

  //useEffect Prend 2 parametres : callback une fonction qui sera excutée (setup function) et un tableau de dépendance
  /*
  useEffect(()=>{
    // au montage du composant
    console.log("dans le use effect", nombre)

    // fonction de netoyage (cleanup function ) => s'excute au demontage du composant
    return ()=>{
      console.log("dans la fonction de netoyage du useEffect")
    }

  },[])*/

  return (
    <>
      <h1>Exercices sur l'ETAT (state)</h1>
      <h2>Un selecteur de quantité</h2>
      <Quantity/>     
      <h2>Un input dont on ecoute le changement</h2>
      <h3>{parentValue}</h3>
      <Input setParent={setParentValue}/>
      <h3>Carré magique</h3>
      <CarreMagique/>
      <h3>Mon Formulaire</h3>
      <MyForm/>
      <h3>Demonstration du useEffect</h3>
      <button onClick={()=>{setIsVisible(false)}}>Change le nombre</button>
      {isVisible &&
      <TestEffect/>}
    </>
  )
}

export default App
