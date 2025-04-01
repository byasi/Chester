import React from 'react';

const Testimonial = () => {
    return (
        <div className="testimonial-area t-bg testimonial-padding">
            <div className="container">
                <div className="row d-flex justify-content-center">
                    <div className="col-xl-11 col-lg-11 col-md-9">
                        <div className="h1-testimonial-active">
                            {/* Single Testimonial */}
                            <div className="single-testimonial text-center">
                                {/* Testimonial Content */}
                                <div className="testimonial-caption">
                                    <div className="testimonial-top-cap">
                                        <img src="src/assets/img/gallery/testimonial.png" alt="" />
                                        <p>Logisti Group is a representative logistics operator providing full range of services of customs clearance and transportation worldwide.</p>
                                    </div>
                                    {/* founder */}
                                    <div className="testimonial-founder d-flex align-items-center justify-content-center">
                                        <div className="founder-img">
                                            <img src="src/assets/img/testmonial/Homepage_testi.png" alt="" />
                                        </div>
                                        <div className="founder-text">
                                            <span>Jessya Inn</span>
                                            <p>Co Founder</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Repeat for other testimonials as needed */}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Testimonial; 