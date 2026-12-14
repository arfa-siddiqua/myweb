import { faArrowUp, faAt, faBlog, faContactBook, faLocationDot, faPhone} from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Link } from "react-router"
import { Data4, Data6, Data7 } from "./web1data"
import { useEffect, useState } from "react"
import { faApple, faFacebookSquare, faInstagram, faSquareLinkedin, faSquarePinterest, faTwitter } from "@fortawesome/free-brands-svg-icons"

export let FabBlog1 = () => {

    let [activeIndex, setActiveIndex] = useState(0);
    let [mobile, setMobile] = useState("")

    useEffect(() => {
        const Resize = () => {
            setMobile(window.innerWidth <= 990);
        };
        window.addEventListener("resize", Resize);
    }, []);

    let array = [0, 1, 2, 3, 4]

    return (
        <>
            <div id="Blg-bg-img1">
                <div id="blg-div1">
                    <h1 id="blg-head1">Blog Articles</h1>
                    <p id="blg-para1"> Time to unwind!<br />
                        Read our Blogs to know more about Fab Cars' chauffeur services in India.</p>
                    <div><Link to={'/web1Book'}><button className='btns blg-btn1'>Book Now</button></Link></div>
                </div>
            </div>

            <div id="Blg-holder" style={{ width: "100%", height: "auto", display: "flex", gap: "2.5%" }}>
                <div id="Blg-main">

                    {Data6.map((val, key) => {
                        return (
                            <div id="blg-main-sub" key={key}>
                                <div id="blg-img-div">
                                    <img src={val.img} style={{ width: "100%", height: "100%", borderRadius: "10px" }} />
                                </div>

                                <div id="blg-travel-div">
                                    <p><FontAwesomeIcon icon={faBlog} /> Travel</p>
                                    <h3>{val.head}</h3>
                                    <p>{val.para}</p>
                                    <Link to={val.btn}><button className='btns blg-btn2'>Read More</button></Link>
                                </div>
                            </div>
                        )
                    })}

                </div>


                <div id="blg-main-sub1">
                    <div id="blg-img-div2" style={{ width: "100%", height: "200px", display: "flex", alignItems: "center", backgroundColor: "white" }}>
                        <img src="./images/fabcars logo1.jpg" style={{ width: "100%" }} id="blg-img2" />
                    </div>

                    <div id="blg-scroll-div">
                        <h3>Latest Posts</h3>
                        {Data7.map((val, key) => {
                            return (
                                <div id="blg-latest-sub" style={{ borderBottom: "1.5px solid lightgrey", width: "95%", display: "flex", gap: "5%", marginTop: "5%" }} key={key}>
                                    <div id="blg-latest-sub1" style={{ width: "30%", height: "78px", marginTop: "8%" }}>
                                        <img src={val.img} style={{ width: "100%", height: "100%" }} />
                                    </div>

                                    <div id="blg-latest-sub2" style={{ width: "80%" }}>
                                        <p id="blg-latest-para" style={{ color: "grey", fontWeight: "bold", fontSize: "17px" }}>{val.head}<br />
                                            <span id="span">{val.date}</span></p>
                                    </div>

                                </div>
                            )
                        })}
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
            <div id='fixed'><a href='#Blg-bg-img1'><FontAwesomeIcon icon={faArrowUp} style={{ color: "white" }} /></a> </div>
        </>
    )
}