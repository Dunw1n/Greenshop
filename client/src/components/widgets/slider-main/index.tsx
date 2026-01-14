import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "./index.scss";
import "swiper/css";
import "swiper/css/pagination";

import SlideImage from "@assets/images/components-slider-main/main-img.png"
import { ArrowRight } from "lucide-react";

export const Slider = () => {
    return (
        <div className="hero">
            <div className="container">
                <div className="hero-container">
                    <Swiper 
                        spaceBetween={50} 
                        slidesPerView={1}
                        loop={true}
                        pagination={{
                            el: '.hero-pagination',
                            clickable: true,
                            bulletClass: 'hero-pagination-bullet',
                            bulletActiveClass: 'hero-pagination-bullet__active',
                        }}
                    modules={[Pagination]}
                    className="hero-slider">
                    <SwiperSlide className="hero-slide">
                        <div className="hero-slide-content">
                            <div className="hero-slide-text">
                                <h3 className="hero-slide-text__title">Welcome to GreenShop</h3>
                                <h2 className="hero-slide-text__subtitle">Let’s Make a  Better <span>Planet</span></h2>
                                <p className="hero-slide-text__descr">We are an online plant shop offering a wide range of cheap and trendy plants. Use our plants to create an unique Urban Jungle. Order your favorite plants!</p>
                                <button className="hero-slide-text__btn">SHOP NOW</button>

                                <a href="#" className="hero-slide-text__link">
                                    <p className="hero-slide-text__link_descr">SHOP NOW</p>
                                    <ArrowRight color="#46A358"/>
                                </a>
                            </div>
                            <div className="hero-slide-image">
                                <img src={SlideImage} alt="" className="hero-slide-image__img" />
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide className="hero-slide">
                        <div className="hero-slide-content">
                            <div className="hero-slide-text">
                                <h3 className="hero-slide-text__title">Welcome to GreenShop</h3>
                                <h2 className="hero-slide-text__subtitle">Let’s Make a  Better <span>Planet</span></h2>
                                <p className="hero-slide-text__descr">We are an online plant shop offering a wide range of cheap and trendy plants. Use our plants to create an unique Urban Jungle. Order your favorite plants!</p>
                                <button className="hero-slide-text__btn">SHOP NOW</button>

                                 <a href="#" className="hero-slide-text__link">
                                    <p className="hero-slide-text__link_descr">SHOP NOW</p>
                                    <ArrowRight color="#46A358"/>
                                </a>
                            </div>
                            <div className="hero-slide-image">
                                <img src={SlideImage} alt="" className="hero-slide-image__img" />
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide className="hero-slide">
                        <div className="hero-slide-content">
                            <div className="hero-slide-text">
                                <h3 className="hero-slide-text__title">Welcome to GreenShop</h3>
                                <h2 className="hero-slide-text__subtitle">Let’s Make a  Better <span>Planet</span></h2>
                                <p className="hero-slide-text__descr">We are an online plant shop offering a wide range of cheap and trendy plants. Use our plants to create an unique Urban Jungle. Order your favorite plants!</p>
                                <button className="hero-slide-text__btn">SHOP NOW</button>

                                 <a href="#" className="hero-slide-text__link">
                                    <p className="hero-slide-text__link_descr">SHOP NOW</p>
                                    <ArrowRight color="#46A358"/>
                                </a>
                            </div>
                            <div className="hero-slide-image">
                                <img src={SlideImage} alt="" className="hero-slide-image__img" />
                            </div>
                        </div>
                    </SwiperSlide>

                      
                    </Swiper>

                    <div className="hero-pagination"></div>
                </div>
            </div>
        </div>
    )
}