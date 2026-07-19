
 const Product =({name,type, available, Quantity})=>{

      if(type==='keyboard'){
        return(
              <li style={{border:'1px solid yellow', borderRadius:'10px',padding:'20px', marginTop:'20px', listStyle:'none',color:'white', fontWeight:'bold', fontStyle:'italic'}}>
                Product name: <span style={{color: '#E0B0FF'}}>{name}</span>, 
                Product Type: <span style={{color:'#87CEEB'}}>{type}</span>
                Available: {quantity}
                </li>
        )
      }
    
}
export default Product;