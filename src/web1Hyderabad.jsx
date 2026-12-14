import { faArrowUp } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Data12 } from "./web1data"
import { Link } from "react-router"

export let Cities6 = () => {
    return (
        <>
            <div id="cities1-div1">
                <h1 id="cities1-head1" style={{ fontSize: "60px", fontWeight: "500", color: "white", marginLeft: "12.5%", width: "60%", paddingBottom: "0%", paddingTop: "5%", textAlign: "center" }}>Fab Cars' Chauffeur Services in Hyderabad.</h1>
                <div id="read1-subdiv1" style={{ paddingTop: "1.5%" }}>
                    <h2 style={{color:"white"}}>Luxury Cars on Rent in Hyderabad, Telangana</h2>
                    <p id="read1-para1">In the historic city of Hyderabad, where tales of the Nizams blend seamlessly with the vibrancy of modern India, every journey becomes a royal escapade. The City of Pearls demands a mode of transportation that mirrors its rich cultural tapestry. Welcome to Fab Cars' car hire in Hyderabad with driver services, where every ride is a blend of regality, comfort, and sheer pleasure.</p>
                    <div><Link to={'/web1Book'}><button className='btns read1-btn1'>Book Now</button></Link></div>
                </div>
            </div>

            <div id="Read1-div2">
                <div id="read1-div2-sub1">

                    <h2 id="read1-head1">Luxury Car Rental in Hyderabad</h2>
                    <h2>Luxury Unleashed:</h2>
                    <p>Fab Cars takes the art of travel to a whole new level, turning it into a regal experience. Our car rentals in Hyderabad with driver clubbed with our fleet of luxury cars, ranging from the stately Mercedes Benz S Class to the versatile Toyota Fortuner, ensure that your sojourn through Hyderabad is as majestic as the city itself. With Fab Cars, every ride is a symphony of opulence and sophistication.</p>

                    <h2>The Grace of a Chauffeur:</h2>
                    <p>What sets Fab Cars apart is not just the luxury of our vehicles but the finesse of our chauffeurs. Trained professionals well-versed in Hyderabad's intricate lanes, our chauffeurs are not just drivers; they are curators of an exquisite travel experience. Courteous, punctual, and possessing an in-depth knowledge of the city's cultural heritage, our chauffeurs elevate your travel to a seamless and graceful affair.</p>

                    <h2>Destinations Adorned:</h2>
                    <p>Hyderabad, with its historic monuments, bustling markets, and delectable cuisine, offers a myriad of destinations waiting to be explored, and Fab Cars ensures you do it in style. Whether it's the iconic Charminar, the regal Golconda Fort, or the serene Hussain Sagar Lake, our chauffeur services open the doors to Hyderabad's wonders. With Fab Cars, each landmark becomes a jewel in your royal journey. We also cover car rentals in Hyderabad for outstation transfers such as car rental from Hyderabad airport to Vijayawada or car rent in Hyderabad to Srisailam.</p>

                    <h2>Tailored Grandeur at Your Disposal:</h2>
                    <p>Acknowledging that every traveller is unique, Fab Cars’ car rental in Hyderabad India allows you to customize your ride to perfection. Choose your preferred vehicle, chart your route, and let us tailor your journey to your preferences. Whether you're a solo explorer, a couple seeking a romantic rendezvous, or a group of friends on a cultural odyssey, Fab Cars adapts to your needs with unparalleled precision.</p>

                    <h2>Full Day Car Rental in Hyderabad:</h2>
                    <p>When it comes to luxury car rental in Hyderabad, Fab Cars stands as the epitome of excellence. Our vehicles are not mere means of transportation; they are embodiments of opulence. From the lavish interiors to the cutting-edge technology, each car in our fleet epitomizes uncompromising luxury.</p>

                    <h2>Luxury Car Rental in Chennai with Driver:</h2>
                    <p>Adding an extra layer of comfort, our chauffeur-driven service transforms your travel from ordinary to extraordinary. A driver with Fab Cars is not just a navigator; they are your guide to the city, ensuring you experience Chennai not just as a destination but as a journey filled with cultural allure.</p>

                    <h2>A Sonata of Comfort:</h2>
                    <p>Amidst the hustle and bustle of Hyderabad's vibrant streets, find solace in the plush interiors of our cars. Fab Cars' car rental in Hyderabad airport services amongst other services offer an oasis of tranquillity, allowing you to unwind and bask in the royal views. Let the city's history be the backdrop to your relaxation as our chauffeur expertly navigates through the lanes.</p>

                    <h2>Hyderabad Car Booking:</h2>
                    <p>In the grandeur of Hyderabad's cultural heritage, let Fab Cars be your orchestrator, choreographing a journey resonating with luxury, comfort, and unparalleled pleasure. As you traverse the city's historical and modern wonders, let your ride be as memorable as the destinations themselves. For a travel experience that transcends expectations, choose Fab Cars—a celebration of opulence in the heart of Hyderabad. Try our one day car rental in Hyderabad services to know the difference!</p>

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

            <div id='fixed'><a href='#cities1-div1'><FontAwesomeIcon icon={faArrowUp} style={{ color: "white" }} /></a> </div>
        </>
    )
}