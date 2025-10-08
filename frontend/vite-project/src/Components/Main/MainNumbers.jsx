import React from "react";
import './MainNumbers.css';

function MainNumbers() {
    return(
        <section className="section-num">
            <div>
                <div className="numbers">
                    <div className="num-logo">
                        <p>SINCE 2019</p>
                        <h1>In numbers</h1>
                    </div>
                    <div>
                        <div className="table">
                            <div className="table-text">
                                <div className="table-logo">Happy clients</div>
                                <div className="table-lorem">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut fringilla interdum aliquet.</div>
                            </div>
                            <div>
                                <h1>1000+</h1>
                            </div>
                        </div>
                        <div className="table">
                            <div className="table-text">
                                <div className="table-logo">Products created</div>
                                <div className="table-lorem">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut fringilla interdum aliquet.</div>
                            </div>
                            <div>
                                <h1>20+</h1>
                            </div>
                        </div>
                        <div className="table">
                            <div className="table-text">
                                <div className="table-logo">Investments received</div>
                                <div className="table-lorem">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut fringilla interdum aliquet.</div>
                            </div>
                            <div>
                                <h1>$5M+</h1>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
        </section>
    );
}

export default MainNumbers;