import { faArrowUp } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Data12 } from "./web1data"
import { Link } from "react-router"

export let Cities8 = () => {
    return (
        <>
            <div id="cities1-div1">
                <h1 id="cities1-head1" style={{ fontSize: "60px", fontWeight: "500", color: "white", marginLeft: "12.5%", width: "60%", paddingBottom: "0%", paddingTop: "5%", textAlign: "center" }}>Fab Cars' Chauffeur Services in Pune.</h1>
                <div id="read1-subdiv1" style={{ paddingTop: "1.5%" }}>
                    <h2 style={{color:"white"}}>Luxury Cars on Rent in Pune, Maharashtra</h2>
                    <p id="read1-para1">Nestled in the cultural heartland of Maharashtra, Pune is a city that seamlessly blends tradition with modernity. Every street narrates a story, and every corner exudes a unique charm. In this dynamic city of heritage and innovation, your journey deserves a touch of extravagance. Welcome to Fab Cars' Pune car hire with driver services, where each ride is a harmonious blend of luxury, comfort, and unbridled pleasure.</p>
                    <div><Link to={'/web1Book'}><button className='btns read1-btn1'>Book Now</button></Link></div>
                </div>
            </div>

            <div id="Read1-div2">
                <div id="read1-div2-sub1">

                    <h2 id="read1-head1">Private Car Rental in Pune</h2>
                    <h2>Luxury Unleashed:</h2>
                    <p>At Fab Cars’ car driver on hire in Pune, we elevate the concept of travel to an art form. It's not just about reaching your destination; it's about how you get there. Our fleet of luxury cars, spanning from the sophistication of a Mercedes Benz S Class to the spacious comfort of a Toyota Fortuner, ensures that your journey through Pune is as remarkable as the city itself. With Fab Cars, each ride is a symphony of opulence and style.</p>

                    <h2>The Artistry of a Chauffeur:</h2>
                    <p>What sets Fab Cars’ car rental in Pune with driver service apart is not only the luxury of our vehicles but the finesse of our chauffeurs. Trained professionals who understand the pulse of Pune, our chauffeurs are not just drivers; they are the architects of a seamless journey. Courteous, punctual, and well-versed with the city's nuances, our chauffeurs enhance your travel experience with their grace and expertise.</p>

                    <h2>Destinations Unveiled:</h2>
                    <p>Pune, with its rich cultural heritage and vibrant atmosphere, offers a plethora of destinations waiting to be explored, and Fab Cars ensures you do it in style. Whether it's the historical Shaniwar Wada, the bustling markets of MG Road, the serene Aga Khan Palace, an intercity transfer such as a Mumbai Pune car rental or car rent in Pune to Goa, our chauffeur services open the gates to Pune's wonders. With Fab Cars, every landmark becomes a chapter in your personal journey.</p>

                    <h2>Tailored Extravagance at Your Fingertips:</h2>
                    <p>Recognizing that every traveller is unique, Fab Cars allows you to customize your ride to perfection. Choose your vehicle, outline your route, and let us tailor your journey to suit your preferences. Whether you're a solo adventurer, a couple seeking a romantic escapade, or a group of friends on a cultural exploration with an 8 seater car on rent in Pune, Fab Cars adapts to your needs with unrivalled precision.</p>

                    <h2>Luxury Car Rental in Pune:</h2>
                    <p>When it comes to luxury car rental in Pune, Fab Cars stands out as a beacon of excellence. Our vehicles are not mere modes of transportation; they are expressions of indulgence. From the plush interiors to the cutting-edge technology, each car in our fleet exemplifies uncompromising luxury.</p>

                    <h2>Car Driver on Hire in Pune:</h2>
                    <p>Adding an extra layer of comfort, our chauffeur-driven service transforms your travel from ordinary to extraordinary. A driver with Fab Cars is not just a navigator; they are your guide to the city, ensuring you experience Pune not just as a destination but as a journey filled with cultural richness.</p>

                    <h2>A Sonata of Comfort:</h2>
                    <p>In the vibrancy of Pune's streets, find solace in the plush interiors of our cars. Fab Cars' chauffeur services offer an oasis of tranquillity, allowing you to unwind and savour the views. Let the city's cultural tapestry be the backdrop to your relaxation as our chauffeur skillfully navigates through the streets.</p>

                    <h2>Best Car Rental Service in Pune:</h2>
                    <p>In the kaleidoscope of Pune's cultural canvas, let Fab Cars’ car booking Pune services be your maestro, orchestrating a journey resonating with luxury, comfort, and unparalleled pleasure. As you traverse the city's historical landmarks and modern marvels, let your ride be as memorable as the destinations themselves. For a travel experience that transcends expectations, choose Fab Cars—a celebration of opulence in the heart of Pune. Try the best car rental in Pune and experience the difference.</p>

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