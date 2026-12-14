import { faArrowUp } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Data12 } from "./web1data"
import { Link } from "react-router"

export let Cities3 = () => {
    return (
        <>
            <div id="cities1-div1">
                <h1 id="cities1-head1" style={{ fontSize: "60px", fontWeight: "500", color: "white", marginLeft: "12.5%", width: "60%", paddingBottom: "0%", paddingTop: "5%", textAlign: "center" }}>Fab Cars' Chauffeur Services in Ajmer.</h1>
                <div id="read1-subdiv1" style={{ paddingTop: "1.5%" }}>
                    <h2 style={{color:"white"}}>Luxury Cars on Rent in Ajmer, Rajasthan</h2>
                    <p id="read1-para1">In the heart of Rajasthan, where the echoes of regality resonate through the arid landscapes, every journey becomes a royal escapade. Ajmer, with its rich cultural heritage and breathtaking vistas, beckons travellers to immerse themselves in the grandeur of the land of kings. Welcome to Fab Cars' car rental in Ajmer chauffeur services, where each ride is a regal symphony of luxury, comfort, and sheer pleasure.</p>
                    <div><Link to={'/web1Book'}><button className='btns read1-btn1'>Book Now</button></Link></div>
                </div>
            </div>

            <div id="Read1-div2">
                <div id="read1-div2-sub1">

                    <h2 id="read1-head1">Car Rental Service in Ajmer</h2>
                    <h2>Regal Opulence:</h2>
                    <p>Fab Cars redefines the very essence of travel, elevating it to an experience that befits the royal charm of Ajmer. Our fleet of luxury cars, ranging from the majestic Mercedes S class to the spacious Toyota Fortuner, ensures that your journey through Rajasthan is as opulent as the state itself. With Fab Cars, every ride is a manifestation of regality and sophistication.</p>

                    <h2>The Grandeur of a Chauffeur:</h2>
                    <p>What sets Fab Cars apart is not just the luxury of our vehicles but the majesty of our chauffeurs. Trained professionals well-versed in the nuances of Rajasthan's royal tapestry, our chauffeurs are not mere drivers; they are custodians of a royal expedition. Polished, punctual, and intimately acquainted with the region's treasures, our chauffeurs transform your travel into a seamless and majestic affair.</p>

                    <h2>Destinations Fit for Royalty:</h2>
                    <p>Ajmer, with its palaces, temples, and vibrant markets, offers a plethora of destinations waiting to be explored, and Fab Cars ensures you do it in royal style. Whether it's the grandeur of the Ajmer Sharif Dargah, the serene Ana Sagar Lake, or the regal Taragarh Fort, our chauffeur services open the gates to Ajmer's treasures. With Fab Cars, each landmark becomes a chapter in your royal journey. We also do intercity transfers such as car rental in Jaipur to Ajmer, car rental for Ajmer to Pushkar, car hire Ajmer to Ahmedabad, car rental for Ajmer to Bhilwara, car rent from Ajmer to Kumbhalgarh and more.</p>

                    <h2>Tailored Majesty at Your Service:</h2>
                    <p>Recognizing the individuality of every traveller, Fab Cars’ car rental service at Ajmer allows you to customise your ride to perfection. Choose your preferred vehicle, plan your route, and let us tailor your journey to match your preferences. Whether you're a solo explorer, a couple seeking a romantic retreat, or a group of friends on a royal sojourn, Fab Cars adapts to your needs with unparalleled precision.</p>

                    <h2>Luxury Car Rental in Ajmer:</h2>
                    <p>In the realm of luxury car rental in Ajmer, Fab Cars stands as a testament to unparalleled excellence. Our vehicles transcend mere modes of transportation; they are expressions of indulgence. From the lavish interiors to the cutting-edge technology, each car in our fleet epitomizes the uncompromising luxury befitting the royal land of Rajasthan.</p>

                    <h2>Luxury Car Rental in Ajmer with Driver:</h2>
                    <p>Enhancing your royal experience, our chauffeur-driven service transforms your travel from mundane to majestic. A driver with Fab Cars is not just a navigator; they are your guide to the region, ensuring you experience Ajmer not just as a destination but as a journey filled with regal splendour.</p>

                    <h2>A Serenade of Comfort Amidst Royalty:</h2>
                    <p>Amidst the regal landscapes of Rajasthan, find solace in the plush interiors of our cars. Fab Cars' chauffeur services offer an oasis of tranquillity, allowing you to unwind and relish the views of palaces and forts. Let the grandeur of Rajasthan be the backdrop to your relaxation as our chauffeur skillfully navigates through the historic streets.</p>

                    <h2>Wedding car rental services in Ajmer:</h2>
                    <p>In the opulence of Rajasthan's royal embrace, let Fab Cars’ wedding car hire in Ajmer be your maestro, orchestrating a journey resonating with luxury, comfort, and unparalleled pleasure. As you traverse the royal treasures of Ajmer, let your ride be as memorable as the regal destinations themselves. For a travel experience that transcends expectations, choose Fab Cars’ car rental for wedding in Ajmer—a celebration of regality in the heart of Rajasthan. Try our car hire in Ajmer Rajasthan to know the difference.</p>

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