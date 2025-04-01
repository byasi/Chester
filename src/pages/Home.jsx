import React from 'react';
import { Slider } from "../components/Slider/Slider"
import { About } from "../components/Home/About"
import { Services } from "../components/Home/Services"
import SupportCompany from '../components/Home/SupportCompany';
import ApplicationArea from '../components/Home/ApplicationArea';
import TeamArea from '../components/Home/TeamArea';
import Testimonial from '../components/Home/Testimonial';
import Blog from '../components/Home/Blog';

export const Home = () => {
    return (
        <div>
            
            <Slider />
            <About />
            <Services />
            
            <script type="application/ld+json">
                {`
                    {
                        "@context": "https://schema.org",
                        "@type": "FinancialService",
                        "name": "Chester Investments Limited",
                        "description": "Professional loan and investment services",
                        "areaServed": "Your-Service-Area",
                        "hasOfferCatalog": {
                            "@type": "OfferCatalog",
                            "name": "Loan Services",
                            "itemListElement": [
                                {
                                    "@type": "Offer",
                                    "itemOffered": {
                                        "@type": "Service",
                                        "name": "Business Loans"
                                    }
                                },
                                {
                                    "@type": "Offer",
                                    "itemOffered": {
                                        "@type": "Service",
                                        "name": "Commercial Loans"
                                    }
                                }
                            ]
                        }
                    }
                `}
            </script>
            
            <SupportCompany />
            <ApplicationArea />
            <TeamArea />
            <Testimonial />
            <Blog />
        </div>
    )
}