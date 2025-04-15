import React from "react";
import { Slider } from "../components/Slider/Slider";
import { About } from "../components/Home/About";
import { Services } from "../components/Home/Services";
import SupportCompany from "../components/Home/SupportCompany";
import ApplicationArea from "../components/Home/ApplicationArea";
import TeamArea from "../components/Home/TeamArea";
import Testimonial from "../components/Home/Testimonial";
import Blog from "../components/Home/Blog";
import teamMembers from '../database/teamData';

const aboutusinfo = {
    title: "Building a Brighter financial Future & Good Support.",
    sample: "Chester investment Ltd was registered as a company in 2016. Was licenced as a Non Deposit Taking Microfinance Institution in 2020 It has only 8 Share Holders with a governing body of 4 Executive It has grown from 1 staff since 2016 to 12 staffs todate Grown from portfolio of 3.000.000UGX 2016 to 550.000.000Ugx todate.",
    smallText: "We have 1.159 members and 1.005 borrowers todate Offers loan size from 200.000UGX to 3.000.000UGX",
    readMore: true,
    smallImage: './assets/images/about.jpg',
    bigImage: "./assets/images/about2.jpg"
}
const supportInfo  = {
    text: "At our company, we are dedicated to empowering women by providing them with the tools and resources they need to succeed. Our commitment to sustainability and community development ensures that we not only meet the immediate needs of our clients but also invest in their long-term success and well-being. Choose us for a partnership that values progress, empowerment, and a brighter future for all.",
    goals: {
        title: "Our Goals",
        description: "For women in our communities to be the best managers of their businesses To attain Sustainability and growth amongst our Clients To have strong, courageous women/mothers in our communities"
    },
    vision: {
        title: "Our Vision",
        description: "PROVIDING AFFORDABLE LOANS TO VULNERABLE WOMEN THROUGH COMMUNITY GROUPS BUILDING THEIR FINANCIAL INTELLIGENCE, SELF ESTEEM TO ATTAIN FINANCIAL FREEDOM FOR A STRONG HAPPY FAMILY."
    },
    mission: {
        title: "Our Mission",
        description: "WHEN YOU THRIVE, EVERYONE THRIVES"
    }
}

export const Home = () => {
 
  return (
    <div>
      <Slider />
      <About aboutusinfo={aboutusinfo} />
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

      <SupportCompany  supportInfo={supportInfo}/>
      <ApplicationArea />
      <TeamArea teamMembers={teamMembers.slice(0,4)}/>
      {/* <Testimonial /> */}
      <Blog />
    </div>
  );
};
