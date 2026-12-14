import { Link } from "react-router"
import { Data12 } from "./web1data"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowUp } from "@fortawesome/free-solid-svg-icons"

export let Fleet3 = () => {
    return (
        <>
            <div id="Fleet3-div1">
                <div id="read1-subdiv1">
                    <h1 id="read1-head1" style={{ fontSize: "55px", fontWeight: "500" }}>Toyota Camry</h1>
                    <p id="read1-para1">The Toyota Camry is a mid-size sedan that has become synonymous with reliability, comfort, and value, serving as a benchmark in its segment for</p>
                    <div><Link to={'/web1Book'}><button className='btns read1-btn1'>Book Now</button></Link></div>
                </div>
            </div>

            <div id="Fleet1-div2">
                <div id="Fleet-div2-sub1">
                    <h2 id="Fleet1-head1">Our Fleet Of Luxury Cars</h2>
                    <p>Experience an unsurpassed chauffeur-driven experience in one of our luxury chauffeur-driven cars. We’re trusted by VIPs and top businesses to move their CEOs, executives and VIPs seamlessly and in absolute comfort.</p>
                </div>
            </div>


            <div id="Read1-div2">
                <div id="read1-div2-sub1">

                    <div><img src="./images/Toyota.jpg" style={{ width: "100%", paddingBottom: "2%" }} /></div>
                    <h2 id="read1-head1">About the Toyota Camry</h2>
                    <p>The Toyota Camry, a flagship sedan from the esteemed Japanese automaker, has earned a reputation as an excellent choice for a chauffeured vehicle in India. With its blend of luxury, comfort, and performance, the Camry offers an unparalleled ride that is perfectly suited for the Indian market.</p>

                    <h2 id="read1-head1">Hiring a Toyota Camry through FabCars</h2>
                    <p>Over the years, the Toyota Camry has become a top choice for drivers seeking a dependable and sophisticated vehicle that caters to both daily commuting and long-distance travel needs.</p>
                    <p>The exterior design of the Toyota Camry exudes elegance, with sleek lines and a dynamic silhouette that give it a contemporary, yet timeless appearance.</p>
                    <p>The interior of the Camry is designed with passenger comfort in mind, offering high-quality materials, plush seating, and ample legroom for both front and rear passengers. The cabin is equipped with an array of features that enhance the overall travelling experience, such as dual-zone automatic climate control, rear AC vents, and a premium audio system that delivers crisp and immersive sound.</p>
                    <p>Advanced technology is integrated throughout the Camry, including a user-friendly infotainment system with smartphone connectivity, enabling seamless access to navigation, music, and communication apps. The vehicle also boasts a comprehensive suite of safety features, such as airbags, ABS, and Vehicle Stability Control providing peace of mind for drivers and passengers alike.</p>

                </div>

                <div id="read1-div2-sub2">
                    <div id="fleet3-div2-minisub1">
                        <div style={{ backgroundColor: "rgba(235, 131, 34, 1)", width: "19%", height: "100%" }}></div>
                        <div id="read1-flex-holder" style={{ width: "90%", position: "absolute", top: "12.5%", left: "9.5%", height: "83%", display: "flex", flexDirection: "column", gap: "2%" }}>

                            {Data12.map((val, key) => {
                                return (
                                    <div id="read1-hover" key={key} style={{ height: "15%", display: "flex", gap: "5%" }}>
                                        <div id="read1-hover-effect"></div>
                                        <div style={{ border: "solid 6px white", boxShadow: "3px 0px 2px 1px lightgrey", width: "25%", height: "100%", zIndex: "1" }}><img src={val.img} style={{ width: "100%", height: "100%" }} /></div>
                                        <div style={{ alignContent: "center" }}><p id="read1-para1" style={{ fontSize: "21px", fontWeight: "bold", position: "relative", zIndex: "1" }}>{val.text}</p></div>
                                    </div>
                                )
                            })}

                        </div>
                    </div>
                </div>
            </div>

            <div id='fixed'><a href='#Fleet3-div1'><FontAwesomeIcon icon={faArrowUp} style={{ color: "white" }} /></a> </div>
        </>
    )
}