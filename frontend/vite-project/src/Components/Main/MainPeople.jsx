import './MainPeople.css'
import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';

function MainPeople(){
    return(
        <section className='sec-people'>
            <div className='main-people'>
                <div className='people-logo'>
                    <div className='people-text'>
                        People talk about us
                    </div>
                    <div className='main-watch-line'></div>
                </div>
                <div className='main-people-swiper'>
                    <Swiper navigation={true} modules={[Navigation]} className="swiper-people">
                        <SwiperSlide>
                            <div className='slide-people'>
                                <div className='img-mes'>
                                    <div className='swipe-mess'>
                                        <img src="/martin.png" alt="" />
                                        <div>
                                            <a href=""><img src="./instagram.svg" alt="" /></a>
                                            <a href=""><img src="./facebook.svg" alt="" /></a>
                                            <a href=""><img src="./twitter.svg" alt="" /></a>
                                        </div>
                                    </div>
                                </div>
                                <div className='img-mes'>
                                    <div className='people-content'>
                                        <div>
                                            <div>name</div>
                                            <div>CEO at Flatty</div>
                                        </div>
                                        <div>
                                            <img src="./starts.png" alt="" />
                                        </div>
                                    </div>
                                    <div className='people-lorem'>
                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut fringilla interdum aliquet. Nulla viverra quam sit amet lacus accumsan, ac interdum nibh eleifend.
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        
                        
                    </Swiper>
                </div>
            </div>
        </section>
    )
}
export default MainPeople;