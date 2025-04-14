import React from 'react';

const ApplicationArea = () => {
    return (
        <div className="application-area pt-150 pb-140" style={{ backgroundImage: "url('./assets/img/gallery/section_bg03.jpg')" }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-6 col-md-10">
                        {/* Section Title */}
                        <div className="section-tittle section-tittle2 text-center mb-45">
                            <span>Apply in Three Easy Steps</span>
                            <h2>Easy Application Process For Any Types of Loan</h2>
                        </div>
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-lg-9 col-xl-8">
                        {/* Hero form */}
                        <form action="#" className="search-box">
                            <div className="select-form">
                                <div className="select-itms">
                                    <select name="select" id="select1">
                                        <option value="">Select Amount</option>
                                        <option value="">$120</option>
                                        <option value="">$700</option>
                                        <option value="">$750</option>
                                        <option value="">$250</option>
                                    </select>
                                </div>
                            </div>
                            <div className="select-form">
                                <div className="select-itms">
                                    <select name="select" id="select1">
                                        <option value="">Duration Month</option>
                                        <option value="">7 Days</option>
                                        <option value="">10 Days</option>
                                        <option value="">14 Days Days</option>
                                        <option value="">20 Days</option>
                                    </select>
                                </div>
                            </div>
                            <div className="input-form">
                                <input type="text" placeholder="Return Amount" />
                            </div>
                            <div className="search-form">
                                <a href="#">Apply for Loan</a>
                            </div>	
                        </form>	
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ApplicationArea; 