import React from "react";

const ApplicationArea = () => {
  return (
    <div
      className="application-area pt-150 pb-140"
      style={{
        backgroundImage: "url('./assets/images/bg1.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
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
          
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationArea;
