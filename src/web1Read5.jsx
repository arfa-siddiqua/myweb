import { Link } from "react-router"
import { Data12 } from "./web1data"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowUp } from "@fortawesome/free-solid-svg-icons"

export let Read6 = () => {
    return (
        <>
            <div id="Read5-div1">
                <div id="read1-subdiv1">
                    <h1 id="read1-head1" style={{ fontSize: "55px", fontWeight: "500" }}>Sightseeing Tours</h1>
                    <p id="read1-para1">At Fab Cars, we take immense pride in our rich Indian culture and traditions, which we incorporate into our private chauffeured tours across India.</p>
                    <div><Link to={'/web1Book'}><button className='btns read1-btn1'>Book Now</button></Link></div>
                </div>
            </div>

            <div id="Read1-div2">
                <div id="read1-div2-sub1">
                    <h2 id="read1-head1">Guided Chauffeur Tours In India</h2>
                    <p>With our fleet of premium luxury cars and knowledgeable local chauffeurs, Fab Cars offers unparalleled chauffeured tours that stand out from the rest. Our professional chauffeurs take pride in catering to your every need, ensuring a personalized and exceptional experience.</p>
                    <p>No two tours are alike because each customer is unique. Our team of experts collaborates closely with you to design personalized chauffeured tours that encompass the region's rich heritage and history. This results in a private tour tailored exclusively to you. We also provide recommendations and highlight places of interest that perfectly complement your chauffeured tour.</p>
                    <p>From majestic royal palaces, captivating museums, and impressive castles to breathtaking national parks, historical sites, renowned attractions, and hidden gems, our chauffeured tours guarantee an unforgettable experience of a lifetime.</p>
                    <p>Whether you desire a visit to the iconic Taj Mahal, the awe-inspiring Konark Sun Temple, or the magnificent India Gate, our guided chauffeur tours in India will transport you there in comfort and luxury. Regardless of the sightseeing tour you choose, we assure you and your companions an immersive insight into Indian culture, with delectable cuisine, stunning vistas, vibrant shopping areas, and unforgettable moments.</p>
                    <p>If you have specific preferences in mind, do not hesitate to contact us. We are dedicated to ensuring that the private chauffeur tour you select not only meets but exceeds your highest expectations.</p>
                </div>

                <div id="read1-div2-sub2">
                    <div id="read5-div2-minisub1">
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

            <div id='fixed'><a href='#Read5-div1'><FontAwesomeIcon icon={faArrowUp} style={{ color: "white" }} /></a> </div>
        </>
    )
}