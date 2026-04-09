import React, { useContext } from 'react';
import { BookContext } from '../context/BookContextProvider';
import Bookcard from '../ui/Bookcard';

const Readlist = () => {
    const {readList, wishlist} = useContext(BookContext)
            console.log(readList, wishlist);

            if(readList.length === 0){
               return <div className="my-10 rounded-lg h-80 bg-gray-300 flex justify-center items-center">
                <h2 className=' font-bold text-4xl text-gray-500'>No Read List found</h2>
               </div>
            }
    return (
        <div>
           <div className="grid grid-cols-1 gap-5">
             {
                readList.map((book, index) => <Bookcard  key={index} book={book} /> )
            }
           </div>
        </div>
    );
};

export default Readlist;