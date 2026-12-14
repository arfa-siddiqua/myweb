import { faArrowUp } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Data12 } from "./web1data"
import { Link } from "react-router"

export let Cities7 = () => {
    return (
        <>
            <div id="cities1-div1">
                <h1 id="cities1-head1" style={{ fontSize: "60px", fontWeight: "500", color: "white", marginLeft: "12.5%", width: "60%", paddingBottom: "0%", paddingTop: "5%", textAlign: "center" }}>Fab Cars' Chauffeur Services in Ahmedabad.</h1>
                <div id="read1-subdiv1" style={{ paddingTop: "1.5%" }}>
                    <h2 style={{color:"white"}}>Luxury Cars on Rent in Ahmedabad.</h2>
                    <p id="read1-para1">In the vibrant city of Ahmedabad, where history meets modernity and tradition blends seamlessly with progress, each journey becomes a tapestry of diverse experiences. Ahmedabad, with its rich cultural heritage and burgeoning contemporary scene, demands a mode of transportation that complements its dynamic spirit. Welcome to Fab Cars' luxury car on rent in Ahmedabad, where every ride is an embodiment of luxury, comfort, and sheer pleasure.</p>
                    <div><Link to={'/web1Book'}><button className='btns read1-btn1'>Book Now</button></Link></div>
                </div>
            </div>

            <div id="Read1-div2">
                <div id="read1-div2-sub1">

                    <h2 id="read1-head1">Rent a Car with Driver in Ahmedabad</h2>
                    <h2>Luxury Unleashed:</h2>
                    <p>Fab Cars takes the ordinary and transforms it into the extraordinary, elevating the concept of travel to new heights. Our fleet of luxury cars, ranging from the iconic Mercedes S-Class to the versatile Toyota Fortuner, ensures that your journey through Ahmedabad is as lavish as the city itself. With Fab Cars’ car hire in Ahmedabad, every ride is a fusion of opulence and sophistication, making a bold statement of style.</p>

                    <h2>The Elegance of a Chauffeur:</h2>
                    <p>What sets Fab Cars apart is not just the luxury of our vehicles but the finesse of our chauffeurs. Highly trained professionals who possess an intricate understanding of Ahmedabad's winding streets, our chauffeurs are not just drivers; they are artisans crafting a seamless travel experience. Polished, punctual, and well-acquainted with the city's diverse landscapes, our chauffeurs elevate your journey to a realm of refined elegance.</p>

                    <h2>Destinations Beyond Imagination:</h2>
                    <p>Ahmedabad, with its rich history and vibrant culture, offers an array of destinations waiting to be explored, and Fab Cars ensures you do it in style. Whether it's the awe-inspiring Sabarmati Ashram, the bustling Manek Chowk, or the tranquil Kankaria Lake, our chauffeur services open the doors to Ahmedabad's wonders. With Fab Cars, each landmark becomes a chapter in your personal journey through this vibrant city. We also do intercity transfers such as car rental in Ahmedabad to Surat or car rental in Ahmedabad to Mumbai to name a few.</p>

                    <h2>Tailored Grandeur at Your Service:</h2>
                    <p>Understanding the uniqueness of every traveller, Fab Cars allows you to customize your ride to perfection. Choose your preferred vehicle, design your route, and let us tailor your journey to your preferences. Whether you're a solo explorer, a couple seeking a romantic escapade, or a group of friends on a cultural odyssey, Fab Cars adapts to your needs with unparalleled precision.</p>

                    <h2>Luxury Car Rental in Ahmedabad:</h2>
                    <p>When it comes to luxury car rental in Ahmedabad, Fab Cars stands at the pinnacle of excellence. Our vehicles are not mere modes of transportation; they are embodiments of indulgence. From sumptuous interiors to cutting-edge technology, each car in our fleet epitomizes uncompromising luxury. Our services are especially helpful when it comes to car rental in Ahmedabad for weddings and car rental in Ahmedabad airport for all the grandeur it provides.</p>

                    <h2>Luxury Car Rental in Ahmedabad with Driver:</h2>
                    <p>Adding an extra layer of comfort, our chauffeur-driven service transforms your travel from routine to extraordinary. A driver with Fab Cars is not merely a navigator; they are your guide to the city, ensuring you experience Ahmedabad not just as a destination but as a journey filled with cultural richness and modern marvels.</p>

                    <h2>A Symphony of Comfort:</h2>
                    <p>In the lively streets of Ahmedabad, find serenity in the plush interiors of our cars. Fab Cars' chauffeur services offer an oasis of tranquillity, allowing you to relax and relish the views. Let the city's vibrant culture be the backdrop to your relaxation as our chauffeur skillfully navigates through the streets.</p>

                    <h2>Best Car Rental Service in Ahmedabad:</h2>
                    <p>In the vibrant tapestry of Ahmedabad's cultural and contemporary landscape, let Fab Cars’ Ahmedabad car rental with driver service be your conductor, orchestrating a journey resonating with luxury, comfort, and unparalleled pleasure. As you traverse the city's historical and modern wonders, let your ride be as memorable as the destinations themselves. For a travel experience that surpasses expectations, choose Fab Cars—a celebration of opulence in the heart of Ahmedabad. Try our car on rent with driver in Ahmedabad for a day and feel the difference.</p>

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