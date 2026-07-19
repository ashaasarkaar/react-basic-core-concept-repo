import './App.css'
const FootBaller = ({footballer}) =>{
    return(
        <div className='footballer'>
             <h3>Name: <span style={{color:'green'}}>{footballer}</span> </h3>
            {/* <h4>Age: </h4>
            <h5>Country: </h5>
            <h6>AchieveMent: </h6>  */}
        </div>
    )
}
export default FootBaller;