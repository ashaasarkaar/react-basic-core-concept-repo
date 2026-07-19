import './App.css'
export default function Actor({actor}){
    console.log(actor.name)
    return (
        <div className="footballer">
            <h2>Name: {actor.name}</h2>
            <h3>Age: {actor.age}</h3>
        </div>
    )
}