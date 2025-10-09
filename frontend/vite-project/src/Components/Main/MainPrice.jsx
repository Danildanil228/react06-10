import React from "react";
import { useState, useEffect } from 'react'
import './MainPrice.css'
import axios from 'axios'

function MainPrice(){
    const [data, setData] = useState([]);
    const [teamData, setTeamData] = useState([]);

    const fetchItems = async () => {
        try {
            const response = await axios.get("http://localhost:3000/price");
            setData(response.data);
        } catch (error) {
            console.error("Error fetching data", error);
        }
    };
    
    const fetchTeam = async () => {
        try {
            const response = await axios.get("http://localhost:3000/teamperson");
            setTeamData(response.data);
        } catch (error) {
            console.error("Error fetching team data", error);
        }
    };

    useEffect(() => {
        fetchItems();
        fetchTeam();
    }, []);

    return(
        <section style={{position: 'relative'}}>
            {/* Фоновые изображения */}
            <div className="price-background-shapes">
                <div className="price-shape-left"></div>
                <div className="price-shape-right"></div>
            </div>
            
            <div className="main-price">
                <div className="main-noneed-logo">
                    <div className="main-noneed-text">Price plans</div>
                    <div className="main-watch-line"></div>
                </div>
                <div className="main-plans">
                    <div className="main-plan">
                        <div className="main-plan-basic">Basic</div>
                        <div className="plan-content">
                            <img src="./str.png" alt="" />
                            <p>Free 30-days trial period</p>
                        </div>
                        <div className="plan-content">
                            <img src="./str.png" alt="" />
                            <p>Professional design and guidelines for customization</p>
                        </div>
                        <div className="plan-content">
                            <img src="./str.png" alt="" />
                            <p>Unlimited amount of pages to change</p>
                        </div>
                        <div className="plan-content">
                            <img src="./str.png" alt="" />
                            <p className="plan-opacity">24/7 technical support</p>
                        </div>
                        <div className="plan-content">
                            <img src="./str.png" alt="" />
                            <p className="plan-opacity">Advenced security components</p>
                        </div>
                        <div className="price-month">
                            <div className="price-month-div">
                                <div className="price-int">${data[0]?.priceofmonth}</div>
                                <div className="month">/ month</div>
                            </div>
                            <div>
                                <button className="main-get-button">Buy now</button>
                            </div>
                        </div>
                    </div>
                    <div className="main-plan-pro-table">
                        <div className="main-plan-pro">
                            <div className="main-plan-pro-logo">Pro</div>
                            <div className="main-plan-pro-value">Best value</div>
                        </div>
                        <div className="plan-content">
                            <img src="./str.png" alt="" />
                            <p>Free 30-days trial period</p>
                        </div>
                        <div className="plan-content">
                            <img src="./str.png" alt="" />
                            <p>Professional design and guidelines for customization</p>
                        </div>
                        <div className="plan-content">
                            <img src="./str.png" alt="" />
                            <p>Unlimited amount of pages to change</p>
                        </div>
                        <div className="plan-content">
                            <img src="./str.png" alt="" />
                            <p>24/7 technical support</p>
                        </div>
                        <div className="plan-content">
                            <img src="./str.png" alt="" />
                            <p>Advenced security components</p>
                        </div>
                        <div className="price-month">
                            <div className="price-month-div">
                                <div className="price-int">${data[1]?.priceofmonth}</div>
                                <div className="month">/ month</div>
                            </div>
                            <div>
                                <button className="main-get-button">Buy now</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default MainPrice;