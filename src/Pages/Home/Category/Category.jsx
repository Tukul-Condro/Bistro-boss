import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

import slide1 from '../../../assets/home/slide1.jpg'
import slide2 from '../../../assets/home/slide2.jpg'
import slide3 from '../../../assets/home/slide3.jpg'
import slide4 from '../../../assets/home/slide4.jpg'
import slide5 from '../../../assets/home/slide5.jpg'
import SectionTitel from '../../../Cpmponent/SectionTite/SectionTitel';

const Category = () => {
    return (
        <section>
            <SectionTitel
            subHeading={"From 11:00am to 10:00pm"}
            heading={"ORDER ONLINE"}
            ></SectionTitel>

            <Swiper
            slidesPerView={4}
            spaceBetween={30}
            centeredSlides={true}
            pagination={{
            clickable: true,
            }}
            modules={[Pagination]}
            className="mySwiper"
            >
                <SwiperSlide>
                    <img src={slide1} alt="" />
                    <h1 className='text-4xl font-bold text-white text-center -mt-10'>Salads</h1>
                </SwiperSlide>
                <SwiperSlide>
                <img src={slide2} alt="" />
                <h1 className='text-4xl font-bold text-white text-center -mt-10'>Pizzas</h1>
                </SwiperSlide>
                <SwiperSlide>
                <img src={slide3} alt="" />
                <h1 className='text-4xl font-bold text-white text-center -mt-10'>Soups</h1>
                </SwiperSlide>
                <SwiperSlide>
                <img src={slide4} alt="" />
                <h1 className='text-4xl font-bold text-white text-center -mt-10'>Desserts</h1>
                </SwiperSlide>
                <SwiperSlide>
                <img src={slide5} alt="" />
                <h1 className='text-4xl font-bold text-white text-center -mt-10'>Salads</h1>
                </SwiperSlide>
            </Swiper>
        </section>
    );
};

export default Category;