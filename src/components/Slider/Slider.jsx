import { Link } from "react-router-dom";
import OwlCarousel from "react-owl-carousel";
import "../../App.css";

export const Slider = () => {
  return (
    <div className="slider-area slider-height">
      <div className="slider-active">
        <OwlCarousel
          className="owl-theme"
          loop
          // margin={10}
          nav={false}
          items={1}
          dots={false}
          autoPlay
          autoplayTimeout={100}
        >
          <div className="single-slider slider-bg-1">
            <div className="slider-cap-wrapper">
              <div className="hero__caption">
                <p data-animation="fadeInLeft" data-delay=".2s">
                  Achieve your financial goal
                </p>
                <h1 data-animation="fadeInLeft" data-delay=".5s">
                  Small Business Loans For Daily Expenses.
                </h1>
                <Link
                  to="/contact"
                  className="btn hero-btn"
                  data-animation="fadeInLeft"
                  data-delay=".8s"
                >
                  Reach Out to Us
                </Link>
              </div>
              <div className="hero__img">
                <img src="./assets/images/hero_big.jpg" alt="" />
              </div>
            </div>
          </div>
          <div className="single-slider slider-bg-2">
            <div className="slider-cap-wrapper">
              <div className="hero__caption">
                <p data-animation="fadeInLeft" data-delay=".2s">
                  Easy Loan Application
                </p>
                <h1 data-animation="fadeInLeft" data-delay=".5s">
                  Get a Loan in minutes with ease
                </h1>
                <Link
                  to="/contact"
                  className="btn hero-btn"
                  data-animation="fadeInLeft"
                  data-delay=".8s"
                >
                  Contact Us
                </Link>
              </div>
              <div className="hero__img">
                <img src="./assets/images/hero_big.jpg" alt="" />
              </div>
            </div>
          </div>
        </OwlCarousel>
      </div>
      <div className="slider-footer section-bg d-none d-sm-block">
        <div className="footer-wrapper">
          <div className="single-caption">
            <div className="single-img">
              <img src="./assets/images/hero_small.jpg" alt="" />
            </div>
          </div>
          <div className="single-caption">
            <div className="caption-icon">
              <span className="flaticon-clock"></span>
            </div>
            <div className="caption">
              <p>Quick & Easy Loan</p>
              <p>Approvals</p>
            </div>
          </div>
          <div className="single-caption">
            <div className="caption-icon">
              <span className="flaticon-like"></span>
            </div>
            <div className="caption">
              <p>Quick & Easy Loan</p>
              <p>Approvals</p>
            </div>
          </div>
          <div className="single-caption">
            <div className="caption-icon">
              <span className="flaticon-money"></span>
            </div>
            <div className="caption">
              <p>Quick & Easy Loan</p>
              <p>Approvals</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
