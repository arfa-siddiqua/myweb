import { Link } from "react-router"
import {Data12 } from "./web1data"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowUp } from "@fortawesome/free-solid-svg-icons"

export let Read7 = () => {
    return (
        <>
            <div id="Read6-div1">
                <div id="read1-subdiv1">
                    <h1 id="read1-head1" style={{ fontSize: "55px", fontWeight: "500" }}>Wedding Chauffeurs in India</h1>
                    <p id="read1-para1">Make your special day even more memorable by availing of our Wedding Chauffeur Service in India. A wedding is an incredibly significant and cherished occasion in one's life, deserving an extraordinary wedding chauffeur service that will hold a special place in your heart.</p>
                    <div><Link to={'/web1Book'}><button className='btns read1-btn1'>Book Now</button></Link></div>
                </div>
            </div>


            <div id="Read1-div2">
                <div id="read1-div2-sub1">

                    <h2 id="read1-head1">Wedding Chauffeurs India in Luxury Wedding Cars</h2>
                    <p>Planning and preparations for weddings are done well in advance, and booking a wedding car hire holds immense significance, leaving a lasting impact. Marriage is a lifelong commitment, and it is essential to fulfil your dreams and plan everything impeccably for that special day.</p>
                    <p>Punctuality is paramount on your wedding day, and at Fab Cars, we go above and beyond to ensure a seamless experience, allowing you to relax and feel assured in our capable hands.</p>
                    <p>Our wedding chauffeurs are impeccably dressed in uniforms that complement the occasion, and our fleet of vehicles is meticulously presented. Prior to your wedding day in India, our dedicated reservation team meticulously checks and quality-controls your booking, and if necessary, a trial run can be conducted to ensure adequate time allocation for each part of the journey. In essence, we exert every effort to ensure you reach your destination on time for your special occasion.</p>
                    <p>We also customize our services to align with your preferences, ensuring every aspect of your big day reflects your unique taste. From the color of the decorative car ribbon to the music playing in the background, we tailor the experience to your exact desires.</p>

                    <h2 id="read1-head1">Wedding Car Selection</h2>
                    <p>Fab Cars is dedicated to making your special moments truly memorable and luxurious. With an extensive selection of luxury vehicles, choosing a wedding car hire in India can be overwhelming.</p>
                    <p>However, fret no more, as you can now book your chauffeur-driven wedding car in advance and indulge in our elite services. Don't wait any longer!</p>
                    <p>Visit our booking page to reserve your chauffeur service in India. We provide impeccable luxury wedding car rentals in India. With Fab Cars, you can:</p>

                    <p>● Opt for a comprehensive bridal package</p>
                    <p>● Meet with us to discuss all the details and terms</p>
                    <p>● Select your desired wedding car and choose decorations</p>
                    <p>● Share the size of your wedding party for personalized suggestions</p>
                    <p>● Specify preferences for flowers, ribbons, and balloons</p>
                    <p>● Customize refreshments and beverages</p>
                    <p>● Arrange additional cars for your wedding guests</p>

                    <p>Take advantage of these offerings to ensure a flawless and unforgettable wedding day.</p>
                    <p>At Fab Cars, we understand the significance of every detail on your wedding day. That's why our wedding car rental service is unparalleled, offering luxury cars for all types of weddings. Our ultimate aim is to create a truly memorable experience by providing exceptional luxury wedding car services. Our drivers are attired appropriately for the occasion, and we conveniently deliver luxury cars to your venue. If you're considering a proposal, a chauffeur-driven car can add an extra touch of romance. Enhance your style and allow us to make a difference by offering superior services at affordable prices with our luxury wedding car hire in India via Fab Cars.</p>
                    <p>Our professional and experienced chauffeurs, along with our luxury transportation, guarantee a memorable experience for a lifetime. Simply click the "Book Now" button to hire luxury cars with competitive rates and premium services.</p>
                    <p>A wedding is a once-in-a-lifetime opportunity, so why not make it truly memorable by renting a luxury car? Your comfort is our top priority. Book with us today and embark on a remarkable journey.</p>

                    <h2 id="read1-head1" style={{ paddingBottom: "5%" }}>Why Choose US?</h2>
                    <h2>What Makes Our Wedding Chauffeur Service Different</h2>
                    <p style={{paddingBottom:"5%"}}>Whether you require transportation for the bride, groom, or guests; or simply wish to make a grand entrance, our fleet of premium vehicles is tailored to meet all your needs. Our cars stand at the pinnacle of their class, and so does our hospitality ensuring unparalleled comfort for both short and long journeys, including wedding transfers in India.</p>

                </div>

                <div id="read1-div2-sub2">
                    <div id="read6-div2-minisub1">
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

            <div id='fixed'><a href='#Read6-div1'><FontAwesomeIcon icon={faArrowUp} style={{ color: "white" }} /></a> </div>
        </>
    )
}