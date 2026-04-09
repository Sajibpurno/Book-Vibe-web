import React, { Children, createContext, useState } from 'react';
import { toast } from 'react-toastify';

 export const BookContext = createContext();

const BookContextProvider = ({children}) => {
    const [readList, setreadList] = useState([])
    const [wishlist, setWishlist] = useState([])

    const handleMarkAsRead = (currentbook) => {
        // step-1: store book id or book object
        // step-2: where to store data 
        // step-2: array of collerction e store hobe
        // step-3: if the book already than show alart
        // step-4: if not then all the book  in the array of collection.
        const isExistBook = readList.find((book) => book.bookId === currentbook.bookId)
        if(isExistBook){
            toast.warning('The book is exist') 
        }
        else{
            setreadList([...readList, currentbook])
            toast.success(`${currentbook.bookName} is added to list`)
        }
        
        console.log(currentbook, readList);
    }
    const handleWishList = (currentbook) => {
        // step-1: store book id or book object
        // step-2: where to store data 
        // step-2: array of collerction e store hobe
        // step-3: if the book already than show alart
        // step-4: if not then all the book  in the array of collection.
        const isExistInReadlist = readList.find((book) => book.bookId === currentbook.bookId)
        if(isExistInReadlist){
            toast.warning('The book is already in read list') 
            return;
        }

        const isExistBook = wishlist.find((book) => book.bookId === currentbook.bookId)
        if(isExistBook){
            toast.warning('The book is exist') 
        }
        else{
            setWishlist([...wishlist, currentbook])
            toast.success(`${currentbook.bookName} is added to Wishlist`)
        }
        
        console.log(currentbook, readList);
    }

    const data ={
      setreadList, handleMarkAsRead, readList,wishlist,setWishlist, handleWishList

    }
    return <BookContext.Provider value={data}>
        {children}
    </BookContext.Provider>
};

export default BookContextProvider;