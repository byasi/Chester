import React from "react";

const SupportCompany = ({ supportInfo }) => {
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
                <p>{supportInfo.text}</p>
                {supportInfo.about === true && (
                  <>
                    <div className="goals-vision-mission">
                      <h3>Our Goals</h3>
                      <ul>
                        <li className="mb-2">
                          For women in our communities to be the best managers
                          of their businesses
                        </li>
                        <li className="mb-2">
                          To attain Sustainability and growth amongst our
                          Clients
                        </li>
                        <li>
                          To have strong, courageous women/mothers in our
                          communities
                        </li>
                      </ul>
                      <h3 className="mt-5">Vision</h3>
                      <p>
                        PROVIDING AFFORDABLE LOANS TO VULNERABLE WOMEN THROUGH
                        COMMUNITY GROUPS BUILDING THEIR FINANCIAL INTELLIGENCE,
                        SELF ESTEEM TO ATTAIN FINANCIAL FREEDOM FOR A STRONG
                        HAPPY FAMILY.
                      </p>
                      <h3>Mission</h3>
                      <p>WHEN YOU THRIVE, EVERYONE THRIVES</p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportCompany;
