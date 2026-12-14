import { faArrowUp } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Data12 } from "./web1data"
import { Link } from "react-router"

export let Cities4 = () => {
    return (
        <>
            <div id="cities1-div1">
                <h1 id="cities1-head1" style={{ fontSize: "60px", fontWeight: "500", color: "white", marginLeft: "12.5%", width: "60%", paddingBottom: "0%", paddingTop: "5%", textAlign: "center" }}>Fab Cars' Chauffeur Services in Bangalore.</h1>
                <div id="read1-subdiv1" style={{ paddingTop: "1.5%" }}>
                    <h2 style={{color:"white"}}>Luxury Cars on Rent in Bangalore, Karnataka</h2>
                    <p id="read1-para1">In the Silicon Valley of India, where technology converges with tradition, every journey becomes a harmonious blend of innovation and cultural charm. Bangalore, with its dynamic spirit, demands a mode of transportation that aligns with its progressive vibe. Welcome to Fab Cars' chauffeur services in Bangalore, where every ride is synonymous with luxury, comfort, and sheer pleasure. Our luxury car rental in Bangalore with driver puts an end to all your chauffeur needs!</p>
                    <div><Link to={'/web1Book'}><button className='btns read1-btn1'>Book Now</button></Link></div>
                </div>
            </div>

            <div id="Read1-div2">
                <div id="read1-div2-sub1">

                    <h2 id="read1-head1">Best Car Rental in Bangalore</h2>
                    <h2>Luxury Unleashed:</h2>
                    <p>At Fab Cars, we redefine the concept of travel, making it an experience to cherish. Our luxury car rental Bangalore fleet, ranging from the sleek sophistication of a Mercedes S Class to the spacious comfort of a Toyota Fortuner, ensures that your journey through Bangalore is as stylish as the city itself. With Fab Cars, each ride is a manifestation of elegance and luxury. Be it a car rental in Bangalore airport for a simple airport transfer or a car rental in Bangalore for outstation travel.</p>

                    <h2>The Splendor of a Chauffeur:</h2>
                    <p>What distinguishes Fab Cars is not just the luxury of our vehicles but the sophistication of our chauffeurs. Trained professionals with an intimate knowledge of Bangalore's ever-evolving landscape, our chauffeurs are not just drivers; they are conductors orchestrating a seamless journey. Courteous, punctual, and well-acquainted with the city's dynamic character, our chauffeurs elevate your travel experience with our car rental in Bangalore per day.</p>

                    <h2>Destinations Beyond Boundaries:</h2>
                    <p>Bangalore, with its eclectic mix of gardens, tech parks, and vibrant markets, offers a plethora of destinations waiting to be explored, and Fab Cars ensures you do it in style. Whether it's the serene Lalbagh Botanical Garden, the bustling streets of MG Road, or the innovative vibes of Electronic City, our chauffeur services open the doors to Bangalore's wonders. With Fab Cars, every landmark becomes a chapter in your personal journey.</p>

                    <h2>Tailored Luxury at Your Fingertips:</h2>
                    <p>Fab Cars understands the uniqueness of every traveller and allows you to customise your ride to perfection. Choose your preferred vehicle, map your route, and let us tailor your journey to your preferences. Whether you're a solo explorer, a couple seeking a romantic escapade, or a group of friends exploring the city's tech and cultural hubs, Fab Cars adapts to your needs with unparalleled precision.</p>

                    <h2>Luxury Car Rental in Bangalore:</h2>
                    <p>When it comes to luxury car rental in Bangalore, Fab Cars stands out as a paragon of excellence. Our vehicles are not merely modes of transportation; they are expressions of indulgence. From the plush interiors to the cutting-edge technology, each car in our fleet is a testament to uncompromising luxury. Our premium cars for rent in Bangalore are carefully selected to make your day a memorable one.</p>

                    <h2>Luxury Car Rental in Bangalore with Driver:</h2>
                    <p>Adding an extra layer of comfort, our chauffeur-driven service transforms your travel from routine to extraordinary. A driver with Fab Cars is not just someone behind the wheel; they are your guide to the city, ensuring you experience Bangalore not just as a destination but as a journey filled with innovation and cultural richness.</p>

                    <h2>A Symphony of Comfort:</h2>
                    <p>In the hustle and bustle of Bangalore's tech-driven streets, find solace in the plush interiors of our cars. Fab Cars' chauffeur services provide an oasis of tranquillity, allowing you to unwind and savour the views. Let the city's vibrancy be the backdrop to your relaxation as our chauffeur skillfully navigates through the streets.</p>

                    <h2>Car Hire in Bangalore with Driver:</h2>
                    <p>In the vibrant tapestry of Bangalore's cultural and technological landscape, let Fab Cars be your curator, orchestrating a journey resonating with luxury, comfort, and unparalleled pleasure. As you traverse the city's innovative hubs and cultural gems, let your ride be as memorable as the destinations themselves. For a travel experience that transcends expectations, choose Fab Cars—a celebration of opulence in the heart of Bangalore. Try our premium car rental in Bangalore with driver and experience the difference.</p>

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