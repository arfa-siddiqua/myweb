import { faArrowUp } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Data12 } from "./web1data"
import { Link } from "react-router"

export let Fleet4=()=>{
    return(
        <>
            <div id="Fleet4-div1">
                <div id="read1-subdiv1">
                    <h1 id="read1-head1" style={{ fontSize: "55px", fontWeight: "500" }}>Toyota Commuter 10 Seater</h1>
                    <p id="read1-para1">The Mercedes-Benz S-Class is the flagship luxury sedan from the esteemed German automaker, synonymous with unparalleled luxury and superior performance.</p>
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

                    <div><img src="./images/Toyota commuter.webp" style={{width:"100%",paddingBottom:"2%"}} /></div>
                    <h2 id="read1-head1">About the Toyota Commuter</h2>
                    <p>The Toyota Commuter is a reliable and practical van from the renowned Japanese automaker that offers ample space and seating capacity, making it an excellent choice for group transportation or commercial use. With its durable design, comfortable interior, and a strong emphasis on passenger safety, the Toyota Commuter provides a dependable and efficient transportation solution for various needs.</p>

                    <h2 id="read1-head1">Hiring a Toyota Commuter through Fab Cars</h2>
                    <p>The Toyota Commuter is a reliable and practical van that has gained popularity as a versatile people carrier and a commercial vehicle in many markets around the world. Designed with a focus on durability, comfort, and functionality, the Commuter offers a range of features that make it an ideal choice for businesses, organizations, and individuals in need of efficient transportation.</p>
                    <p>The exterior design of the Toyota Commuter boasts a robust and sturdy design, with a spacious interior that can comfortably accommodate a large number of passengers. With its tall roofline and wide sliding doors, boarding and disembarking the vehicle is easy and convenient for passengers of all ages. The large windows provide excellent visibility and allow natural light to fill the cabin, enhancing the overall comfort of the passengers.</p>
                    <p>The interior of the Commuter is a practical and functional layout. The seating arrangement can be customized to suit specific needs, offering different configurations to maximize passenger capacity or create more cargo space. The Commuter is equipped with a range of features to enhance comfort and convenience that includes modern infotainment systems, providing entertainment and connectivity options for passengers.</p>
                    <p>The Toyota Commuter is a versatile and dependable van that excels in its practicality and reliability. With its spacious interior, customizable seating configurations, and emphasis on passenger comfort and safety, the Commuter proves to be a practical and efficient choice for businesses, organizations, and individuals in need of a dependable people carrier.</p>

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

            <div id='fixed'><a href='#Fleet4-div1'><FontAwesomeIcon icon={faArrowUp} style={{ color: "white" }} /></a> </div>
        </>
    )
}