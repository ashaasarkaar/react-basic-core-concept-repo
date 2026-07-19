
import './App.css'
import ToDo from './todo'
import Product from './product';
import ToDoTask from './todo_task';
import Food from './hungry';
import FootBaller from './footballer';
import Actor from './actor';
import Library from './library';
import Library2 from './library2';

/**
 * For Adding style inJSX, we will apply 3 CSS methode
 * 1. add with className by outside css page
 * 2. giving style with object like CSS
 * 3. direct CSS a design diye kaj kora
 * 4. ak e component akadhik bar use kora
 */

function App() {
  // const time = '50m';
  // const quantity = 20;
  // const cost = 100;
  // const footballers = ['Messi', 'Neimar', 'Ronaldo', 'Haland', 'Yamal'];

  // const actors = [
  //   {id:1, name:'Rittik Roushon', age:52},
  //   {id:2, name:'Tiger Shrof', age:36},
  //   {id:3, name:'Sharuk Khan', age:60},
  //   {id:4, name:'Siddharth', age:41},
  // ];

  // const books = [
  //   {id:1, name:'chemistry', price:220, quantity:'20pcs'},
  //   {id:2, name:'Phisics', price:340, quantity:'20pcs'},
  //   {id:3, name:'Mathmatics', price:671, quantity:'20pcs'},
  //   {id:4, name:'Biology', price:456, quantity:'20pcs'}
  // ]

  const books = [
    {id:1, name:'Biology', price:220, quantity:'20pcs'},
    {id:2, name:'Physics', price:350, quantity:'30pcs'},
    {id:3, name:'Chemistry', price:500, quantity:'40pcs'},
    {id:4, name:'Higher Math', price:754, quantity:'20pcs'},
  ]
  
 return(
  <>
  <Library2 books={books}></Library2>

  {/* <Library books={books}></Library> */}



  {/* {
    footballers.map(footballer => <FootBaller footballer = {footballer.toUpperCase()}></FootBaller>)
  } */}
  {/* {
    actors.map(actor => <Actor key= {actor.id} actor={actor}></Actor>)
  } */}
  {/* <Food type="Dessert" isHungry={true} name ="semai" cost={100}></Food>
  <Food type="FastFood" isHungry={false} name="pizza" cost={500}></Food>
  <Food type="Drinks" isHungry={true} name="cold-coffee" cost={50}></Food>
  <Food type="Rice" isHungry={true} name='Kacchi' cost={800}></Food> */}
    {/* <ToDoTask work='Learn JS' isDone={false} time={time}></ToDoTask>
    <ToDoTask work='Learn React' isDone={false}></ToDoTask>
    <ToDoTask  work='Learn HTML' isDone={true} time={time}></ToDoTask>
    <ToDoTask  work='Learn CSS' isDone={true} time='1 hour'></ToDoTask> */}
    {/* <Product name='AULA-S500' type='keyboard' Quantity={quantity}></Product>
    <Product name='PC POWER Fury Combo' type='keyboard'></Product>
    <Product name='Holy Quran' type='book'></Product>
    <Product name='Laptop Stand' type='tech'></Product> */}
    {/*<ToDo 
    task='learn React' 
    isDone={true} time={time}>
    </ToDo>
    <ToDo task='Revise JS' 
    isDone={false} >
    </ToDo>
    <ToDo task='Take a Tea' 
    isDone={true} time='100'>
    </ToDo>
    {/* <Developer></Developer>
    <Tabu></Tabu>
    <Tabu2></Tabu2>
    <Employee name='Salaat' tech='JS'></Employee>
      <Employee  name='Azaan' tech='Python'></Employee>
        <Employee  name='Ebadot' tech='Java'></Employee>
        <Company name='Ryans' branch='Rajshahi'></Company>
        <Company name='Tech Diversity' branch='Dhaka'></Company>
        <Company name='Salaat Tech' branch='Rajshahi'></Company> */}
        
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