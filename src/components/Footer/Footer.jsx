import { Link } from 'react-router-dom';

export const Footer = () => {
    return (
        <footer>
            <div className="footer-area">
                <div className="container">
                    <div className="footer-top footer-padding">
                        <div className="row justify-content-between">
                            <div className="col-xl-3 col-lg-4 col-md-4 col-sm-6">
                                <div className="single-footer-caption mb-50">
                                    <div className="single-footer-caption mb-30">
                                        <div className="footer-logo">
                                            <Link to="/"><img src="assets/img/logo/logo2_footer.png" alt="" /></Link>
                                        </div>
                                        <div className="footer-pera">
                                            <p>Heaven fruitful doesn't over lesser days appear creeping seasons so behold bearing</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-2 col-lg-2 col-md-4 col-sm-6">
                                <div className="single-footer-caption mb-50">
                                    <div className="footer-tittle">
                                        <h4>Quick Link</h4>
                                        <ul>
                                            <li><Link to="/about">About</Link></li>
                                            <li><Link to="/offers">Offers & Discounts</Link></li>
                                            <li><Link to="/coupons">Get Coupon</Link></li>
                                            <li><Link to="/contact">Contact Us</Link></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-2 col-lg-3 col-md-4 col-sm-6">
                                <div className="single-footer-caption mb-50">
                                    <div className="footer-tittle">
                                        <h4>New Products</h4>
                                        <ul>
                                            <li><Link to="/products/woman-cloth">Woman Cloth</Link></li>
                                            <li><Link to="/products/fashion-accessories">Fashion Accessories</Link></li>
                                            <li><Link to="/products/man-accessories">Man Accessories</Link></li>
                                            <li><Link to="/products/rubber-toys">Rubber made Toys</Link></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-3 col-md-4 col-sm-6">
                                <div className="single-footer-caption mb-50">
                                    <div className="footer-tittle">
                                        <h4>Support</h4>
                                        <ul>
                                            <li><Link to="/faq">Frequently Asked Questions</Link></li>
                                            <li><Link to="/terms">Terms & Conditions</Link></li>
                                            <li><Link to="/privacy">Privacy Policy</Link></li>
                                            <li><Link to="/report">Report a Payment Issue</Link></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <div className="row d-flex justify-content-between align-items-center">
                            <div className="col-xl-9 col-lg-8">
                                <div className="footer-copy-right">
                                    <p>
                                        Copyright &copy;{new Date().getFullYear()} All rights reserved | <Link to="#" target="_blank">Chester</Link>
                                    </p>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-4">
                                <div className="footer-social f-right">
                                    <Link to="#"><i className="fab fa-twitter"></i></Link>
                                    <Link to="#"><i className="fab fa-facebook-f"></i></Link>
                                    <Link to="#"><i className="fas fa-globe"></i></Link>
                                    <Link to="#"><i className="fab fa-instagram"></i></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}