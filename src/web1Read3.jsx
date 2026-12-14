import { Link } from "react-router"
import { Data12 } from "./web1data"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowUp } from "@fortawesome/free-solid-svg-icons"

export let Read4 = () => {
    return (
        <>
            <div id="Read3-div1">
                <div id="read1-subdiv1">
                    <h1 id="read1-head1" style={{ fontSize: "55px", fontWeight: "500" }}>Event Chauffeurs</h1>
                    <p id="read1-para1"> Fab Cars specialise in offering comprehensive ground transportation services for events of all sizes throughout India.</p>
                    <div><Link to={'/web1Book'}><button className='btns read1-btn1'>Book Now</button></Link></div>
                </div>
            </div>

            <div id="Read1-div2">
                            <div id="read1-div2-sub1">
            
                                <h2 id="read1-head1">Premium Fleet Of Vehicles For Transfers</h2>
                                <p>Fab Cars boast a high-end fleet designed to cater to all types of event transfers. Our exceptional range of vehicles ensures that we can meet the diverse needs and preferences of our clients. Whether it's a corporate event, wedding, conference, or any special occasion, we have the perfect luxury car to make a lasting impression. From elegant sedans to spacious SUVs, our fleet comprises top-of-the-line models from renowned brands. Each vehicle is meticulously maintained to ensure reliability, comfort, and style. With Fab Cars, you can expect a seamless and sophisticated transportation experience, elevating the overall ambience of your event.</p>
            
            
                                <h2 id="read1-head1">Airport Pick-Up Chauffeurs For Events</h2>
                                <p>If you require airport pickups for your event guests, Fab Cars is here to assist. We offer a wide selection of vehicles to accommodate varying passenger numbers and luggage requirements. Among our fleet, the Mercedes Benz V Class chauffeur car stands out as the most popular choice for airport transfers. Its spacious cabin and generous luggage compartment make it highly sought after. To ensure efficiency, our vehicles are equipped with flight tracking technology, allowing us to monitor the arrival and departure times of your flights. With our luxury chauffeur-driven vehicles, Fab Cars takes airport travel to the next level, ensuring a premium experience for your guests.</p>
            
                                <h2 id="read1-head1">Event Chauffeur Service For Celebrities, VIPs And Royalty</h2>
                                <p>Our Event Chauffeur Services in India provide an exceptional car rental service for those seeking the finest travel experience. Our services exude an air of elegance and sophistication. Engage a chauffeur to make a grand entrance and indulge in a luxurious lifestyle. You can hire a chauffeur to elevate your way of life and enjoy the epitome of luxury.</p>
            
                                <h2 id="read1-head1">Sports Event Chauffeur Service</h2>
                                <p>Clients can always rely on Fab Cars to provide a 45-seater Volvo coach for transporting their players to any sporting event, ensuring significant time and cost savings. With our spacious and comfortable coaches, players can travel together in a convenient and secure manner. The Volvo coaches in our fleet are renowned for their reliability and exceptional features, guaranteeing a smooth and enjoyable journey. By opting for our coach rental service, clients can streamline transportation logistics, consolidate the team's travel arrangements, and eliminate the need for multiple vehicles. This not only saves valuable time but also reduces expenses associated with separate transportation arrangements, making it an efficient and cost-effective solution for sports teams.</p>
            
                                <h2 id="read1-head1">Private Event Chauffeur Service</h2>
                                <p>Customers can elevate their experience by opting for chauffeur-driven cars for private events in India, such as weddings. Weddings are joyous and unforgettable occasions, and hiring a chauffeur from our company can add a touch of distinction and make the day even more special. We provide a diverse selection of vehicles for special occasions, including chauffeur-driven Mercedes S-Class, Mercedes V-Class, Mercedes E-Class, and MPV vehicles. Additionally, we can arrange airport transfer cars to ensure seamless pick-up and drop-off for guests arriving at the airport. Trust us to enhance your wedding day with our premium chauffeur services, tailored to create cherished memories.</p>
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

                         <div id='fixed'><a href='#Read3-div1'><FontAwesomeIcon icon={faArrowUp} style={{ color: "white" }} /></a> </div>
        </>
    )
}