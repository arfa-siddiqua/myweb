import { Link } from "react-router"
import { Data11, Data12, Data4 } from "./web1data"
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faApple, faFacebookSquare, faInstagram, faSquareLinkedin, faSquarePinterest, faTwitter } from "@fortawesome/free-brands-svg-icons";
import { faArrowUp, faAt, faContactBook, faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";

export let Read1 = () => {
    return (
        <>
            <div id="Read1-div1">
                <div id="read1-subdiv1">
                    <h1 id="read1-head1" style={{fontSize:"55px",fontWeight:"500"}}>Airport Transfers</h1>
                    <p id="read1-para1"> The reliability of a chauffeured car is essential for a pleasant and comfortable journey. A convenient chauffeur service ensures your comfort and makes your trip easier and more memorable.</p>
                    <div><Link to={'/web1Book'}><button className='btns read1-btn1'>Book Now</button></Link></div>
                </div>
            </div>

            <div id="Read1-div2">
                <div id="read1-div2-sub1">

                    <h2 id="read1-head1">Airport Transfers With Luxury Car Services in India</h2>

                    <p>Fab Cars Chauffeur Services offers airport transfers to all major airports in India,
                        including Delhi, Mumbai, Bangalore, Hyderabad, and more.We provide a comprehensive range
                        of airport transfer services, ensuring a seamless experience for our valued customers.</p>

                    <p> At Fab Cars, we prioritize your comfort above all else. When you choose to hire our Indian
                        chauffeur service, you can be confident that you will travel in style and with utmost comfort.
                        We are dedicated to delivering exceptional service and treating each client with the highest level
                        of care and professionalism.</p>

                    <p>Our chauffeur services in India are designed to provide the utmost convenience and comfort.
                        Our team of professional and experienced drivers ensures that you can simply sit back, relax,
                        and enjoy the ride. Upon arrival at the airport, our drivers will be easily identifiable with a name board,
                        ready to escort you to your chosen vehicle in luxurious surroundings.</p>

                    <p>Your well-equipped chauffeur-driven car will be waiting at the airport, equipped with amenities such as WiFi,
                        bottled water, mobile and laptop charging facilities, and more. We strive to ensure that every aspect of your journey
                        is comfortable and convenient.</p>

                    <p>Choose Fab Cars for your airport transfer needs and experience the epitome of luxury and convenience.
                        We are committed to providing the best possible service to our valued clients.</p>


                    <h2 id="read1-head1">Fab Cars Promise To Be The Best Indian Airport Transfers Service Provider</h2>
                    <p>Fab Cars has a team of professional airport chauffeurs who are dedicated to providing the best airport transfer service in India.
                        Some of the airports we serve, along with meet and greet services, are listed below.</p>

                    <h2 id="read1-head1" style={{ paddingBottom: "5%" }}>Top 5 Airports Covered In India</h2>

                    {Data11.map((val, key) => {
                        return (
                            <div key={key}>
                                <h2 style={{ paddingBottom: "1%" }}>{val.head}</h2>
                                <p>{val.para}</p>
                            </div>
                        )
                    })}

                </div>

                <div id="read1-div2-sub2">
                    <div id="read1-div2-minisub1">
                        <div style={{ backgroundColor: "rgba(235, 131, 34, 1)", width: "19%", height: "100%" }}></div>
                        <div id="read1-flex-holder" style={{ width: "90%", position: "absolute", top: "12.5%", left: "9.5%", height: "83%", display: "flex", flexDirection: "column", gap: "2%" }}>

                            {Data12.map((val, key) => {
                                return (
                                    <div id="read1-hover" key={key} style={{height: "15%", display: "flex", gap: "5%" }}>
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

             <div id='fixed'><a href='#Read1-div1'><FontAwesomeIcon icon={faArrowUp} style={{ color: "white" }} /></a> </div>
        </>
    )
}


export let Read2 = () => {

    let [activeIndex, setActiveIndex] = useState(0);
    let [mobile, setMobile] = useState(window.innerWidth <= 990)

    useEffect(() => {
        const Resize = () => {
            setMobile(window.innerWidth <= 990);
        };
        window.addEventListener("resize", Resize);
    }, []);


    let array = [0, 1, 2, 3, 4];

    return (
        <>
            <div id="ser-div2">

                <div id="ser-three">
                    <h2 id="ser-head2">Travel In Complete Comfort And Safety</h2>
                    <p id="para3">We pride ourselves on having a modern and reliable fleet at the disposal of our clients. Our experienced team goes the extra mile to offer exceptional chauffeur service that exceeds your expectations.</p>
                </div>

                <div id="ser-four">
                    <div id="ser-sub">
                        <img src="./images/ser-logo1.png" />
                        <h3 id="ser-head3">Professionalism</h3>
                        <p id="para5">Professionalism is key to our services. This means royalty treatment, skilled chauffeurs and of course, the comfort of being driven in your own car.</p>
                    </div>

                    <div id="ser-sub">
                        <img src="./images/ser-logo2.png" />
                        <h3 id="ser-head3">Commitment To Quality</h3>
                        <p id="para5">We know the value of commitment to quality. We are dedicated to ensuring you get the perfect experience anytime you use our services.</p>
                    </div>

                    <div id="ser-sub">
                        <img src="./images/ser-logo3.png" />
                        <h3 id="ser-head3">Personalised Services</h3>
                        <p id="para5">Not only do we focus on quality but also ensure the company builds a long-lasting relationship with you by providing personalised services.</p>
                    </div>
                </div>

            </div>


            <div id='bgimg'>
                <div id='bgcolor'>
                    <p id='offer' style={{ textAlign: "center", fontSize: "60px", fontWeight: "bolder", fontFamily: "arial", marginTop: "40px", color: "black" }}>What We Offer</p>

                    <div id='fun4'>
                        <div id='offerdiv' style={{ width: "3995px", height: "170px", marginTop: "35px", display: "flex", textAlign: "left", transition: "all 1s", transform: `translateX(-${activeIndex * (window.innerWidth <= 990 ? 390 : 825)}px)` }}>
                            {Data4.map((val, key) => {
                                return (
                                    <div id='offerdivs' key={key}>
                                        <div><img src={val.img} style={{ width: "75px" }} /> </div>
                                        <div style={{ marginLeft: "8px" }}>
                                            <h4 style={{ fontWeight: "bolder" }}>{val.head}</h4>
                                            <p style={{ fontSize: "20px" }}>{val.para}</p>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>

                        <div id='dotsdiv' style={{ display: "flex", justifyContent: "center", marginTop: "15px" }}>
                            {(mobile ? Data4 : array).map((val, i) => {
                                return (
                                    <div id='dots4' key={i} onClick={() => setActiveIndex(i)} style={{ backgroundColor: i === activeIndex ? "lightseagreen" : "lightgray" }}></div>
                                )
                            })}
                        </div>

                    </div>
                </div>

                <div id='footer1'>
                    <p id='footer1head' style={{ fontSize: "50px", fontWeight: "bold" }}>Book Online With Fab Cars Chauffeur Services.</p>
                    <p id='footer1para' style={{ fontSize: "22px" }}>Request a no-obligation quick quote or get in touch with us, we will be delighted to help you! Simply be seated in the rear seat and enjoy the ride while we get you to your destination.</p>
                    <Link to={'/web1Book'}><button className='btns btn5'>Book Now</button></Link>
                </div>

                <div id='footer2'>

                    <div id='subfooter'>
                        <div className='subfooter one'>
                            <img src='./images/fabcars logo1.jpg' style={{ width: "100%", paddingBottom: "12px" }} />
                            <h4 style={{ paddingBottom: "15px" }}>Download Our App</h4>

                            <div style={{ border: "solid 1px", height: "75px", display: "flex", marginBottom: "25px", cursor: "pointer" }}>
                                <FontAwesomeIcon icon={faApple} style={{ fontSize: "50px", marginLeft: "5px", marginTop: "10px" }} />
                                <div style={{ width: "160px", marginTop: "12px", fontSize: "16px" }}>Download on the <span /> <h5>App Store</h5></div>
                            </div>

                            <div style={{ border: "solid 1px", height: "58px", paddingLeft: "25px", paddingTop: "15px", display: "flex", cursor: "pointer" }}>
                                <FontAwesomeIcon icon={faLocationDot} style={{ fontSize: "18px", paddingTop: "3px" }} />
                                <p style={{ fontSize: "18px" }}>Fab Cars on Map</p>
                            </div>
                        </div>


                        <div className='subfooter two'>
                            <h4 style={{ marginTop: "8px", marginBottom: "25px" }}>Fab Cars Services</h4>
                            <li>Airport Chauffeurs</li>
                            <li>Corporate Chauffeurs</li>
                            <li>Private jet Chauffeurs</li>
                            <li>Event Chauffeurs</li>
                            <li>India Sightseeing</li>
                            <li>Wedding Chauffeurs</li>
                        </div>

                        <div className='subfooter three'>
                            <h4 style={{ marginTop: "8px" }}>Fab Cars Features</h4>
                            <li>Fab cars Service</li>
                            <li>Fab cars Fleet</li>
                            <li>Blog</li>
                        </div>

                        <div className='subfooter four'>
                            <h4 style={{ marginTop: "8px" }}>Connect With Us</h4>
                            <li><FontAwesomeIcon icon={faPhone} style={{ fontSize: "20px", color: "rgb(255, 136, 0)" }} /> +91 98765 43210</li>
                            <li><FontAwesomeIcon icon={faAt} style={{ fontSize: "20px", color: "rgb(255, 136, 0)" }} />booking@fabcars.in</li>
                            <li><FontAwesomeIcon icon={faContactBook} style={{ fontSize: "20px", color: "rgb(255, 136, 0)" }} />1019, One Lodha Palace, Senapati Bapat Marg, Lower Parel-40001</li>

                            <div style={{ height: "95px", display: "flex", alignItems: "center", color: "rgb(255, 136, 0)" }}>
                                <FontAwesomeIcon icon={faFacebookSquare} style={{ fontSize: "30px", marginRight: "10px" }} />
                                <FontAwesomeIcon icon={faTwitter} style={{ fontSize: "30px", marginRight: "10px" }} />
                                <FontAwesomeIcon icon={faInstagram} style={{ fontSize: "30px", marginRight: "10px" }} />
                                <FontAwesomeIcon icon={faSquareLinkedin} style={{ fontSize: "30px", marginRight: "10px" }} />
                                <FontAwesomeIcon icon={faSquarePinterest} style={{ fontSize: "30px", marginRight: "10px" }} />
                            </div>
                        </div>
                    </div>
                    <hr id='footerhr1' style={{ color: "white", marginLeft: "100px", width: "85%" }} />
                    {/*width: "1150px"*/}


                    <div className='subfooter five'>
                        <div>
                            <p style={{ fontSize: "18px", color: "whitesmoke" }}>© 2025 Fab Cars. All Rights Reserved.</p>
                            <p style={{ fontSize: "18px", color: "whitesmoke" }}>Fab Cars operates under Fab Cars Private Limited and Fab Cars Rentals LLP.</p>
                        </div>

                        <div style={{ display: "flex", gap: "15px" }}>
                            <li>Privacy Policy</li>
                            <li>| Terms & Conditions</li>
                        </div>

                    </div>
                    <hr id='footerhr1' />


                    <p id='footer-last-para' style={{ color: "whitesmoke", marginLeft: "100px", marginTop: "30px", width: "1130px" }}>Legal Disclaimer: All services provided by Fab Cars are subject to availability and applicable terms & conditions. Fab Cars Private Limited and Fab Cars Rentals LLP operate independently while adhering to industry regulations and compliance standards.</p>


                </div>


            </div>
        </>
    )
}