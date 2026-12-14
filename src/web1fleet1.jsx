import { Link } from "react-router"
import { Data12 } from "./web1data"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowUp } from "@fortawesome/free-solid-svg-icons"

export let Fleet1 = () => {
    return (
        <>
            <div id="Fleet1-div1">
                <div id="read1-subdiv1">
                    <h1 id="read1-head1" style={{ fontSize: "55px", fontWeight: "500" }}>Mercedes Benz S Class</h1>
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

                    <div><img src="./images/fabcar1.webp" style={{width:"100%",paddingBottom:"2%"}} /></div>
                    <h2 id="read1-head1">About the Mercedes Benz S Class</h2>
                    <p>The Mercedes-Benz S Class, a flagship luxury sedan from the esteemed German automaker, epitomizes the pinnacle of automotive excellence, combining opulence, cutting-edge technology, and unparalleled comfort. Revered as a symbol of prestige and success, the S-Class has long been the benchmark in the luxury automotive segment.</p>

                    <h2 id="read1-head1">Hiring a Mercedes Benz S Class through FabCars</h2>
                    <p>The Mercedes Benz S Class is the perfect choice for business and celebrity classes. The S Class boasts a wealth of advanced technology features, including a cutting-edge infotainment system with smartphone connectivity, a high-resolution digital instrument cluster and a premium surround sound system.</p>
                    <p>The exterior design of the S Class is a study in elegance and sophistication, featuring flowing lines, and the iconic three-pointed star emblem. This is the vehicle of choice when it comes to commanding road presence with an undeniable allure.</p>
                    <p>Inside the cabin, the S Class sets new standards in luxury and craftsmanship, offering exquisite materials, sumptuous seating, and generous legroom for both front and rear passengers. Every detail is meticulously crafted, from the ambient lighting to the intricate wood and metal accents, creating an opulent and inviting atmosphere.</p>
                    <p>The Mercedes-Benz S Class represents the ultimate expression of luxury, performance, and innovation in a flagship sedan. Its elegant design, unparalleled comfort, and state-of-the-art technology make it the benchmark for those seeking the highest level of refinement and sophistication in an automobile.</p>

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

            <div id='fixed'><a href='#Fleet1-div1'><FontAwesomeIcon icon={faArrowUp} style={{ color: "white" }} /></a> </div>
        </>
    )
}