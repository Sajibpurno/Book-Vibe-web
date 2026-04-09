import React from 'react';
import { CiStar } from 'react-icons/ci';
import { Link } from 'react-router';

const Bookcard = ({book}) => {
    return (
        <Link to={`/bookDetails/${book.bookId}`} className="card bg-base-100 p-6 border border-base-200 shadow-sm flex flex-col">
                            {/* Image Section */}
                            <figure className="bg-[#F3F3F3] rounded-2xl py-8 flex justify-center items-center h-[230px]">
                                <img 
                                    src={book.image} 
                                    alt={book.bookName} 
                                    className="h-full object-contain shadow-lg rounded"
                                />
                            </figure>

                            {/* Content Section */}
                            <div className="mt-6 flex flex-col flex-grow">
                                {/* Tags */}
                                <div className="flex gap-3 mb-4">
                                    {book.tags.map((tag, i) => (
                                        <span 
                                            key={i} 
                                            className="bg-[#23BE0A]/5 text-[#23BE0A] px-4 py-1 rounded-full text-sm font-medium"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Book Info */}
                                <h3 className="text-2xl font-bold mb-2 text-base-content leading-tight">
                                    {book.bookName}
                                </h3>
                                <p className="text-base-content/80 font-medium mb-4">
                                    By : {book.author}
                                </p>

                                {/* Dotted Divider & Bottom Info */}
                                <div className="mt-auto pt-4 border-t-2 border-dashed border-base-300 flex justify-between items-center">
                                    <span className="text-base-content/70 font-medium text-lg">
                                        {book.category}
                                    </span>
                                    <div className="flex items-center gap-2">
                                        <span className="font-medium text-xl">{book.rating}</span>
                                        <CiStar size={25} />

                                    </div>
                                </div>
                            </div>
                        </Link>
    );
};

export default Bookcard;