import { faApple, faFacebookSquare, faInstagram, faSquareLinkedin, faSquarePinterest, faTwitter } from "@fortawesome/free-brands-svg-icons"
import { faArrowUp, faAt, faContactBook, faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Link } from "react-router"
import { Data5 } from "./web1data"

export let Fababout1 = () => {
    return (
        <>

            <div id="Abt-bg-img1">
                <div id="abt-div1">
                    <h1 id="abt-head1">Hire a professional chauffeur service that serves Pan India</h1>
                    <p id="abt-para1"> Fab Cars is a leading provider of professional chauffeur services in India.
                        With years of experience in the industry, we have become a trusted and reliable partner for individuals
                        and businesses seeking luxury ground transportation Pan India.</p>
                    <div><Link to={'/web1Book'}><button className='btns abt-btn1'>Book Now</button></Link></div>
                </div>
            </div>

            <div id="Abt-bg-img2">
                <div id="abt-div2">
                    {Data5.map((val, key) => {
                        if (key == 0 || key == 2 || key == 4) {
                            return (

                                <div id="abt-div2-subdiv" key={key}>
                                    <div id="abt-div2-sub1">
                                        <h2 style={{ fontWeight: "bolder" }}>{val.head}</h2>
                                        <p style={{ fontSize: "23px" }}>{val.para}</p>
                                    </div>

                                    <div id="abt-div2-sub2">
                                        <img src={val.img} id="abt-img"/>
                                    </div>
                                </div>
                            )
                        } else {
                            return (
                                <div id="abt-div2-sub" key={key}>
                                    <div id="abt-div2-sub2">
                                        <img src={val.img} id="abt-img"/>
                                    </div>

                                    <div id="abt-div2-sub1">
                                        <h2 style={{ fontWeight: "bolder" }}>{val.head}</h2>
                                        <p style={{ fontSize: "23px" }}>{val.para}</p>
                                    </div>
                                </div>
                            )
                        }
                    })}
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

            <div id='fixed'><a href='#Abt-bg-img1'><FontAwesomeIcon icon={faArrowUp} style={{ color: "white" }} /></a> </div>
        </>
    )
}