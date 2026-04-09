import React, { useState } from 'react';
import { useContext } from 'react';
import { useLoaderData, useParams } from 'react-router';
import { BookContext } from '../Components/context/BookContextProvider';

const BookDetails = () => {
    // bookId receive korchi (Link theke extra colon soraite hobe kintu)
    const { bookId } = useParams();
    const books = useLoaderData();

    // Data find kora (parseInt use kora hoyeche)
    const expectedBook = books.find(book => book.bookId == Number(bookId));

    // Data load na hole error handle
    if (!expectedBook) {
        return <div className="flex justify-center my-20"><span className="loading loading-spinner loading-lg text-primary"></span></div>;
    }

    const { bookName, author, image, review, totalPages, rating, category, tags, publisher, yearOfPublishing } = expectedBook;
 
    const {handleMarkAsRead, storeBook, handleWishList} = useContext(BookContext);
    
    

    return (
        <div className="card lg:card-side bg-base-100 shadow-sm border border-base-200 container mx-auto my-20 p-6 gap-10">
            {/* Image Section */}
            <figure className="w-full flex items-center justify-center bg-gray-200 rounded-2xl">
                <img
                    src={image}
                    alt={bookName}
                    className=" h-[600px] object-contain p-5" />
            </figure>

            {/* Content Section */}
            <div className="card-body lg:w-1/2 p-0">
                <h2 className="card-title text-4xl font-bold font-serif italic">{bookName}</h2>
                <p className="text-xl font-medium text-base-content/80 mt-2">By : {author}</p>
                
                <div className="divider"></div>
                <p className="text-xl font-medium">{category}</p>
                <div className="divider"></div>
                
                <p className="py-2"><span className="font-bold">Review : </span>{review}</p>
                
                <div className="flex items-center gap-4 my-4">
                    <span className="font-bold">Tag</span>
                    <div className="flex gap-2">
                        {tags.map((tag, idx) => (
                            <span key={idx} className="bg-[#23BE0A]/5 text-[#23BE0A] px-4 py-1 rounded-full text-sm font-bold">#{tag}</span>
                        ))}
                    </div>
                </div>
                
                <div className="divider"></div>

                {/* Info Table */}
                <div className="grid grid-cols-2 gap-y-2 max-w-xs mb-6">
                    <span className="text-base-content/70">Number of Pages:</span> <span className="font-bold">{totalPages}</span>
                    <span className="text-base-content/70">Publisher:</span> <span className="font-bold">{publisher}</span>
                    <span className="text-base-content/70">Year of Publishing:</span> <span className="font-bold">{yearOfPublishing}</span>
                    <span className="text-base-content/70">Rating:</span> <span className="font-bold">{rating}</span>
                </div>

                {/* Buttons */}
                <div className="card-actions justify-start gap-4">
                    <button  onClick={() => handleMarkAsRead(expectedBook)} className="btn btn-outline px-8 rounded-xl capitalize">Mark As Read</button>
                    
                    <button  onClick={() => handleWishList(expectedBook)} className="btn bg-[#50B1C9] hover:bg-[#3fa1b8] text-white px-8 rounded-xl capitalize">Wishlist</button>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;