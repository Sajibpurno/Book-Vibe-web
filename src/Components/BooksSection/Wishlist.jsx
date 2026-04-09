import React, { useContext } from 'react';
import { BookContext } from '../context/BookContextProvider';
import Bookcard from '../ui/Bookcard';

const Wishlist = () => {
    const {storeBook, wishlist} = useContext(BookContext)
                console.log(storeBook, wishlist);

                if(wishlist.length === 0){
               return <div className="my-10 rounded-lg h-80 bg-gray-300 flex justify-center items-center">
                <h2 className=' font-bold text-4xl text-gray-500'>No Read List found</h2>
               </div>
            }
        return (
            <div>
                {
                    wishlist.map((book, index) => <Bookcard key={index} book={book} /> )
                }
            </div>
        );
};

export default Wishlist;