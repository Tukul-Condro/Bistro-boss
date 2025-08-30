import React from 'react';
import { Helmet } from 'react-helmet-async';
import Cover from '../Shared/Cover/Cover';
import menuImg from '../../assets/menu/banner3.jpg'
import dessertImg from '../../assets/menu/dessert-bg.jpeg'
import pizzaImg from '../../assets/menu/pizza-bg.jpg'
import saladImg from '../../assets/menu/salad-bg.jpg'
import soupImg from '../../assets/menu/soup-bg.jpg'
import useMenu from '../../Hooks/UseMenu';
import SectionTitel from '../../Cpmponent/SectionTite/SectionTitel';
import MenuCategory from './MenuCategory/MenuCategory';


const Menu = () => {
    const [menu] = useMenu()
    const dessert = menu.filter(item => item.category === 'dessert');
    const pizza = menu.filter(item => item.category === 'pizza');
    const salad = menu.filter(item => item.category === 'salad');
    const soup = menu.filter(item => item.category === 'soup');
    const offered = menu.filter(item => item.category === 'offered');
    return (
        <div>
            <Helmet>
                <title>Bistro Boss | Menu</title>
            </Helmet>
            <Cover img={menuImg} title='our Menu '></Cover>
            
            <SectionTitel subHeading="Don't miss" heading="today's offered"></SectionTitel>

            <MenuCategory items={offered}></MenuCategory>

            <MenuCategory items={dessert} title='dessert' img={dessertImg}></MenuCategory>

            <MenuCategory items={pizza} title='pizza' img={pizzaImg}></MenuCategory>

            <MenuCategory items={salad} title='salad' img={saladImg}></MenuCategory>

            <MenuCategory items={soup} title='soup' img={soupImg}></MenuCategory>
        </div>
    );
};

export default Menu;