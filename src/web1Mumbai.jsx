import { faArrowUp } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Data12 } from "./web1data"
import { Link } from "react-router"

export let Cities1 = () => {
    return (
        <>
            <div id="cities1-div1">
                <h1 id="cities1-head1" style={{ fontSize: "60px", fontWeight: "500", color: "white", marginLeft: "12.5%", width: "60%", paddingBottom: "0%", paddingTop: "5%", textAlign: "center" }}>Fab Cars' Chauffeur Services in Mumbai.</h1>
                <div id="read1-subdiv1" style={{ paddingTop: "1.5%" }}>
                    <h2 style={{color:"white"}}>Luxury Cars on Rent in Mumbai, Maharashtra</h2>
                    <p id="read1-para1">In the vibrant tapestry of Mumbai, where every street echoes with a myriad of stories, travelling is not just a journey; it's an experience. With our luxury car rental in Mumbai with driver, the destination is as dynamic as the City of Dreams, it calls for a mode of transportation that mirrors its spirit—something that goes beyond the ordinary. Welcome to Fab Cars' chauffeur services in Mumbai, where every ride is a symphony of luxury, comfort, and sheer pleasure. Premium Cars on Rent in Mumbai.</p>
                    <div><Link to={'/web1Book'}><button className='btns read1-btn1'>Book Now</button></Link></div>
                </div>
            </div>

            <div id="Read1-div2">
                <div id="read1-div2-sub1">

                    <h2 id="read1-head1">Top Car Rental in Mumbai</h2>
                    <h2>Luxury Unleashed:</h2>
                    <p>At Fab Cars, we redefine the concept of travel. It's not just about reaching your destination; it's about how you get there. Our fleet of luxury cars, ranging from the sophistication of the BMW 5 Series (BMW rental in Mumbai) to the spacious elegance of a Toyota Commuter 10 Seater, ensures that your journey is as opulent as the city itself. With us, every ride is a statement of style.</p>

                    <h2>The Pleasure of a Chauffeur:</h2>
                    <p>What sets Fab Cars apart is not just the luxury of our vehicles but the grace of our chauffeurs. Trained professionals who understand the pulse of Mumbai, our chauffeurs are not just drivers; they are conductors orchestrating a seamless journey. Courteous, punctual, and well-versed with the city's intricacies, our chauffeurs elevate your travel experience especially when it comes to a car rental in Mumbai airport or as we call it - an Airport Transfer.</p>

                    <h2>Destinations Beyond Boundaries:</h2>
                    <p>Mumbai is a treasure trove of destinations waiting to be explored, and Fab Cars ensures you do it in style. Whether it's the iconic Gateway of India, the bustling streets of Colaba, or the serene Marine Drive, our chauffeur services open the doors to Mumbai's wonders. With Fab Cars, every landmark becomes a part of your personal journey through our car rental in Mumbai for a day.</p>

                    <h2>Tailored Luxury at Your Fingertips:</h2>
                    <p>Fab Cars understand that every traveller is unique, and so are their preferences. Customise your ride—choose your vehicle, select your route, and let us tailor your journey to perfection. These are the benefits of luxury car rental service in India. Whether you're a solo traveller, a couple on a romantic escapade, or a group of friends seeking adventure, Fab Cars adapts to your needs.</p>

                    <h2>Luxury Car Rental in Mumbai:</h2>
                    <p>When it comes to luxury car rental in Mumbai per day, or car rental in Mumbai for outstation journeys, Fab Cars stands out. Our vehicles are not just modes of transportation; they are expressions of indulgence. From the plush interiors to the cutting-edge technology, each car in our fleet is a testament to uncompromising luxury.</p>

                    <h2>Luxury Car Rental in Mumbai with Driver:</h2>
                    <p>Adding an extra layer of comfort, our chauffeur-driven service transforms your travel from mundane to extraordinary. A driver is not just someone behind the wheel; they are your guide to the city, ensuring you experience Mumbai not just as a destination but as a journey.</p>

                    <h2>A Symphony of Comfort:</h2>
                    <p>In the chaos of Mumbai's traffic, find solace in the plush interiors of our cars. Fab Cars' chauffeur services provide an oasis of calm, allowing you to unwind and enjoy the views. Let the city's vibrancy be the backdrop to your relaxation as our chauffeur skillfully manoeuvres through the streets.</p>

                    <h2>The Importance of Hire Luxury Cars in Mumbai:</h2>
                    <p>In the dance of Mumbai's streets, let Fab Cars be your choreographer, orchestrating a journey that resonates with luxury, comfort, and unparalleled pleasure. As you traverse the city's landscapes, let your ride be as memorable as the destinations themselves. Rent a luxury car in Mumbai with driver for a travel experience that transcends the ordinary, choose Fab Cars—a celebration of opulence in the heart of Mumbai.</p>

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