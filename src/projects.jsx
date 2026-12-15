import React, {useState, useEffect} from 'react'
import { Link } from 'react-router-dom'
import Content from './content'
// Import all the images
// Project 1
import proj1_homePage from './assets/proj1/frontpage.png'
import proj1_dashboard from './assets/proj1/dashboard.png'
import proj1_profile from'./assets/proj1/attendanceprofile.png'
import proj1_studrecord from './assets/proj1/studrecord.png'
import proj1_facultyrecord from './assets/proj1/facultyrec.png'
import proj1_attendance from './assets/proj1/Attendance.png'
import proj1_reportPage from './assets/proj1/reports.png'
import proj1_events from './assets/proj1/events.png'
import proj1_eventReport from './assets/proj1/Event-Report.png'
import proj1_email from './assets/proj1/emailCert.png'
import proj1_certs from './assets/proj1/certs.png'
// Project 2
import proj2_login from './assets/proj2/login.png'
import proj2_home from './assets/proj2/home.png'
import proj2_dashboard from './assets/proj2/dashboard.png'
import proj2_employee from './assets/proj2/emprecords.png'
import proj2_intern from './assets/proj2/internrecords.png'
import proj2_calendar from './assets/proj2/calendar.png'
import proj2_settings from './assets/proj2/settings.png'
import proj2_attendance from './assets/proj2/attendanceprofile.png'
// Project 3
import proj3_login from './assets/proj3/musikapihan_login.png'
import proj3_register from './assets/proj3/musikapihan_register.png'
import proj3_forgotpass from './assets/proj3/musikapihan_forgotpass.png'
import proj3_dashboard from './assets/proj3/musikapihan_dashboard.png'
// Project 4
import CANMARK_1 from './assets/proj4/Landing-Page.png'
import CANMARK_2 from './assets/proj4/Login.png'
import CANMARK_3 from './assets/proj4/MarketPlace.png'
import CANMARK_4 from './assets/proj4/Product.png'
import CANMARK_5 from './assets/proj4/Categories.png'
import CANMARK_6 from './assets/proj4/Rankings.png'
import CANMARK_7 from './assets/proj4/Register.png'
import CANMARK_8 from './assets/proj4/Mode-of-Payment.png'
import CANMARK_9 from './assets/proj4/Success.png'
// Project 5
import POS_1 from './assets/proj5/Landing-Page.png'
import POS_2 from './assets/proj5/Dashboard.png'
import POS_3 from './assets/proj5/PayOrder-page.png'
import POS_4 from './assets/proj5/PrintReceipt-Page.png'
import POS_5 from './assets/proj5/Products-Page.png'
import POS_6 from './assets/proj5/Profile-Page.png'
import POS_7 from './assets/proj5/Receipt-Page.png'
// Project 6
import proj6_1 from './assets/proj6/proj6_1.jpg'
import proj6_2 from './assets/proj6/proj6_2.jpg'
import proj6_3 from './assets/proj6/proj6_3.jpg'
import proj6_4 from './assets/proj6/proj6_4.jpg'
import proj6_5 from './assets/proj6/proj6_5.jpg'
// Project 7
import proj7_1 from './assets/proj7/cv_generator.png'
import proj7_2 from './assets/proj7/cv_save_download.png'
// Project 8
import proj8_1 from './assets/proj8/scoreprediction.png'
// Project 9
import proj9_1 from './assets/proj9/proj9.png'

