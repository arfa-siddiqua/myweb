import { faArrowUp } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Data12 } from "./web1data"
import { Link } from "react-router"

export let Cities5 = () => {
    return (
        <>
            <div id="cities1-div1">
                <h1 id="cities1-head1" style={{ fontSize: "60px", fontWeight: "500", color: "white", marginLeft: "12.5%", width: "60%", paddingBottom: "0%", paddingTop: "5%", textAlign: "center" }}>Fab Cars' Chauffeur Services in Chennai.</h1>
                <div id="read1-subdiv1" style={{ paddingTop: "1.5%" }}>
                    <h2 style={{color:"white"}}>Luxury Cars on Rent in Chennai, Tamil Nadu</h2>
                    <p id="read1-para1">In the coastal charm of Chennai, where tradition meets modernity, and the aroma of filter coffee mingles with the sea breeze, every journey unfolds as a unique chapter. Exploring the cultural richness of Tamil Nadu's capital requires a mode of transportation that resonates with the city's diverse spirit. Welcome to Fab Cars' chauffeur services in Chennai, where each ride is a harmonious blend of luxury, comfort, and sheer pleasure. Our rental cars in Chennai with driver take care of all your chauffeuring needs.</p>
                    <div><Link to={'/web1Book'}><button className='btns read1-btn1'>Book Now</button></Link></div>
                </div>
            </div>

            <div id="Read1-div2">
                <div id="read1-div2-sub1">

                    <h2 id="read1-head1">Premium Car Rental in Chennai</h2>
                    <h2>Luxury Unleashed:</h2>
                    <p>Fab Cars redefines the very essence of travel with its car rental in Chennai with driver services, elevating it from a simple commute to an indulgent experience. Our fleet of luxury cars, ranging from the classic sophistication of a Mercedes Benz S Class to the spacious elegance of a Toyota Fortuner, ensures that your journey through Chennai is as refined as the city itself. With Fab Cars’ luxury car rental in Chennai with driver, every ride is a testament to opulence and style.</p>

                    <h2>The Artistry of a Chauffeur:</h2>
                    <p>What sets Fab Cars apart is not just the luxury of our vehicles but the artistry of our chauffeurs. Trained professionals with an innate understanding of Chennai's dynamic landscape, our chauffeurs are not merely drivers; they are artists crafting a seamless travel experience. Polished, punctual, and well-acquainted with the city's nuances, our chauffeurs elevate your journey to an artful affair.</p>

                    <h2>Destinations Enchanted:</h2>
                    <p>Chennai, with its rich cultural heritage and vibrant neighbourhoods, invites exploration, and Fab Cars ensures you do it in style. Whether it's the iconic Marina Beach, the historic Kapaleeshwarar Temple, or the bustling streets of T. Nagar, our chauffeur services open the doors to Chennai's wonders. With Fab Cars, each landmark becomes a portal to the city's unique tapestry. We also do intercity transfers such as car rental from Chennai to Mahabalipuram, car rental from Chennai to Bangalore, car rental from Chennai to Pondicherry and more.</p>

                    <h2>Tailored Elegance at Your Service:</h2>
                    <p>Recognizing that every traveler is unique, Fab Cars allows you to personalize your ride. Select your preferred vehicle, outline your route, and let us tailor your journey to perfection. Whether you're a solo explorer, a couple seeking a romantic getaway, or a group of friends on a cultural expedition, Fab Cars adapts to your needs with unparalleled finesse.</p>

                    <h2>Car Hire in Chennai with Driver:</h2>
                    <p>When it comes to luxury car rental in Chennai, Fab Cars stands as a beacon of excellence. Our vehicles transcend mere transportation; they embody the epitome of indulgence. From the lavish interiors to the cutting-edge technology, each car in our fleet exemplifies uncompromising luxury.</p>

                    <h2>Luxury Car Rental in Chennai with Driver:</h2>
                    <p>Adding an extra layer of comfort, our chauffeur-driven service transforms your travel from ordinary to extraordinary. A driver with Fab Cars is not just a navigator; they are your guide to the city, ensuring you experience Chennai not just as a destination but as a journey filled with cultural allure.</p>

                    <h2>A Symphony of Comfort:</h2>
                    <p>Amidst the vibrant energy of Chennai's streets, find solace in the plush interiors of our cars. Fab Cars' premium car rental Chennai services provide an oasis of tranquillity, allowing you to relax and relish the views. Let the city's cultural charm be the backdrop to your comfort as our chauffeur expertly navigates through the streets.</p>

                    <h2>Rental Car with Driver Chennai:</h2>
                    <p>In the enchanting rhythm of Chennai's cultural beats, let Fab Cars be your maestro, orchestrating a journey filled with luxury, comfort, and unparalleled pleasure. As you traverse the city's cultural landmarks and modern marvels, let your ride be as memorable as the destinations themselves. For a travel experience that surpasses expectations, choose Fab Cars—a celebration of opulence amidst the cultural tapestry of Chennai. Try our luxury car rental in Chennai and experience the difference. From a simple Toyota Innova car rental Chennai airport transfer to outstation transfers. We cover all services.</p>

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