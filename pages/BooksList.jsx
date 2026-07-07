import { useState, useEffect } from 'react'


export default function BooksList() {
    const [books, setBooks] = useState([])

    useEffect(() => {
        fetch('http://localhost:3000/v1/books')
        .then(response => response.json())
        .then(result => { setBooks(result) })
    }, [])

    return (
    <main>
        <h1> books list </h1>
        <ul className='row g-2 unstyled-list'> 
            {books.map((book) => (
                <li key={book.id} className='col-3'>
                    <div className='card'>
                        <img src={book.cover} className='card-img-top' alt={book.title} />
                        <div className='card-body'>
                            <h5 className='card-title'>{book.title}</h5>
                            <p className='card-text'>{book.author} {book.year}</p>
                            <p className='card-text'>{book.description}</p>
                        </div>
                    </div>
                </li>
            ))}
            
        </ul>
    </main>
    )
}

