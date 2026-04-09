import React, { use } from 'react';
import { CiStar } from 'react-icons/ci';
import Bookcard from '../ui/Bookcard';

const booksPromise = fetch('/booksData.json').then(res => res.json());

const AllBooks = () => {
    const booksData = use(booksPromise)
    console.log(booksData, 'books');
    
    return (
        <div className='my-12'>
            <h2 className=' font-bold text-3xl text-center'>Books</h2>
            
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 container mx-auto'>
                {
                    booksData.map(book => {
                        return(
                            <Bookcard key={book.bookId} book={book}></Bookcard>
                        )
})
                }
            </div>
        </div>
    );
}; 

export default AllBooks;