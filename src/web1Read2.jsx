import { Link } from "react-router"
import { Data12 } from "./web1data"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowUp } from "@fortawesome/free-solid-svg-icons"

export let Read3 = () => {
    return (
        <>
            <div id="Read2-div1">
                <div id="read1-subdiv1">
                    <h1 id="read1-head1" style={{fontSize:"55px",fontWeight:"500"}}>Corporate Transfers</h1>
                    <p id="read1-para1"> Fab Cars is a prominent provider of corporate transfer services in India, specializing in executive chauffeurs for business travel and organizing luxurious transfers for business executives and guests. We prioritize excellence in transportation for our valued corporate clients.</p>
                    <div><Link to={'/web1Book'}><button className='btns read1-btn1'>Book Now</button></Link></div>
                </div>
            </div>

            <div id="Read1-div2">
                <div id="read1-div2-sub1">

                    <h2 id="read1-head1">Corporate Chauffeur Transfers services</h2>
                    <p>We provide our clients with the chance to make a lasting impression on their colleagues by offering luxurious and stylish vehicles such as a chauffeur-driven Mercedes S-Class. Our corporate transfers service allows you to hire a chauffeur for half-day or full-day trips. Our team of executives is carefully selected for their politeness and knowledge to ensure exceptional service for our esteemed customers. Combining our corporate transfers with an airport pickup can be the ideal choice for your business meetings in the city.</p>
                    <p> Our Business Chauffeur service also provides hourly services for clients who need to attend meetings at various locations with premium rides such as Mercedes S-Class chauffeur cars, Mercedes E-Class chauffeur cars, and Mercedes V-Class chauffeur cars and other MPV vehicles. Whether it's a business meeting, corporate event, roadshow, airport pick-up or drop-off, we can help you cater to all your travelling needs.</p>


                    <h2 id="read1-head1">Premium Fleet Of Executive Car Hire Service</h2>
                    <p>Our executive car hire service ensures the utmost in comfort and luxury, offering an exquisite range of vehicles including the Mercedes S Class, Mercedes E Class, Mercedes V Class, and other luxury models. The Mercedes E Class and S Class chauffeur-driven cars are highly sought-after for business meetings. Moreover, our Mercedes V Class cars provide meeting rooms, enabling clients to conduct business on the move.</p>
                    <p>When visiting bustling cities like India, it is wise to pre-book a chauffeur-driven car to navigate the busy streets with ease. We provide an airport pick-up service, featuring a diverse fleet of executive vehicles. Our company takes great pride in being recognized as one of the finest chauffeured car rental companies, committed to delivering a world-class experience. With years of experience, we have established ourselves as the premier driver company in India, specializing in corporate transfers.</p>


                    <h2 id="read1-head1">Executive Car Hire Features</h2>
                    <p>From compact 3-seaters to roomy 6-seater vehicles, we have a wide range of options to accommodate every need. Our Mercedes V Class, a spacious 6-seater, offers an air-conditioned cabin with ample legroom and conference-style seating, allowing you to conduct meetings on the go. Each of our executive cars is well-equipped and includes complimentary bottled water, laptop/mobile charging facilities, and free Wi-Fi, ensuring you stay connected throughout your entire journey.</p>

                    <h2 id="read1-head1">Professional and knowledgeable Executive Chauffeurs</h2>
                    <p>Organizing a business conference remotely for 10, 100, or even more attendees can be a challenging task, especially when it comes to managing logistics. That's why relying on a professional corporate transfer service in India can greatly simplify your life. Fab Cars chauffeurs are highly experienced professionals when it comes to corporate transfers in India. They have undergone extensive training to ensure the highest level of expertise and professionalism. With years of experience in the industry, our chauffeurs possess in-depth knowledge of the local roads, traffic patterns, and navigation, allowing them to efficiently transport clients to their destinations. They are well-versed in providing a smooth and comfortable ride, prioritizing client satisfaction. Our chauffeurs also understand the importance of timeliness and discretion, ensuring that executives and guests arrive punctually and with utmost confidentiality. With their exceptional skills and dedication to customer service, our chauffeurs are the epitome of excellence for corporate transfers in India.</p>
                    <p>Book a chauffeur for your business meetings in India via Fab Cars!</p>

                </div>

                <div id="read1-div2-sub2">
                    <div id="read2-div2-minisub1">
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

            <div id='fixed'><a href='#Read2-div1'><FontAwesomeIcon icon={faArrowUp} style={{ color: "white" }} /></a> </div>
        </>
    )
}