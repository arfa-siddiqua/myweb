import { faApple, faFacebookSquare, faInstagram, faSquareLinkedin, faSquarePinterest, faTwitter, faWhatsapp } from "@fortawesome/free-brands-svg-icons"
import { faArrowUp, faAt, faContactBook, faLocationDot, faPhone, faPhoneVolume } from "@fortawesome/free-solid-svg-icons"
import { faEnvelopeOpenText } from "@fortawesome/free-solid-svg-icons/faEnvelopeOpenText"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

export let FabBooknow = () => {

    function Alert(){
        alert("successful");
    }

    return (
        <>
            <div id="book-div1">

                <div id="div1-sub1">
                    <h1 id="bk-head1" style={{ fontWeight: "bolder" }}>Need help with a query? Don’t hesitate to contact us today!</h1>
                    <p id="bk-para1">If you have any requests for quotations or inquiries about our services, please feel free to send us an email. We will be delighted to respond within 24 hours. If you require an urgent chauffeur service, kindly reach out to us via phone call or text message at +91 98765 43210.</p>
                </div>

                <div id="div1-sub2">
                    <div id="div1-minsub1">
                        <FontAwesomeIcon icon={faPhoneVolume} style={{ fontSize: "55px" }} />
                        <h2 style={{ color: "black" }}>Phone No.</h2>
                        <p>+91 12345 67890</p>
                    </div>

                    <div id="div1-minsub1">
                        <FontAwesomeIcon icon={faEnvelopeOpenText} style={{ fontSize: "55px" }} />
                        <h2 style={{ color: "black" }}>Email Us</h2>
                        <p>booking@fabcars.in</p>
                    </div>

                    <div id="div1-minsub1">
                        <FontAwesomeIcon icon={faWhatsapp} style={{ fontSize: "55px" }} />
                        <h2 style={{ color: "black" }}>Book Now</h2>
                        <button className="btns bk-btn1">Book on faWhatsapp <FontAwesomeIcon icon={faWhatsapp} style={{ fontWeight: "bold", fontSize: "25px" }} /></button>
                    </div>
                </div>

            </div>


            <div id="book-div2">
                <div id="div2-sub1">
                    <div id="div2-minsub1">
                        <div className="books bk-img-div1"><img src="./images/form-left-img1.webp" style={{ width: "100%", height: "100%", borderRadius: "20px" }} /></div>
                        <div className="books bk-img-div2"><img src="./images/form-left-img2.jpg" style={{ width: "100%", height: "100%", borderRadius: "20px" }} /></div>
                        <div className="books bk-img-div3"><img src="./images/form-left-img3.jpg" style={{ width: "100%", height: "100%", borderRadius: "20px" }} /></div>
                    </div>
                </div>

                <div id="div2-sub2">

                    <div id="inp1">
                        <label htmlFor="name"><h5>Full Name :</h5></label>
                        <input className="form-control form-control-lg" id="name" type="text" placeholder="Your Name*" aria-label=".form-control-lg example" />
                    </div>

                    <div id="inp2">
                        <div id="inp2-sub1">
                            <label htmlFor="p-no"><h5>Your Phone Number :</h5> </label>
                            <input className="form-control" id="p-no" type="text" placeholder="Phone Number*" aria-label="default input example" style={{ height: "100%" }} />
                        </div>

                        <div id="inp2-sub2">
                            <label htmlFor="email"><h5>Your Email Address :</h5> </label>
                            <input className="form-control form-control-sm" id="email" type="text" placeholder="Your Email*" aria-label=".form-control-sm example" style={{ height: "100%" }} />
                        </div>
                    </div>

                    <div id="inp3">
                        <label htmlFor="sub"><h5>Subject :</h5></label>
                        <input className="form-control form-control-sm" id="sub" type="text" placeholder="Subject" aria-label=".form-control-sm example" style={{ marginTop: "2%", height: "50%" }} />
                    </div>

                    <div id="inp4">
                        <label htmlFor="detail"><h5>Explain your question in details:</h5></label>
                        <input className="form-control form-control-sm" id="detail" type="text" placeholder="I have problem with....." aria-label=".form-control-sm example" style={{ marginTop: "2%", height: "75%" }} />
                    </div>

                    <div id="inp5">
                    <button className="btns book1" onClick={Alert}>Submit</button>
                    </div>
                </div>

            </div>

            <div id='bgimg'>
            
                            <div id='footer1'>
                                <p id='footer1head' style={{ fontSize: "50px", fontWeight: "bold" }}>Book Online With Fab Cars Chauffeur Services.</p>
                                <p id='footer1para' style={{ fontSize: "22px" }}>Request a no-obligation quick quote or get in touch with us, we will be delighted to help you! Simply be seated in the rear seat and enjoy the ride while we get you to your destination.</p>
                                <button className='btns btn5'>Book Now</button>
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

                         <div id='fixed'><a href='#book-div1'><FontAwesomeIcon icon={faArrowUp} style={{ color: "white" }} /></a> </div>
        </>
    )
}