// import React, { useEffect, useState } from 'react';
import SectionTitel from '../../../Cpmponent/SectionTite/SectionTitel';
import MenuItem from '../../Shared/MenuItem/MenuItem';
import useMenu from '../../../Hooks/UseMenu';

const PopularItem = () => {
    const [menu] = useMenu();
    const popular = menu.filter(item => item.category === 'popular')
    
    // const [menu,setMenu] = useState([]);
    // useEffect(()=>{
    //     fetch('Menu.json')
    //     .then(res=> res.json())
    //     .then(data => {
    //         const popularItems = data.filter(item => item.category === 'popular');
    //         setMenu(popularItems)})   
    // },[])

    return (
        <section className='mt-7 mb-16'>
            <SectionTitel
                subHeading={"Check It out"}
                heading={"From our menu"}
            ></SectionTitel>
            <div className='grid md:grid-cols-2 gap-8 mt-8  '>
                {
                    popular.map((item) => <MenuItem key={item._id} item = {item}></MenuItem>)
                }
            </div>
            <div className='text-center'>
            <button className='btn btn-outline border-0 border-b-4 mt-4'>READ MORE</button>
            </div>
        </section>
    );
};

export default PopularItem;