import React from 'react';

const SupportCompany = () => {
    return (
        <div className="support-company-area section-padding3 fix">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-xl-6 col-lg-6">
                        <div className="support-location-img mb-50">
                            <img src="./assets/images/single1.jpg" alt="" />
                            <div className="support-img-cap">
                                <span>Since 2016</span>
                            </div>
                        </div>
                    </div>
                    <div className="col-xl-6 col-lg-6">
                        <div className="right-caption">
                            {/* Section Title */}
                            <div className="section-tittle">
                                <span>Why Choose Our Company</span>
                                <h2>We Promise Sustainable Future For You.</h2>
                            </div>
                            <div className="support-caption">
                                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud.</p>
                                <div className="select-support-items">
                                    <label className="single-items">Aorem ipsum dolor sit amet
                                        <input type="checkbox" checked={true} readOnly />
                                        <span className="checkmark"></span>
                                    </label>
                                    <label className="single-items">Consectetur adipisicing elit
                                        <input type="checkbox" checked={true} readOnly />
                                        <span className="checkmark"></span>
                                    </label>
                                    <label className="single-items">Eiusmod tempor incididunt
                                        <input type="checkbox" checked={true} readOnly />
                                        <span className="checkmark"></span>
                                    </label>
                                    <label className="single-items">Ad minim veniam
                                        <input type="checkbox" checked={true} readOnly />
                                        <span className="checkmark"></span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SupportCompany; 