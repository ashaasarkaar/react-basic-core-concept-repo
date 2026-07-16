
import './App.css'

/**
 * For Adding style inJSX, we will apply 3 CSS methode
 * 1. add with className by outside css page
 * 2. giving style with object like CSS
 * 3. direct CSS a design diye kaj kora
 * 4. ak e component akadhik bar use kora
 */

function App() {
 return(
  <>
    <Developer></Developer>
    <Tabu></Tabu>
    <Tabu2></Tabu2>
    <Employee name='Salaat' tech='JS'></Employee>
      <Employee  name='Azaan' tech='Python'></Employee>
        <Employee  name='Ebadot' tech='Java'></Employee>
        <Company name='Ryans' branch='Rajshahi'></Company>
        <Company name='Tech Diversity' branch='Dhaka'></Company>
        <Company name='Salaat Tech' branch='Rajshahi'></Company>
        
  </>
 )

}


function Developer(){

    return(
      //1. add with className by outside css page
      <div className='person'>
        <h4 className='person'>name: </h4>
        <p className='person'>tech:</p>
      </div>
    )
}

const Tabu = () =>{
    const design = {
      backgroundColor : "green",
      borderRadius : '10px',
      padding : '20px',
      fontSize : '50px',
    }

    return(
      <h3 style={design}>salaat</h3>
    )
}

const Tabu2 = () =>{
  return(
    <div style={{border: '3px solid purple', borderRadius: '20px', padding: '10px'}}>
      <p style={{color:'red'}}>She is Very Cute</p>
      <p style={{color:'blue'}}>She is My Everything</p>
      <p style={{color:'green'}}>I love her too much</p>
    </div>
  )
}

//For using same Component with multiple Times START
const Employee = (props) =>{
  console.log(props)
  return(
    <div style={{border:"5px solid yellow", borderRadius: "15px", marginTop: '5px'}}>
      <h4>Name : {props.name}</h4>
      <h5>Tech : {props.tech}</h5>
    </div>
  )
}

//For using same Component with multiple Times END
const Company =({name, branch})=>{
  return(
    <div style={{border:"4px solid red", borderRadius:'15px',marginTop:'10px',width:'500px',margin:'10px auto',}}>
    <h1>company : {name}</h1>
    <h2 style={{color:'purple'}}>Branch: {branch}</h2>
    </div>
  )
}
//ways of using props as a variable with Object START



export default App