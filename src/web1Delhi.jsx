import { faArrowUp } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Data12 } from "./web1data"
import { Link } from "react-router"

export let Cities2 = () => {
    return (
        <>
            <div id="cities1-div1">
                <h1 id="cities1-head1" style={{ fontSize: "60px", fontWeight: "500", color: "white", marginLeft: "12.5%", width: "60%", paddingBottom: "0%", paddingTop: "5%", textAlign: "center" }}>Fab Cars' Chauffeur Services in Delhi.</h1>
                <div id="read1-subdiv1" style={{ paddingTop: "1.5%" }}>
                    <h2 style={{color:"white"}}>Luxury Cars on Rent in Delhi</h2>
                    <p id="read1-para1">In the heart of India's vibrant capital, where history and modernity seamlessly intertwine, every journey becomes a tale of cultural immersion with a luxury car rental in Delhi. Delhi, with its historical monuments, bustling markets, and eclectic neighbourhoods, demands a mode of transportation that complements its diverse character. Welcome to Fab Cars' chauffeur services in Delhi, where each ride is an ode to luxury, comfort, and sheer pleasure; be it a requirement for a wedding car rental in Delhi or a Delhi airport car rental with driver service.</p>
                    <div><Link to={'/web1Book'}><button className='btns read1-btn1'>Book Now</button></Link></div>
                </div>
            </div>

            <div id="Read1-div2">
                <div id="read1-div2-sub1">

                    <h2 id="read1-head1">Luxury Car Rental in New Delhi</h2>
                    <h2>Luxury Unleashed:</h2>
                    <p>Fab Cars takes the concept of travel to new heights, transcending the mundane and transforming it into an experience to remember. With a full day car rental in Delhi, our fleet of luxury cars, ranging from the timeless elegance of a Mercedes S Class to the opulence of a Toyota Fortuner, ensures that your journey through Delhi is as grand as the city itself. With Fab Cars, every ride is a fusion of opulence and sophistication.</p>

                    <h2>The Elegance of a Chauffeur:</h2>
                    <p>What sets Fab Cars apart is not just the luxury of our vehicles but the finesse of our chauffeurs. Trained professionals with an intimate knowledge of Delhi's labyrinthine streets, our chauffeurs are not just drivers; they are curators of an exquisite travel experience. Polite, punctual, and well-acquainted with the city's tapestry, our chauffeurs elevate your travel to a seamless and graceful affair.</p>

                    <h2>Destinations Unveiled:</h2>
                    <p>Delhi, with its rich historical tapestry, offers a plethora of destinations waiting to be explored, and Fab Cars ensures you do it in style. Whether it's the majestic Red Fort, the bustling lanes of Chandni Chowk, or the peaceful Lotus Temple, our chauffeur services open the gates to Delhi's wonders. With Fab Cars, each landmark becomes a chapter in your personal journey.</p>

                    <h2>Tailored Grandeur at Your Beck and Call:</h2>
                    <p>Understanding that every traveller is unique, Fab Cars allows you to customize your ride to perfection. Choose your preferred vehicle, chart your route, and let us tailor your journey to your preferences. Whether you're a solo adventurer, a couple seeking a romantic escapade, or a group of friends on a cultural exploration, Fab Cars adapts to your needs with unparalleled precision.</p>

                    <h2>Luxury Car Rental in Delhi for Wedding:</h2>
                    <p>When it comes to luxury car rental in Delhi for weddings or luxury car rental for Delhi airport transfers, Fab Cars stands as a beacon of excellence. Our vehicles are not just means of transportation; they are statements of indulgence. From the luxurious interiors to the cutting-edge technology, each car in our fleet epitomizes uncompromising luxury. Imagine reaching your wedding venue in the ever stylish Mercedes Benz making heads turn as you make your statement!</p>

                    <h2>Luxury Car Rental in Delhi with Driver:</h2>
                    <p>Adding an extra layer of comfort, our chauffeur-driven service transforms your travel from ordinary to extraordinary. A driver with Fab Cars is not merely a navigator; they are your guide to the city, ensuring you experience Delhi not just as a destination but as a journey filled with cultural richness.</p>

                    <h2>A Serenade of Comfort:</h2>
                    <p>Amidst the hustle and bustle of Delhi's streets, find solace in the plush interiors of our cars. Fab Cars' chauffeur services offer an oasis of tranquillity, allowing you to unwind and savour the views. Let the city's history be the backdrop to your relaxation as our chauffeur expertly navigates through the streets.</p>

                    <h2>Premium Cars on Rent in Delhi:</h2>
                    <p>In the grandeur of Delhi's cultural landscape, let Fab Cars be your orchestrator, choreographing a journey resonating with luxury, comfort, and unparalleled pleasure. As you traverse the city's historical and modern wonders, let your ride be as memorable as the destinations themselves. Choose our car rental with driver in Delhi, India for a travel experience that transcends expectations, choose Fab Cars—a celebration of opulence in the heart of Delhi.</p>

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