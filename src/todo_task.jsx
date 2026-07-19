export default function ToDoTask({work, isDone, time=0}){
    // if(isDone){
    //      return(
    //         <li style={{listStyle:'none', marginTop:'20px', padding:'20px', border:'2px solid red', borderRadius:'20px', color:'white', fontWeight:'bold'}}>
    //             Complete Task: {work} 
    //             Duration: {time}</li>
    //     )}else{
    //         return(
    //                <li style={{listStyle:'none', marginTop:'20px', padding:'20px', border:'2px solid yellow', borderRadius:'20px', color:'white', fontWeight:'bold'}}>
    //                 Pending Task: {work}
    //                 </li>
    //         )
    //     }
    return isDone ? 
    <li style={{listStyle:'none', marginTop:'20px', padding:'20px', border:'2px solid red', borderRadius:'20px', color:'white', fontWeight:'bold'}}>
                Complete Task: {work} 
                Duration: {time}</li>
                : <li style={{listStyle:'none', marginTop:'20px', padding:'20px', border:'2px solid yellow', borderRadius:'20px', color:'white', fontWeight:'bold'}}>
                   Pending Task: {work}
                   </li>
        
}

