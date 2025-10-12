import React from "react";
import './MainPeople.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { useState, useEffect, useRef } from 'react'
import 'swiper/css';
import 'swiper/css/navigation';
import axios from "axios";

function MainPeople(){
    const [teamData, setTeamData] = useState([]);
    const navigationPrevRef = useRef(null);
    const navigationNextRef = useRef(null);

    const fetchComplaint = async () => {
        try {
            const response = await axios.get("http://localhost:3000/complaint");
            setTeamData(response.data);
        } catch (error) {
            console.error("Error fetching team data", error);
        }
    };

    useEffect(() => {
        fetchComplaint();
    }, []);

    return(
        <section className='sec-people'>
            <div className='main-people'>
                {/* Фоновые изображения внутри контейнера с фиксированной шириной */}
                <img src="./press.png" alt="" className="bg-triangle left" />
                <img src="./press2.png" alt="" className="bg-triangle right" />
                
                <div className='people-logo'>
                    <div className='people-text'>
                        People talk about us
                    </div>
                    <div className='main-watch-line'></div>
                </div>
                
                <div className="swiper-container">
                    <Swiper 
                        slidesPerView={1} 
                        navigation={{
                            prevEl: navigationPrevRef.current,
                            nextEl: navigationNextRef.current,
                        }}
                        onBeforeInit={(swiper) => {
                            swiper.params.navigation.prevEl = navigationPrevRef.current;
                            swiper.params.navigation.nextEl = navigationNextRef.current;
                        }}
                        modules={[Navigation]} 
                        className="swiper-people"
                    >
                        {teamData.map((complaint) => (
                            <SwiperSlide key={complaint.id}>
                                <div className='main-people-swiper'>
                                    <div className='main-people-content'>
                                        <div>
                                            <div><img src={`/${complaint.photo}`} alt="" /></div>
                                            <div className='people-mes'>
                                                <img src="./instagram.svg" alt="" />
                                                <img src="./facebook.svg" alt="" />
                                                <img src="./twitter.svg" alt="" />
                                            </div>
                                        </div>
                                        <div>
                                            <div className='people-name'>
                                                <div>
                                                    <div className='name'>{complaint.name}</div>
                                                    <div className='prof'>{complaint.prof}</div>
                                                </div>
                                                <div><img src="./starts.png" alt="" /></div>
                                            </div>
                                            <div className='people-lorem'>{complaint.text}</div>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                    
                    <div className="custom-navigation">
                        <button ref={navigationPrevRef} className="custom-prev">
                            ‹
                        </button>
                        <button ref={navigationNextRef} className="custom-next">
                            ›
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default MainPeople;