import { Link } from "react-router-dom";

export const About = ({ aboutusinfo }) => {
  return (
    <div className="about-low-area section-padding2">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 col-md-12">
            <div className="about-caption mb-50">
              <div className="section-tittle mb-35">
                <span>About Our Company</span>
                <h2>{aboutusinfo.title}</h2>
              </div>
              <p>{aboutusinfo.sample}</p>
              <p>{aboutusinfo.smallText}</p>
              {aboutusinfo.readmore === true && (
                <Link to="/about" className="btn">
                  Read more
                </Link>
              )}
            </div>
          </div>
          <div className="col-lg-6 col-md-12">
            <div className="about-img ">
              <div className="about-font-img d-none d-lg-block">
                <img
                  src={aboutusinfo.smallImage}
                  width={394}
                  height={341}
                  alt=""
                />
              </div>
              <div className="about-back-img ">
                <img
                  src={aboutusinfo.bigImage}
                  width={441}
                  height={564}
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
