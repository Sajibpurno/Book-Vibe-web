import React from 'react';
import Banner2 from '../assets/banner.png'

const Banner = () => {
    return (
        <div className="hero bg-base-200 min-h-[70vh] rounded-2xl my-10 container mx-auto">
  <div className="hero-content justify-between flex-col lg:flex-row-reverse w-full">
    <img
      src={Banner2}
    />
    <div>
      <h1 className="max-w-[580px] text-6xl font-bold mb-12">Books to freshen up your bookshelf</h1>
      <button className="px-7 py-6 text-white font-bold text-xl btn bg-[#23BE0A] rounded-lg">View The List</button>
    </div>
  </div>
</div>
    );
};

export default Banner;