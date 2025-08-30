import React, { useEffect, useState } from 'react';
import SectionTitel from '../../../Cpmponent/SectionTite/SectionTitel';
import { Swiper, SwiperSlide } from 'swiper/react';


// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import { Rating } from '@smastrom/react-rating';
import '@smastrom/react-rating/style.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faQuoteLeft } from '@fortawesome/free-solid-svg-icons'

const Testimonials = () => {

    const [reviews,setReviews] = useState([]);
    useEffect(()=> {
        fetch('https://bistro-boss-server-two-cyan.vercel.app/review')
        .then(res => res.json())
        .then(data => setReviews(data))
    },[])
    
    return (
        <section className='my-20'>
            <SectionTitel
            subHeading={'What Our Client Say'}
            heading={'Testimonials'}
            ></SectionTitel>
            
                <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
                    
                   {
                    reviews.map(review =><SwiperSlide
                        key={review._id}
                    >
                        <div className='flex flex-col items-center m-20 '>
                        <Rating
                            style={{ maxWidth: 180 }}
                            value={review.rating}
                            readOnly
                        />
                            <FontAwesomeIcon className='text-6xl mt-5' icon={faQuoteLeft} />
                            <p className='py-8'>{review.details}</p>
                            <h3 className="text-2xl text-orange-500">{review.name}</h3>
                        </div>
                    </SwiperSlide>)
                   }
                </Swiper>
            
        </section>
    );
};

export default Testimonials;