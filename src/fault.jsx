export default function Book({book}){
    return(
        <div className="footballer"> 
            <h3>Name: {book.name}</h3>
            <h3>Price: {book.price}</h3>
            <p>Quantity:{book.quantity}</p>
        </div>
    )
}