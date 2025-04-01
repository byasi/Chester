import React from 'react';

const TeamArea = () => {
    return (
        <div className="team-area section-padding30">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="cl-xl-7 col-lg-8 col-md-10">
                        {/* Section Title */}
                        <div className="section-tittle text-center mb-70">
                            <span>Our Loan Section Team Members</span>
                            <h2>Take a look to our professional team members.</h2>
                        </div> 
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-3 col-md-4 col-sm-6">
                        <div className="single-team mb-30">
                            <div className="team-img">
                                <img src="src/assets/img/gallery/home_blog1.png" alt="" />
                                {/* Blog Social */}
                                <div className="team-social">
                                    <li><a href="#"><i className="fab fa-facebook-f"></i></a></li>
                                    <li><a href="#"><i className="fab fa-twitter"></i></a></li>
                                    <li><a href="#"><i className="fas fa-globe"></i></a></li>
                                </div>
                            </div>
                            <div className="team-caption">
                                <h3><a href="#">Bruce Roberts</a></h3>
                                <p>Volunteer leader</p>
                            </div>
                        </div>
                    </div>
                    {/* Additional team members would be similar */}
                </div>
            </div>
        </div>
    );
};

export default TeamArea; 