// Carousel
function Carousel({children, slideduration=4000}){
    const [index, setIndex] = useState(0);
    const [pause, setPause] = useState(false);
    
    const slides = React.Children.toArray(children);

    const totalSlides = slides.length;

    const showSlides = (target) => {
        if(totalSlides === 0) return;
        setIndex((target + totalSlides) % totalSlides);
    }


    useEffect(() => {
        if(pause || totalSlides <= 1) return;
        const timer = setInterval(() => {showSlides(index + 1)}, slideduration);
        return () => clearInterval(timer);        
    }, [index, pause, totalSlides, slideduration]);

    // Button 
    const prevBtn = () => showSlides(index - 1);
    const nextBtn = () => showSlides(index + 1);


    return (
        <>
            <div className="carousel-track" onMouseEnter={() => setPause(true)} onMouseLeave={() => setPause(false)} style={{
                transform: `translateX(-${index * 100}%)`
            }}>
                {slides.map((slide, i) => (
                    slide
                ))}
            </div>
            <button type="button" className="carousel-btn carousel-prev" onClick={prevBtn} aria-label="Previous slide">&#10094;</button>
            <button type="button" className="carousel-btn carousel-next" onClick={nextBtn} aria-label="Next slide">&#10095;</button>
            <div className="carousel-dots" aria-label="Slide pagination">
                {slides.map((_, i) => (
                    <button 
                        key={i} 
                        className={`carousel-dot ${i === index ? 'active' : ''}`} 
                        onClick={() => showSlides(i)}
                        arial-label={`Go to slide ${i + 1}`} 
                    />
                ))}
            </div>
        </>
    )
    
}

