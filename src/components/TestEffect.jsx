import { useEffect } from 'react'

export default function TestEffect() {
    useEffect(()=>{
        // Faire appel a une api
        console.log("montage du composant Test Effect")
        document.addEventListener("mousemove",bouge)
       return ()=>{
        // detruire l'ecouteur d'evenement
        document.removeEventListener("mousemove",bouge)
            console.log("demoantage du composant test effect")
        }

    },[])

   

    function bouge(e){
        console.log(e)
    }
    return (
        <div>TestEffect</div>
    )
}
