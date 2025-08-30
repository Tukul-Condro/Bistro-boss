import React from 'react';
import Bannar from '../Bannar/Bannar';
import Category from '../Category/Category';
import PopularItem from '../PopularItem/PopularItem';
import Featured from '../Featured/Featured';
import Testimonials from '../Testimonials/Testimonials';
import { Helmet } from 'react-helmet-async';
import BistroBossBox from '../BoxComponent/BistroBossBox';
import BistroNumber from '../BoxComponent/BistroNumber';
import CardComp from '../card/cardComp';

const Home = () => {
    return (
        <div>
            <Helmet>
                <title>Bistro Boss | Home</title>
            </Helmet>
            <Bannar></Bannar>
            <Category></Category>
            <BistroBossBox></BistroBossBox>
            <PopularItem></PopularItem>
            <BistroNumber></BistroNumber>
            <CardComp></CardComp>
            <Featured></Featured>
            <Testimonials></Testimonials>
        </div>
    );
};

export default Home;