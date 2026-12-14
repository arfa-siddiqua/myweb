import { useEffect, useState } from 'react';
import './web1.css'
import Carousel from 'react-bootstrap/Carousel';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowUp, faAt, faBars, faChevronLeft, faChevronRight, faContactBook, faEye, faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons';
import { faApple, faFacebookSquare, faInstagram, faSquareLinkedin, faSquarePinterest, faTwitter } from '@fortawesome/free-brands-svg-icons';
import { Data1, Data2, Data3, Data4 } from './web1data';
import { Link } from 'react-router';

let linkStyle = {
    color: "black",
    textDecoration: "none"
}


let txtStyle = {
    textDecoration: "none",
    color: "white",
    fontWeight: "400"
}
export function Home() {
    return (
        <>
            <Functionfab1 />
            <Function2fab />
            <Function3fab />
            <Function4fab />
        </>
    )
}

export let Headfab1 = () => {

    const [effect, setEffect] = useState({
        transform: "translateX(1310px)",
        transition: "all 0.5s",
        color: "black",
        height: "640px",
        width: "100%",
        display: "none"
    });
    function Style() {
        setEffect({
            backgroundColor: "white",
            width: "100%",
            height: "640px",
            transform: "translateX(0px)",
            transition: "all 0.5s",
            color: "white",
            marginTop: "95px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            paddingTop: "50px",
        });
    }


    function StyleClose() {
        setEffect({
            backgroundColor: "red",
            transform: "translateX(1310px)",
            transition: "all 0.5s",
            height: "640px",
            width: "100%",
            display: "none"
        });
    }


    return (
        <>
            <div id="head" >

                <div id='head1'>
                    <Link to={'/'}><img src='./images/fabcars logo1.jpg' style={{ width: "205px", paddingLeft: "15px", paddingTop: "11px", cursor: "pointer" }} /></Link>
                </div>

                <div id='head2'>
                    <div className='divs home'><Link style={linkStyle} to={'/'}>Home</Link></div>
                    <div className='divs abt' style={{ width: "110px" }}><Link style={linkStyle} to={'web1About'}>About Us</Link></div>
                    <div className='divs blg' style={{ width: "75px" }}><Link style={linkStyle} to={'web1Blog'}>Blog</Link></div>
                    <div className='divs ser' style={{ width: "155px" }}><Link style={linkStyle} to={'web1Services'}> Our Services </Link> &nbsp;<img src='./images/caret-down-solid.svg' style={{ width: "12px" }} /></div>
                    <div className='hover service'>
                        <Link to={'web1Read1'} style={txtStyle}><div className='serviceList one1'>Airport Chauffeurs</div></Link>
                        <Link to={'web1Read2'} style={txtStyle}><div className='serviceList two2'>Corporate Chauffeurs</div></Link>
                        <Link to={'web1Read3'} style={txtStyle}><div className='serviceList three3'>Event Transfers</div></Link>
                        <Link to={'web1Read4'} style={txtStyle}><div className='serviceList three3'>Private Jet Transfers</div></Link>
                        <Link to={'web1Read5'} style={txtStyle}><div className='serviceList three3'>Sightseeing Tours</div></Link>
                        <Link to={'web1Read6'} style={txtStyle}><div className='serviceList three3'>Wedding Transfers</div></Link>
                    </div>
                    <div className='divs flt' style={{ width: "130px" }}><Link style={linkStyle} to={'web1Fleet'}>Our Fleet </Link> &nbsp;<img src='./images/caret-down-solid.svg' style={{ width: "12px" }} /></div>
                    <div className='hover fleet'>
                        <Link to={'web1fleet1'} style={txtStyle}><div className='serviceList one1'>Mercedes S Class</div></Link>
                        <Link to={'web1fleet2'} style={txtStyle}><div className='serviceList two2'>Luxury Foton 8 Seater</div></Link>
                        <Link to={'web1fleet3'} style={txtStyle}><div className='serviceList three3'>Toyota Camry</div></Link>
                        <Link to={'web1fleet4'} style={txtStyle}><div className='serviceList four4'> Toyota Commuter 10 Seater</div></Link>
                    </div>
                    <div className='divs cts' style={{ width: "100px" }}><Link style={linkStyle} to={'web1Cities'} >Cities</Link> &nbsp;<img src='./images/caret-down-solid.svg' style={{ width: "12px" }} /></div>
                    <div className='hover cities'>
                        <Link to={'web1Mumbai'} style={txtStyle}><div className='serviceList one1'>Mumbai</div></Link>
                        <Link to={'web1Delhi'} style={txtStyle}><div className='serviceList two2'>Delhi</div></Link>
                        <Link to={'web1Ajmer'} style={txtStyle}><div className='serviceList three3'>Ajmer</div></Link>
                        <Link to={'web1Bangalore'} style={txtStyle}><div className='serviceList four4'>Bangalore</div></Link>
                        <Link to={'web1Chennai'} style={txtStyle}><div className='serviceList five5'>Chennai</div></Link>
                        <Link to={'web1Hyderabad'} style={txtStyle}><div className='serviceList six6'>Hyderabad</div></Link>
                        <Link to={'web1Ahmedabad'} style={txtStyle}><div className='serviceList seven7'>Ahmedabad</div></Link>
                        <Link to={'web1Pune'} style={txtStyle}><div className='serviceList eight8'>Pune</div></Link>
                    </div>
                    <div><Link to={'web1Book'}><button className='btns btn1'>Book Now</button></Link></div>
                </div>


                {/* <----------------------------media screen--------------------------------> */}
                <div className="menu-icon">
                    <button onClick={Style} style={{ border: "none", backgroundColor: "white" }}><FontAwesomeIcon icon={faBars} style={{ fontSize: "23px", padding: "10px 5px 10px 5px", marginRight: "10px", borderRadius: "5px", marginTop: "23px", backgroundColor: "rgba(235, 131, 34, 1)", color: "white" }} /></button>
                </div>
            </div>

            <div className='media head2' style={effect}>
                <div className='div effect1' ><Link style={linkStyle} to={'/'} onClick={StyleClose}>Home</Link> </div>
                <div className='div effect2' style={{ width: "110px" }}><Link style={linkStyle} to={'web1About'} onClick={StyleClose}> About Us</Link></div>
                <div className='div effect3' style={{ width: "75px" }}><Link style={linkStyle} to={'web1Blog'} onClick={StyleClose}> Blog</Link></div>
                <div className='div effect4' style={{ width: "155px" }}><Link style={linkStyle} to={'web1Services'} onClick={StyleClose}> Our Services</Link> &nbsp;<img src='./images/caret-down-solid.svg' style={{ width: "12px" }} /></div>

                <div className='hover effect-4'>
                    <div className='serviceList one'><Link to={'web1Read1'} onClick={StyleClose} style={txtStyle}>Airport Chauffeurs</Link></div>
                    <div className='serviceList two'><Link to={'web1Read2'} onClick={StyleClose} style={txtStyle}>Corporate Chauffeurs</Link></div>
                    <div className='serviceList three'><Link to={'web1Read3'} onClick={StyleClose} style={txtStyle}>Event Transfers</Link></div>
                    <div className='serviceList four'><Link to={'web1Read4'} onClick={StyleClose} style={txtStyle}>Private Jet Transfers</Link></div>
                    <div className='serviceList fivee' style={{ marginLeft: "0%", width: "100%" }}><Link to={'web1Read5'} onClick={StyleClose} style={txtStyle}>Sightseeing Tours</Link></div>
                    <div className='serviceList six'><Link to={'web1Read6'} onClick={StyleClose} style={txtStyle}>Wedding Transfers</Link></div>
                </div>

                <div className='div effect5' style={{ width: "130px" }}><Link style={linkStyle} to={'web1fleet'} onClick={StyleClose}>Our Fleet</Link>&nbsp;<img src='./images/caret-down-solid.svg' style={{ width: "12px" }} /></div>

                <div className='hover effect-5'>
                    <div className='serviceList one'><Link to={'web1fleet1'} onClick={StyleClose} style={txtStyle}>Mercedes S Class</Link></div>
                    <div className='serviceList two'><Link to={'web1fleet2'} onClick={StyleClose} style={txtStyle}>Luxury Foton 8 Seater</Link></div>
                    <div className='serviceList three'><Link to={'web1fleet3'} onClick={StyleClose} style={txtStyle}>Toyota Camry</Link></div>
                    <div className='serviceList four'><Link to={'web1fleet4'} onClick={StyleClose} style={txtStyle}>Toyota Commuter 10 Seater</Link></div>
                </div>

                <div className='div effect6' style={{ width: "100px" }}><Link style={linkStyle} to={'web1Cities'} onClick={StyleClose} >Cities</Link> &nbsp;<img src='./images/caret-down-solid.svg' style={{ width: "12px" }} /></div>

                <div className='hover effect-6'>
                    <Link to={'web1Mumbai'} onClick={StyleClose} style={txtStyle}><div className='serviceList one1'>Mumbai</div></Link>
                    <Link to={'web1Delhi'} onClick={StyleClose} style={txtStyle}><div className='serviceList two2'>Delhi</div></Link>
                    <Link to={'web1Ajmer'} onClick={StyleClose} style={txtStyle}><div className='serviceList three3'>Ajmer</div></Link>
                    <Link to={'web1Bangalore'} onClick={StyleClose} style={txtStyle}><div className='serviceList four4'>Bangalore</div></Link>
                    <Link to={'web1Chennai'} onClick={StyleClose} style={txtStyle}><div className='serviceList five5'>Chennai</div></Link>
                    <Link to={'web1Hyderabad'} onClick={StyleClose} style={txtStyle}><div className='serviceList six6'>  Hyderabad</div></Link>
                    <Link to={'web1Ahmedabad'} onClick={StyleClose} style={txtStyle}><div className='serviceList seven7'>Ahmedabad</div></Link>
                    <Link to={'web1Pune'} onClick={StyleClose} style={txtStyle}><div className='serviceList eight8'>Pune</div></Link>
                </div>

                <div className='div effect7' style={{ width: "200px" }}><FontAwesomeIcon icon={faPhone} />+91 98765 43210</div>
                <div className='div effect8' style={{ width: "530px" }}><FontAwesomeIcon icon={faContactBook} /> 1019, One Lodha Palace, Senapati Bapat Marg, Lower Parel-400013</div>
                <div className='div effect9'><Link to={'web1Book'} onClick={StyleClose}><button className='btn ebtn1'>Book Now</button></Link></div>
                <div className='div effect10'><button onClick={StyleClose} style={{ color: "white", border: "none", backgroundColor: "rgba(235, 131, 34, 1)", borderRadius: "50%", height: "2px", marginTop: "5px" }}>X</button></div>
            </div>
        </>
    )
}

