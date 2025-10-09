import React from "react";
import './MainMeet.css'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Grid, Navigation, Pagination } from 'swiper/modules';
import { useState, useEffect } from 'react'
import 'swiper/css';
import 'swiper/css/grid';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import axios from "axios";



function MainMeet(){
    const [data, setData] = useState([]);
    const [teamData, setTeamData] = useState([]);


    
    const fetchTeam = async () => {
        try {
            const response = await axios.get("http://localhost:3000/teamperson");
            setTeamData(response.data);
        } catch (error) {
            console.error("Error fetching team data", error);
        }
    };

    useEffect(() => {
        fetchTeam();
    }, []);
    return(
        <section className="sec-meet">
            <div>
                <div className="main-meet-logo">
                    <div className="main-meet-text">Meet the team Want to join?</div>
                    <div className="meet-but">
                        <button className="meet-but-join">Jois Us</button>
                        <button className="meet-but-see">See all openings</button>
                    </div>
                </div>
                <div className="meet-swiper">
                    <Swiper
                        slidesPerView={4}
                        grid={{
                            rows: 2,
                            fill: 'row'  // Добавь эту строку
                        }}
                        spaceBetween={20}  // Уменьши расстояние
                        navigation={true}
                        pagination={{ clickable: true }}
                        modules={[Grid, Pagination, Navigation]}
                        className="mySwiper"
                    >
                        {teamData.map((person) => (
                            <SwiperSlide key={person.id}>
                                <div className="team-card">
                                    <img src={`/${person.photo}`} alt={person.nameofperson} />
                                    <p className="team-name">{person.nameofperson}</p>
                                    <p className="team-prof">{person.prof}</p>
                                </div>
                            </SwiperSlide>
                        ))}
                        </Swiper>
                </div>
            </div>
        </section>
    );
}
export default MainMeet