import { faArrowUp } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Link } from "react-router"
import { Data12 } from "./web1data"

export let Fleet2 = () => {
    return (
        <>
            <div id="Fleet2-div1">
                <div id="read1-subdiv1">
                    <h1 id="read1-head1" style={{ fontSize: "55px", fontWeight: "500" }}>Luxury Foton 8 Seater</h1>
                    <p id="read1-para1">The Foton 8-seater is a practical and spacious vehicle designed to accommodate medium-sized groups with comfort and convenience.</p>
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

                    <div><img src="./images/Luxury.jpeg" style={{ width: "100%", paddingBottom: "2%" }} /></div>
                    <h2 id="read1-head1">About the Foton 8 Seater</h2>
                    <p>The Foton 8-seater is a practical and spacious vehicle designed to accommodate medium-sized groups with comfort and convenience. With its versatile seating configuration and range of features, the Foton 8-seater provides a reliable and comfortable transportation solution for families, businesses, and organizations.</p>

                    <h2 id="read1-head1">Hiring a Foton 8 seater through Fab Cars</h2>
                    <p>The Foton 8-seater is a versatile and practical vehicle designed to cater to the transportation needs of medium-sized groups. It offers a spacious and comfortable interior, combined with a range of features that make it an ideal choice for families, businesses, and organizations.</p>
                    <p>The exterior design of the Foton 8-seater is sleek and modern, with clean lines and an attractive overall appearance. It exudes a sense of style and confidence, making a positive impression on the road.</p>
                    <p>Inside the cabin, the Foton 8-seater provides ample space for up to eight passengers, ensuring everyone can travel in comfort. The seating arrangement is designed to prioritize passenger comfort, with supportive seats and plenty of legroom. The versatile seating configuration allows for easy customization to accommodate passengers or cargo, making it suitable for various purposes. The Foton 8-seater is equipped with a range of features to enhance convenience and comfort. Air conditioning ensures a pleasant and enjoyable journey for all occupants, while entertainment systems, such as a touchscreen infotainment unit and audio options, provide entertainment and connectivity options for passengers.</p>
                    <p>The Foton 8-seater is a practical and versatile vehicle that combines comfort, style, and functionality. With its spacious interior, adaptable seating configurations, and emphasis on safety and convenience, the Foton 8-seater provides a reliable transportation solution for families, businesses, and organizations in need of a capable and comfortable vehicle.</p>

                </div>

                <div id="read1-div2-sub2">
                    <div id="fleet1-div2-minisub1">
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

            <div id='fixed'><a href='#Fleet2-div1'><FontAwesomeIcon icon={faArrowUp} style={{ color: "white" }} /></a> </div>
        </>
    )
}