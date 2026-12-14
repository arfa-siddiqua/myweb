import { Link } from "react-router"
import { Data2, Data3 } from "./web1data"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faApple, faFacebookSquare, faInstagram, faSquareLinkedin, faSquarePinterest, faTwitter } from "@fortawesome/free-brands-svg-icons"
import { faArrowUp, faAt, faContactBook, faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons"

export let FabCities1 = () => {
    return (
        <>
            <div id="Ser-div1">

                <div id="ser-one">
                    <p id="ser-para1">Offering Unparalleled Levels Of Chauffeur Services in India</p>
                    <p id="ser-para2">We offer unparalleled levels of chauffeur services for a surprisingly affordable rate. The finest selection of luxury vehicles coupled with the best chauffeurs in the business makes FabCars your ultimate, luxury travel solution.</p>
                    <Link to={'/web1Book'}><button className="btns serbtn1">Book Now</button></Link>
                </div>

                <div id="ser-two">
                    <img src="./images/cities-man1.webp" style={{ width: "100%", borderRadius: "1%" }} />
                </div>
            </div>

            <div style={{ backgroundColor: "white", paddingTop: "0.2%" }}>
                <div id='servicediv' style={{ textAlign: "center", marginTop: "50px" }}>
                    <h1 id='servicehead' style={{ fontSize: "55px", fontFamily: "arial", fontWeight: "bolder", marginBottom: "0px" }}>Our Services</h1>
                    <h5 id='servicepara' >We are more than just a chauffeur company. With our multitude of services, we are a way of living.</h5>
                </div>

                <div className='servs ser1'>
                    {Data2.map((val, key) => {
                        return (
                            <div id='ser' key={key}>
                                <div id='serdiv1'><img src={val.img1} className='imgs img2' /></div>
                                <h3 style={{ marginLeft: "25px", color: "rgb(94, 92, 92)" }}>{val.head1}</h3>
                                <p style={{ marginLeft: "25px", marginTop: "13px", textAlign: "left", fontSize: "17px", marginRight: "43px" }}>{val.name1}</p>
                                <Link to={val.btn1}><button className='btns btn4'>Read More</button></Link>
                            </div>
                        )
                    })}
                </div>

                <div className='servs ser2' style={{ marginBottom: "50px" }}>
                    {Data3.map((val, key) => {
                        return (
                            <div id='ser' key={key}>
                                <div id='serdiv1'><img src={val.img2} className='imgs img2' /></div>
                                <h3 style={{ marginLeft: "25px", color: "rgb(94, 92, 92)" }}>{val.head2}</h3>
                                <p style={{ marginLeft: "25px", marginTop: "13px", textAlign: "left", fontSize: "17px", marginRight: "43px" }}>{val.name2}</p>
                                <Link to={val.btn2}><button className='btns btn4'>Read More</button></Link>
                            </div>
                        )
                    })}
                </div>
            </div>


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

            <div id='fixed'><a href='#Ser-div1'><FontAwesomeIcon icon={faArrowUp} style={{ color: "white" }} /></a> </div>
        </>
    )
}