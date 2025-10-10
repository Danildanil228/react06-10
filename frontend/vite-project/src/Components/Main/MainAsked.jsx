import React from "react";
import './MainAsked.css'

function MainAsked() {
    return(
        <section className="asked">
             <div className="price-background-shapes">
                <div className="asked-shape-right"></div>
            </div>
            <div className="asked-div">
                <div className="asked-text">Frequently asked questions</div>
                <div className="asked-text-bot">
                    <img src="./download.png" alt="" />
                    <p>Make the FAQs easy to find</p>
                </div>
                <div className="asked-line"></div>
                <div className="asked-text-bot">
                    <img src="./download.png" alt="" />
                    <p>Keep answers short</p>
                </div>
                <div className="asked-line"></div>
                <div className="asked-text-bot">
                    <img src="./download.png" alt="" />
                    <p>Write the FAQ sheet in an actual question-and-answer format</p>
                </div>
                <div className="asked-line"></div>
                <div className="asked-text-bot-last">
                    <img src="./download.png" alt="" />
                    <p>Write questions from the point of view of your customer</p>
                </div>
            </div>
        </section>
    );
}
export default MainAsked;