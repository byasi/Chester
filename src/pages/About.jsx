import { Hero } from "../components/Hero/Hero"
import { About } from "../components/Home/About"
import Blog from "../components/Home/Blog"
import SupportCompany  from "../components/Home/SupportCompany"
import TeamArea from "../components/Home/TeamArea"
import Testimonial from "../components/Home/Testimonial"
export const AboutPage = () => {
    return (
        <div>
            <Hero title="About us" />
            <About />
            <SupportCompany />
            <TeamArea />
            <Testimonial />
            <Blog />
        </div>
    )
}
