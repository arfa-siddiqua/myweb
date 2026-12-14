import { Link } from "react-router"
import { Data12 } from "./web1data"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowUp } from "@fortawesome/free-solid-svg-icons"

export let Read5 = () => {
    return (
        <>
            <div id="Read4-div1">
                <div id="read1-subdiv1">
                    <h1 id="read1-head1" style={{ fontSize: "55px", fontWeight: "500" }}>Private Transfers</h1>
                    <p id="read1-para1"> Fab Cars offer impeccable private jet transfer services, catering to clients' needs for seamless transportation from their private jets to their desired destinations or vice versa. With a focus on luxury, comfort, and efficiency, our private jet transfer services ensure a memorable and hassle-free experience for discerning travellers.</p>
                    <div><Link to={'/web1Book'}><button className='btns read1-btn1'>Book Now</button></Link></div>
                </div>
            </div>

            <div id="Read1-div2">
                <div id="read1-div2-sub1">

                    <h2 id="read1-head1">Private Jet Pickups and Drop-Offs Right from The Aircraft Terminal</h2>
                    <p>Our luxury private jet chauffeur services cater primarily to business executives, celebrities and diplomats, ensuring seamless transportation for all their travel needs. Navigating private jet terminals can be challenging, and here we excel in providing the best chauffeur service in India for private jet transfers. Our airport chauffeurs will greet you upon arrival at the private jet terminal, ensuring a smooth transition to your destination.</p>
                    <p>Fab Cars has built a strong reputation for punctuality, consistently adhering to schedules. Our drivers possess extensive knowledge of private jet terminals in India and will be easily identifiable with a paging board for quick recognition. Finding our drivers, who dress impeccably for the occasion, will be a hassle-free experience for you.</p>

                    <h2 id="read1-head1">Private Jet Transfers Services in Luxury Chauffeured Vehicles</h2>
                    <p>We pride ourselves on delivering a premium service as the market leader in providing a top-notch fleet of Mercedes S-Class drivers. Opting for private jet transfers service is the ideal choice for VIPs and business diplomats, offering time-saving and elegant travel experiences. Depending on your specific needs and mobility requirements, you even have the option to hire a chauffeur for the day. With a private Mercedes S-Class chauffeur-driven car, we guarantee a world-class ride. When it comes to transfers to and from private jet terminals, Fab Cars is your go-to luxury car provider, dedicated to providing the utmost assistance in fulfilling your travel needs.</p>

                    <h2 id="read1-head1">Make Use of Our Fleet of Top End Vehicles for Your Private Jet Transfers</h2>
                    <p>With our extensive fleet of meticulously maintained luxury cars, we are committed to ensuring your comfortable and punctual arrival at your destination. Our collection of chauffeur-driven cars encompasses renowned premium brands and top-of-the-line executive class vehicles, including the prestigious Mercedes Benz, renowned for its exceptional quality and elegance</p>

                    <h2 id="read1-head1">Why Choose Fab Cars’ Services?</h2>
                    <p>- Professional chauffeurs and luxury chauffeur-driven vehicles Pan India</p>
                    <p>  - Professionally trained, skilled and experienced chauffeurs</p>
                    <p>  - Extensive fleet of new, high-end luxury cars</p>
                    <p>  - Licensed close protection security services for VIPs</p>
                    <p>  - MPVs for group travel</p>
                    <p>  - Meet and greet service for all Private Jet Transfers</p>
                    <p style={{paddingBottom:"5%"}}>  - Transparent fixed rates and no hidden charges.</p>

                </div>

                <div id="read1-div2-sub2">
                    <div id="read4-div2-minisub1">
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

            <div id='fixed'><a href='#Read4-div1'><FontAwesomeIcon icon={faArrowUp} style={{ color: "white" }} /></a> </div>
        </>
    )
}