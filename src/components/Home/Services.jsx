import React from 'react';
import { Link } from 'react-router-dom';
import services from '../../database/servicesData';

export const Services = () => {
  return (
    <div
      className="services-area pt-150 pb-150"
      style={{ backgroundImage: "url('./assets/images/section_bg02.jpg')" }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-6 col-md-10">
                        <div className="section-tittle text-center mb-80">
                            <span>Services that we are providing</span>
                            <h2>High Performance Services For All Industries.</h2>
                        </div>
                    </div>
                </div>
                <div className="row">
                    {services.map(service => (
                        <div key={service.id} className="col-lg-3 col-md-6 col-sm-6">
                            <div className="single-cat text-center mb-50">
                                <div className="cat-icon">
                                    <span className={service.iconClass}></span>
                                </div>
                                <div className="cat-cap">
                                    <h5>
                                        <Link to={`/services`}>{service.title}</Link>
                                    </h5>
                                    <p>{service.description}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}