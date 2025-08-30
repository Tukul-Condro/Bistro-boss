import React from 'react';
import SectionTitel from '../../../Cpmponent/SectionTite/SectionTitel';
import CardImg from './../../../assets/menu/salad-bg.jpg'

const CardComp = () => {
    return (
        <div>
            <SectionTitel
                subHeading={'should Try'}
                heading={'CHEF RECOMMENDS'}
            ></SectionTitel>
            <div className='grid grid-cols-3 gap-3 mb-20 '>
                <div className="card bg-base-100 w-80 shadow-xl">
                    <figure>
                        <img
                        src={CardImg}
                        alt="salad" />
                    </figure>
                    <div className="card-body items-center text-center">
                        <h2 className="card-title">Caeser Salad</h2>
                        <p>Lettuce, Eggs, Parmesan Cheese, Chicken Breast Fillets.</p>
                        <div className="card-actions">
                        <button className="btn btn-outline border-0 border-b-4 mt-4">Add To card</button>
                        </div>
                    </div>
                </div>
                <div className="card bg-base-100 w-80 shadow-xl">
                    <figure>
                        <img
                        src={CardImg}
                        alt="salad" />
                    </figure>
                    <div className="card-body items-center text-center">
                        <h2 className="card-title">Caeser Salad</h2>
                        <p>Lettuce, Eggs, Parmesan Cheese, Chicken Breast Fillets.</p>
                        <div className="card-actions">
                        <button className="btn btn-outline border-0 border-b-4 mt-4">Add To card</button>
                        </div>
                    </div>
                </div>
                <div className="card bg-base-100 w-80 shadow-xl">
                    <figure>
                        <img
                        src={CardImg}
                        alt="salad"/>
                    </figure>
                    <div className="card-body items-center text-center">
                        <h2 className="card-title">Caeser Salad</h2>
                        <p>Lettuce, Eggs, Parmesan Cheese, Chicken Breast Fillets.</p>
                        <div className="card-actions">
                        <button className="btn btn-outline border-0 border-b-4 mt-4">Add To card</button>
                        </div>
                    </div>
                </div>
               
            </div>
        </div>
    );
};

export default CardComp;