let Functionfab1 = () => {
    const [index, setIndex] = useState(0);


    const handleSelect = (selectedIndex) => {
        setIndex(selectedIndex);
    };

    let array = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]

    return (
        <>
            <div id='top1'>
                <div id='top1div'>
                    <h1 id='top1head'>Your Indian Chauffeur Service</h1>
                    <p id='top1para'>Embark on a luxurious journey anytime, anywhere with Fab Cars. We offer an unparalleled fusion of meticulous care, professional service, and competitive pricing that makes luxury accessible to all.</p>
                    <Link to={'web1Book'}><button className='btns btn2'>Book Now</button></Link>
                </div>

                <div id='maincaro'>
                    <Carousel activeIndex={index} onSelect={handleSelect} controls={false} indicators={false}>
                        {Data1.map((val, key) => {
                            return (
                                <Carousel.Item key={key}>
                                    <div className='caps cap1'>
                                        <img src={val.img} className='imgs img1' />
                                        <h4 style={{ marginTop: "10px" }}>{val.name}</h4>
                                    </div>
                                </Carousel.Item>
                            )
                        })}
                    </Carousel>

                    <div id='mintop1'>
                        <div id='dotsmain' style={{ width: "385px", height: "50px", display: "flex", alignItems: "flex-end", gap: "5px" }}>
                            <button onClick={() => {
                                if (index > 0) {
                                    setIndex(index - 1);
                                }
                            }
                            } disabled={index === 0} id='prevbtn' style={{ backgroundColor: index === 0 ? "grey" : "white" }}>
                                <FontAwesomeIcon icon={faChevronLeft} />
                            </button>

                            <div style={{ display: "flex", gap: "7px", paddingBottom: "10px", marginLeft: "28px", marginRight: "27px" }}>
                                {array.map((val, i) => (
                                    <div
                                        key={i}
                                        onClick={() => setIndex(i)}
                                        style={{
                                            height: "8px",
                                            width: "8px",
                                            borderRadius: "50%",
                                            background: index === i ? "white" : "gray",
                                            cursor: "pointer",
                                        }}
                                    ></div>
                                ))}
                            </div>

                            <button onClick={() => {
                                if (index >= 0) {
                                    setIndex(index + 1)
                                }
                            }} disabled={index === 16} id='nxtbtn' style={{ backgroundColor: index === 16 ? "grey" : "white" }}>
                                <FontAwesomeIcon icon={faChevronRight} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>


            <div id='top2'>

                <div id='mintop2'>
                    <div id='flexbox'>
                        <div><Link to={'web1Book'}><button className='btns btn3'>Contact Us</button></Link></div>
                        <div id='Appstorediv' style={{ border: "solid 1px white", width: "165px", height: "59px", color: "white", display: "flex", marginTop: "8px", borderRadius: "5px" }}>
                            <FontAwesomeIcon icon={faApple} style={{ fontSize: "40px", marginTop: "8px", marginLeft: "16px" }} />
                            <p style={{ fontSize: "12px", marginTop: "8px", marginLeft: "10px", color: "rgb(199, 199, 199)" }}>Download on the <span id='fnt-apple-store' style={{ fontSize: "20px", marginLeft: "4px", color: "white" }}>App Store</span></p>
                        </div>
                    </div>
                </div>
                <p style={{ color: "white", fontSize: "18px" }}>Download the Fabcars app to easily book safe, private rides while you're on the go.</p>
            </div>

            <div id='fixed'><a href='#top1'><FontAwesomeIcon icon={faArrowUp} style={{ color: "white" }} /></a> </div>
        </>
    )
}

