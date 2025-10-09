import React from "react";
import './MainWatch.css'

function MainWatch() {
    return(
        <section className="main-watch">
            <div>
                <div className="main-watch-logo">
                    <div className="main-watch-text">Watch video to discover advantages</div>
                    <div className="main-watch-line"></div>
                </div>
                <div>
                    <a href="https://youtube.com"><img src="./video.png" alt="" /></a>
                </div>
            </div>
        </section>
    );
}
export default MainWatch