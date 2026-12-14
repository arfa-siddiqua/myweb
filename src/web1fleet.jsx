import { faArrowUp, faAt, faBriefcase, faContactBook, faLocationDot, faPeopleGroup, faPhone, faSuitcase, faSuitcaseRolling } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Data10, Data8, Data9 } from "./web1data"
import { faApple, faFacebookSquare, faInstagram, faSquareLinkedin, faSquarePinterest, faTwitter } from "@fortawesome/free-brands-svg-icons"
import { Link } from "react-router"

export let FabFleet1 = () => {
    return (
        <>
            <div id="fleet-div1">

                <div id="ser-one">
                    <p id="ser-para1">Offering Premium Vehicles Driven By Professional Chauffeurs</p>
                    <p id="ser-para2">Fab Cars' luxury fleet stands out from the rest as you experience some of India's most luxurious and prestigious luxury cars such as the Mercedes S-Class, E Class and V Class. Our wide range of vehicles can fascinate everyone.</p>
                    <Link to={'/web1Book'}><button className="btns serbtn1">Book Now</button></Link>
                </div>

                <div id="ser-two">
                    <img src="./images/fleet-man1.webp" style={{ width: "100%", borderRadius: "1%" }} />
                </div>
            </div>


            <div id="fleet-div2">

                <div id="flt-two">
                    <h2 id="flthead2">Our Fleet Of Luxury Cars</h2>
                    <p id="flt-para3">Experience an unsurpassed chauffeur-driven experience in one of our luxury chauffeur-driven cars. We’re trusted by VIPs and top businesses to move their CEOs, executives and VIPs seamlessly and in absolute comfort.</p>
                </div>

                <div id="flt-three">
                    {Data8.map((val, key) => {
                        return (
                            <div id="flt-three-div1" key={key}>
                                <div id="flt-three-sub1">
                                    <img src={val.img} style={{ width: "100%", height: "100%" }} />
                                </div>

                                <div id="flt-three-sub2">
                                    <p>{val.para}</p>
                                </div>

                                <div id="flt-three-sub3">
                                    <div><FontAwesomeIcon icon={faPeopleGroup} style={{ fontSize: "20px" }} />{val.num1}</div>
                                    <div><FontAwesomeIcon icon={faSuitcaseRolling} style={{ fontSize: "20px" }} />{val.num2}</div>
                                    <div><FontAwesomeIcon icon={faBriefcase} style={{ fontSize: "20px" }} />{val.num3}</div>
                                </div>

                                <div id="flt-three-sub4">
                                   <Link to={'/web1Book'}><button className="btns fltbtn1">Book Now</button></Link> 
                                </div>
                            </div>
                        )
                    })}
                </div>

                <div id="flt-three">
                    {Data9.map((val, key) => {
                        return (
                            <div id="flt-three-div1" key={key}>
                                <div id="flt-three-sub1">
                                    <img src={val.img} style={{ width: "100%", height: "100%" }} />
                                </div>

                                <div id="flt-three-sub2">
                                    <p>{val.para}</p>
                                </div>

                                <div id="flt-three-sub3">
                                    <div><FontAwesomeIcon icon={faPeopleGroup} style={{ fontSize: "20px" }} />{val.num1}</div>
                                    <div><FontAwesomeIcon icon={faSuitcaseRolling} style={{ fontSize: "20px" }} />{val.num2}</div>
                                    <div><FontAwesomeIcon icon={faBriefcase} style={{ fontSize: "20px" }} />{val.num3}</div>
                                </div>

                                <div id="flt-three-sub4">
                                   <Link to={'/web1Book'}><button className="btns fltbtn1">Book Now</button></Link> 
                                </div>
                            </div>
                        )
                    })}
                </div>
                
                <div id="flt-three" style={{paddingBottom:"4%"}}>
                    {Data10.map((val, key) => {
                        return (
                            <div id="flt-three-div1" key={key}>
                                <div id="flt-three-sub1">
                                    <img src={val.img} style={{ width: "100%", height: "100%" }} />
                                </div>

                                <div id="flt-three-sub2">
                                    <p>{val.para}</p>
                                </div>

                                <div id="flt-three-sub3">
                                    <div><FontAwesomeIcon icon={faPeopleGroup} style={{ fontSize: "20px" }} />{val.num1}</div>
                                    <div><FontAwesomeIcon icon={faSuitcaseRolling} style={{ fontSize: "20px" }} />{val.num2}</div>
                                    <div><FontAwesomeIcon icon={faBriefcase} style={{ fontSize: "20px" }} />{val.num3}</div>
                                </div>

                                <div id="flt-three-sub4">
                                   <Link to={'/web1Book'}><button className="btns fltbtn1">Book Now</button></Link> 
                                </div>
                            </div>
                        )
                    })}
                </div>

            </div>


            <div id="ser-div2">
            
                            <div id="ser-three" style={{paddingTop:"3%"}}>
                                <h2 id="ser-head2">Travel In Complete Comfort And Safety</h2>
                                <p id="para3">We pride ourselves on having a modern and reliable fleet at the disposal of our clients. Our experienced team goes the extra mile to offer exceptional chauffeur service that exceeds your expectations.</p>
                            </div>
            
                            <div id="ser-four" style={{marginTop:"4%"}}>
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

                         <div id='fixed'><a href='#fleet-div1'><FontAwesomeIcon icon={faArrowUp} style={{ color: "white" }} /></a> </div>
        </>
    )
}