import React from 'react';
import SectionTitel from '../../../Cpmponent/SectionTite/SectionTitel';
import FeaturedImg from '../../../assets/home/featured.jpg'
import './Featured.css'

const Featured = () => {
    return (
        <div className='featured-items bg-fixed text-white p-10 my-5'>
            <SectionTitel subHeading={'Check It Out'} heading={'From our menu'}></SectionTitel>
            <div className='md:flex items-center bg-slate-400 bg-opacity-20  gap-3 justify-center pb-20 pt-12 px-32'>
                <div>
                    <img src={FeaturedImg} alt="" />
                </div>
                <div className='md:ml-10 text-white'>
                    <p>March 20, 2023</p>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos aliquid non aperiam ex minus, sint saepe vero unde libero magni labore ea, cum placeat accusamus recusandae voluptatibus consequuntur quia quis? Necessitatibus at, temporibus tenetur cum reprehenderit minima porro expedita placeat veritatis accusantium, quia modi mollitia? Optio excepturi illum quae dicta!</p>
                    <button className='btn btn-outline text-white border-0 border-b-4 mt-4'>READ MORE</button>
                </div>
            </div>
        </div>
    );
};

export default Featured;