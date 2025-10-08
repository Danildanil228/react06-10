import React from "react";
import './MainGet.css'

function MainGet() {
    return(
        <section style={{position: 'relative'}}>
            <div>
                <div className="main-get-logo">
                    <div><h1>Get to know our main features</h1></div>
                    <div><button className="main-get-button">Buy now</button></div>
                </div>
                <div className="table-container">
                    <div className="background-shapes">
                        <div className="shape-cube"></div>
                        <div className="shape-circle"></div>
                        <div className="shape-cylinder"></div>
                    </div>
                    <div className="main-table-div">
                        <div className="table-content">
                            <div className="main-get-table">
                                <div className="main-get-table-logo">Simple</div>
                                <div className="main-get-table-text">Here you will not found complex technological solutions that will baffle you.</div>
                                <div>
                                    <img src="./settings.svg" alt="" />
                                    <p>Save your resources on development</p>
                                </div>
                                <div className="main-block-svg">
                                    <img src="./block.svg" alt="" />
                                    <p>Easy to understand</p>
                                </div>
                                <div>
                                    <img src="./user.svg" alt="" />
                                    <p>User friendly</p>
                                </div>
                            </div>
                            <div className="main-get-table-middle">
                                <div className="main-get-table-logo">Customizable</div>
                                <div className="main-get-table-text-middle">You can reuse blocks and individual elements to create something unique on your website.</div>
                                <div>
                                    <img src="./replace.svg" alt="" />
                                    <p>Reuse the sections and create your own style</p>
                                </div>
                                <div className="main-block-svg">
                                    <img src="./time.svg" alt="" />
                                    <p>Save your time</p>
                                </div>
                                <div>
                                    <img src="./settings.svg" alt="" />
                                    <p>Save your resources on development</p>
                                </div>
                                <div className="main-block-svg2">
                                    <img src="./molnia.svg" alt="" />
                                    <p>Unique design</p>
                                </div>
                            </div>
                            <div className="main-get-table">
                                <div className="main-get-table-logo">Stylish</div>
                                <div className="main-get-table-text">Right and without unnecessary tinsel, just scroll through this template and you will see.</div>
                                <div>
                                    <img src="./molnia.svg" alt="" />
                                    <p>Unique design</p>
                                </div>
                                <div className="main-block-svg">
                                    <img src="./star.svg" alt="" />
                                    <p>Unforgettable 3D elements and trendy glass-effect</p>
                                </div>
                                <div>
                                    <img src="./car.svg" alt="" />
                                    <p>Design that drives an industry</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default MainGet;