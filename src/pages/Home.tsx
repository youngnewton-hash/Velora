
import { useEffect } from "react"
import { useLocation } from "react-router-dom"
import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Info from "../components/Info"
import ShopByCategory from "../components/ShopByCategory"
import PromoPage from "../components/PromoPage"
import About from "../components/About"
import Contact from "../components/Contact"
import Footer from "../components/Footer"


function Home() {
    const location = useLocation()

    useEffect(() => {
        const sectionId = decodeURIComponent(location.hash.slice(1))
        if (sectionId) {
            document.getElementById(sectionId)?.scrollIntoView({ block: "start" })
        }
    }, [location.hash, location.pathname])

    return (
        <div>
            <Navbar />
            <Hero />
            <Info />
            <ShopByCategory />
            <PromoPage />
            <About />
            <Contact />
            <Footer />
        </div>
    )
}
export default Home