export default function Projects(){
    return (
        <>
            <Content>
                <main>
                    <section aria-labelledby="projects-heading" aria-label="Biometric Event Management Screenshots">
                        <h1 id="projects-heading">Projects Compilation</h1>
                        <p>
                            A selection of web platforms, real-time networking tools, and hardware-software integrations I have engineered.
                        </p>

                        <article>
                            <div className="project-carousel" >                                    
                                <Carousel playduration={3000} >
                                    <div className="carousel-slide">
                                        <img src={proj1_homePage} alt="Role-Based Admin Dashboard Screenshot" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={proj1_dashboard} alt="Role-Based Admin Dashboard Screenshot" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={proj1_profile} alt="Role-Based Admin Dashboard Screenshot" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={proj1_studrecord} alt="Role-Based Admin Dashboard Screenshot" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={proj1_facultyrecord} alt="Role-Based Admin Dashboard Screenshot" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={proj1_attendance} alt="Role-Based Admin Dashboard Screenshot" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={proj1_reportPage} alt="Role-Based Admin Dashboard Screenshot" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={proj1_events} alt="Role-Based Admin Dashboard Screenshot" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={proj1_eventReport} alt="Role-Based Admin Dashboard Screenshot" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={proj1_email} alt="Role-Based Admin Dashboard Screenshot" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={proj1_certs} alt="Role-Based Admin Dashboard Screenshot" />
                                    </div>
                                </Carousel>
                            </div>
                        

                            <h2>Biometric Event Management &amp; Attendance System</h2>
                            <p>
                                Multi-role campus platform supporting Super Administrators, 
                                Organizers, Faculty, Students, and Guest Speakers, integrated 
                                with biometric fingerprint authentication for tamper-proof check-ins, 
                                secure session handling, and real-time attendance logging.
                            </p>
                            <ul>
                                <li>PHP</li>
                                <li>MySQL</li>
                                <li className="badge-featured">Biometric Fingerprint</li>
                                <li>jQuery AJAX</li>
                            </ul>
                            <Link to="https://e-vent.cvsunaic.com/" target="_blank">View Live Site</Link>
                        </article>

                        {/* Project 2 */}
                        <article>
                            <div className="project-carousel" data-autoplay="3500" aria-label="Intern Attendance System">
                                <div className="carousel-track">
                                    <Carousel playduration={3000}>
                                        <div className="carousel-slide">
                                            <img src={proj2_login} alt="Role-Based Admin Dashboard Screenshot" />
                                        </div>
                                        <div className="carousel-slide">
                                            <img src={proj2_home} alt="Role-Based Admin Dashboard Screenshot" />
                                        </div>
                                        <div className="carousel-slide">
                                            <img src={proj2_dashboard} alt="Role-Based Admin Dashboard Screenshot" />
                                        </div>
                                        <div className="carousel-slide">
                                            <img src={proj2_employee} alt="Role-Based Admin Dashboard Screenshot" />
                                        </div>
                                        <div className="carousel-slide">
                                            <img src={proj2_intern} alt="Role-Based Admin Dashboard Screenshot" />
                                        </div>
                                        <div className="carousel-slide">
                                            <img src={proj2_calendar} alt="Role-Based Admin Dashboard Screenshot" />
                                        </div>
                                        <div className="carousel-slide">
                                            <img src={proj2_settings} alt="Role-Based Admin Dashboard Screenshot" />
                                        </div>
                                        <div className="carousel-slide">
                                            <img src={proj2_attendance} alt="Live Attendance Logs Screenshot" />
                                        </div>
                                    </Carousel>
                                </div>
                            </div>

                            <h2>Real-Time Intern DTR &amp; Attendance System</h2>
                            <p>
                                A real-time Daily Time Record (DTR) web system powered by PHP and 
                                Ratchet WebSockets that broadcasts live intern time-in and time-out logs to monitoring 
                                dashboards instantly without manual page reloads.
                            </p>
                            <ul>
                                <li>PHP</li>
                                <li className="badge-featured">Ratchet WebSockets</li>
                                <li>JavaScript</li>
                                <li>MySQL</li>
                                {/* <li className="badge-featured">Biometric Fingerprint</li> Uncomment this if the biometrics or RFID are integrated */}
                                <li>jQuery AJAX</li>
                            </ul>
                            <Link to="#" target="_blank">View Repository</Link>
                        </article>
                        
                        {/* Project 3 */}
                        <article>
                            <div className="project-carousel" aria-label="Java Desktop Management System Screenshots">
                                <Carousel playduration={3000}>
                                    <div className="carousel-slide">
                                        <img src={proj3_login} alt="Java Desktop Management System Login" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={proj3_register} alt="Java Desktop Management System Register" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={proj3_forgotpass} alt="Java Desktop Management System Forgot Password" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={proj3_dashboard} alt="Java Desktop Management System Dashboard" />
                                    </div>
                                </Carousel>
                            </div>

                            <h2>Java Desktop Management System</h2>
                            <p>
                                A Java desktop application built with JavaFX that includes user login, registration, 
                                password recovery, and a dashboard with a data table for managing records
                            </p>
                            <ul>
                                <li>Java</li>
                                <li>Java FX</li>
                                <li>MySQL</li>
                                <li className="badge-featured">Authentication</li>
                            </ul>
                            <Link path="#" target="_blank">View Repository</Link>
                        </article>

                        {/* Project 4 */}
                        <article>
                            <div className="project-carousel" aria-label="CANMARK E-Commerce Screenshots">
                                <Carousel playduration={3000}>
                                    <div className="carousel-slide">
                                        <img src={CANMARK_1} alt="CANMARK E-Commerce Page" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={CANMARK_2} alt="CANMARK E-Commerce Page" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={CANMARK_3} alt="CANMARK E-Commerce Page" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={CANMARK_4} alt="CANMARK E-Commerce Page" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={CANMARK_5} alt="CANMARK E-Commerce Page" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={CANMARK_6} alt="CANMARK E-Commerce Page" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={CANMARK_7} alt="CANMARK E-Commerce Page" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={CANMARK_8} alt="CANMARK E-Commerce Page" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={CANMARK_9} alt="CANMARK E-Commerce Page" />
                                    </div>
                                </Carousel>
                            </div>

                            <h2>CANMARK E-Commerce</h2>
                            <p>
                                A Figma e-commerce prototype designed for Cavite State University students 
                                to buy and sell items, reworking and customizing an existing UI concept by 
                                Mad Brains to focus on local campus marketplace usability.
                            </p>
                            <ul>
                                <li className="badge-featured">Figma</li>
                            </ul>
                            <Link to="https://sl1nk.com/cR0b17a" target="_blank">View Prototype</Link>
                        </article>

                        {/* Project 5 */}
                        <article>
                            <div className="project-carousel" aria-label="Elaine, Lee, and Jecie’s Carinderia POS Screenshots">
                                <Carousel playduration={3000}>
                                    <div className="carousel-slide">
                                        <img src={POS_1} alt="Elaine, Lee, and Jecie’s Carinderia POS Landing Page" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={POS_2} alt="Elaine, Lee, and Jecie’s Carinderia POS" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={POS_3} alt="Elaine, Lee, and Jecie’s Carinderia POS" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={POS_4} alt="Elaine, Lee, and Jecie’s Carinderia POS" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={POS_5} alt="Elaine, Lee, and Jecie’s Carinderia POS" />
                                    </div>
                                </Carousel>
                            </div>

                            <h2>Elaine, Lee, and Jecie’s Carinderia POS</h2>
                            <p>
                                A point-of-sale (POS) web application for a local carinderia that organizes food items, 
                                displays real-time dish availability, and lets administrators add and manage daily menus.
                            </p>
                            <ul>
                                <li className="badge-featured">PHP</li>
                                <li>jQuery Ajax</li>
                                <li>JavaScript</li>
                                <li>BootStrap</li>
                                <li>MySQL</li>
                            </ul>
                            <Link to="#" target="_blank">View Repository</Link>
                        </article>

                        {/* Project 6 */}
                        <article>
                            <div className="project-carousel" aria-label="ESP32 Motion System Screenshots">
                                <Carousel playduration={3000}>
                                    <div className="carousel-slide">
                                        <img src={proj6_1} alt="ESP32 and PIR Motion Sensor Setup" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={proj6_2} alt="PHP Ratchet WebSocket Stream" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={proj6_3} alt="Live Browser Alert Logs" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={proj6_4} alt="PHP Ratchet WebSocket Stream" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={proj6_5} alt="Live Browser Alert Logs" />
                                    </div>
                                </Carousel>
                            </div>

                            <h2>ESP32 Motion &amp; WebSocket Alert System</h2>
                            <p>
                                Hardware-to-web pipeline connecting ESP32 and PIR motion sensors to a PHP Ratchet WebSocket server 
                                for instant browser notifications and database logging.
                            </p>
                            <ul>
                                <li>ESP32</li>
                                <li>PHP Ratchet</li>
                                <li>WebSockets</li>
                                <li className="badge-featured">Embedded Systems</li>
                            </ul>
                            <Link to="#" target="_blank">View Repository</Link>
                        </article>
                        
                        {/* Project 7 */}
                        <article>
                            <div className="project-carousel" aria-label="ATS-Friendly CV Generator Screenshots">
                                <Carousel playduration={3000}>
                                    <div className="carousel-slide">
                                        <img src={proj7_1} alt="ATS-Friendly CV Generator User Interface" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={proj7_2} alt="ATS-Friendly CV Generator Save and Download" />
                                    </div>
                                </Carousel>
                            </div>

                            <h2>ATS-Friendly CV Generator</h2>
                            <p>
                                A lightweight web application that captures education, work experience, and technical projects 
                                through structured forms and dynamically generates a clean, ATS-friendly, print-ready CV.
                            </p>
                            <ul>
                                <li>HTML5</li>
                                <li>CSS3</li>
                                <li>JavaScript</li>
                                <li className="badge-featured">ATS-Friendly</li>
                            </ul>
                            <Link to="https://captaincruda25.github.io/CV-Generator/" target="_blank">View Live Site</Link>
                        </article>

                        {/* Project 8 */}
                        <article>
                            <div className="project-carousel" data-autoplay="4500" aria-label="Student Exam Score Predictor Screenshots">
                                <Carousel playduration={3000}>
                                    <div className="carousel-slide">
                                        <img src={proj8_1} alt="Feature Importance Chart" />
                                    </div>
                                </Carousel>
                            </div>

                            <h2>Student Exam Score Predictor</h2>
                            <p>
                                End-to-end data cleaning and Random Forest regression pipeline in Python analyzing study hours, sleep, and 
                                attendance to predict academic outcomes.
                            </p>
                            <ul>
                                <li className="badge-featured">Python</li>
                                <li>pandas</li>
                                <li>scikit-learn</li>
                            </ul>
                            <Link to="#" target="_blank">View Repository</Link>
                        </article>

                    </section>
                </main>
            </Content>
        </>
    )
}