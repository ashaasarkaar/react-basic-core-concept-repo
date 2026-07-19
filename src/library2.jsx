import './App.css';
import Book from "./fault"
export default function Library2 ({books}){
    return(
        <div>
            <h1>The Central Library</h1>
            <h2>Address : Rajshahi</h2>
            <h3>Book Collection :{books.length} </h3>
           
            {
                books.map(book => <Book key={book.id} book={book}></Book>)

    
            }
           
        </div>
    )
}