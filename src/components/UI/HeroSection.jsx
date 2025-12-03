import { FaLongArrowAltRight } from "react-icons/fa";

export const HeroSection = () => {
    return(
        <>
        <main className="hero-section main">
                    <div className="container grid grid-two-cols">
                        <div className="hero-content">
                            <h1 className="heading-xl">
                                Explore the world with<br/>React Country
                            </h1>
                            <p className="paragraph">
                            Discover countries, their cultures, and more with our interactive React Country app.
                            search for countries and get detailed information at your fingertips.
                            </p>
                            <button className="btn btn-primary">Get Started <FaLongArrowAltRight /></button>
                        </div>
                        <div className="hero-image">
                            <img src="../public/images/earth.jpg" alt="World Map"  className="banner-image"/>
                        </div>
                    </div>
                </main>
        </>
    )
}