let Function2fab = () => {
    return (
        <>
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

            <hr style={{ color: "grey", width: "100%" }} />

            <div id='choosediv' style={{ textAlign: "justify", marginTop: "95px", marginLeft: "235px", width: "900px" }}>
                <h2 id='choosehead' style={{ fontFamily: "arial", fontWeight: "bolder", marginBottom: "15px", textAlign: "center" }}>Why Choose Us</h2>
                <p id='choosepara' style={{ textAlign: "justify", fontSize: "20px" }}> Whether you need to get to work, explore the sights, or simply arrive in style, our premium vehicle fleet will meet all of your requirements. Our vehicles are the best in their class, and we ensure maximum comfort for both long and short trips.But wait, there’s more…</p>
            </div>
        </>
    )
}


let Function3fab = () => {
    let [index, setIndex] = useState(0);
    let images = [
        "./images/fabcar1.webp",
        "./images/fabcar2.webp",
        "./images/fabcar3.webp",
        "./images/fabcar4.webp",
        "./images/fabcar5.webp"
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
        }, 3000);
        return () => clearInterval(interval);
    }, [index]);


    const handlePrev = () => {
        clearInterval(interval);
        setIndex((prev) => (prev > 0 ? prev - 1 : prev));
    };

    const handleNext = () => {
        clearInterval(interval);
        setIndex((prev) => (prev < images.length - 1 ? prev + 1 : prev));
    };

    return (
        <>
            <div id='mainslide'>
                <div id='subslide' style={{ width: "1140px", height: "570px", marginLeft: "107px", marginTop: "46px", border: "solid 8px black", overflow: "hidden" }}>
                    <div style={{ height: "445px", backgroundColor: "black", overflow: "hidden" }}>

                        <div
                            id='caro2'
                            style={{
                                display: "flex",
                                transform: `translateX(-${index * 18.4}%)`,
                                transition: "all 0.8s ease-in-out",
                            }}
                        >
                            {images.map((img, i) => (
                                <div key={i} style={{ width: "20%", flexShrink: 0 }}>
                                    <img src={img} style={{ width: "100%", height: "100%", filter: index == i ? "brightness(100%)" : "brightness(50%)" }} id='mulimg' className='caro-img' />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div id='mintop2'>
                        <div id='submintop2' style={{ display: "flex" }}>
                            <button onClick={handlePrev} id='prevbtn1'>
                                <FontAwesomeIcon icon={faChevronLeft} />
                            </button>

                            <div id='minislidediv' style={{ width: '70%', display: "flex", gap: "1%", margin: "1% 2.5% 0% 9%" }}>
                                {images.map((img, i) => (
                                    <div style={{ color: "white", position: "relative" }} key={i}>


                                        {index === i ? <FontAwesomeIcon icon={faEye} id='eye' style={{ position: "absolute", top: "35px", left: "60px", zIndex: "1" }} /> : ""}
                                        <img src={img}
                                            key={i}
                                            onClick={() => setIndex(i)}
                                            style={{
                                                height: "85px",
                                                width: '90%',
                                                border: index === i ? "solid red" : "none",
                                                filter: index === i ? "brightness(50%)" : "brightness(100%)",
                                                cursor: "pointer",
                                            }}
                                            className='mini-slideimg'
                                        />
                                    </div>
                                ))}
                            </div>

                            <button onClick={handleNext}id='nxtbtn1'>
                                <FontAwesomeIcon icon={faChevronRight} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <hr style={{ marginTop: "50px ", width: "100%" }} />
        </>
    )
}


let Function4fab = () => {

    let [activeIndex, setActiveIndex] = useState(0);

    let [mobile, setMobile] = useState(window.innerWidth <= 990)

    useEffect(() => {
        const Resize = () => {
            setMobile(window.innerWidth <= 990);
        };
        window.addEventListener("resize", Resize);
    }, []);

    let array = [0, 1, 2, 3, 4]
    return (
        <>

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
                    <Link to={'web1Book'}><button className='btns btn5'>Book Now</button></Link>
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
