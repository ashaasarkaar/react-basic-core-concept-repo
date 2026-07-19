import Book from './book'
import './App.css';
export default function Library({books}){
    return(
        <div>
            <h1>The Central Library</h1>
            <h2>Address: </h2>
            <h3>Book Collection: {books.length}</h3>
            <ul>
                {
                    books.map(book => <Book key={book.id} book={book}></Book>)
                }
            </ul>
        </div>
    )
}





