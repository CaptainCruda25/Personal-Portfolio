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
                            <Link to="#" target="_blank">View Repository</Link>
                        </article>

                        <article>
                            <div className="project-carousel" aria-label="ESP32 Motion System Screenshots">
                                <Carousel playduration={3000}>
                                    <div className="carousel-slide">
                                        <img src={proj3_login} alt="ESP32 and PIR Motion Sensor Setup" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={proj3_register} alt="PHP Ratchet WebSocket Stream" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={proj3_forgotpass} alt="Live Browser Alert Logs" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src={proj3_dashboard} alt="Live Browser Alert Logs" />
                                    </div>
                                </Carousel>
                            </div>

                            <h2>ESP32 Motion &amp; WebSocket Alert System</h2>
                            <p>
                                Hardware-to-web pipeline connecting ESP32 and PIR motion sensors to a PHP Ratchet WebSocket server 
                                for instant browser notifications and database logging.
                            </p>
                            <ul>
                                <li>Java</li>
                                <li>Java FX</li>
                                <li>MySQL</li>
                            </ul>
                            <Link path="#">View Repository</Link>
                        </article>
                    
                        <article>
                            <div className="project-carousel" aria-label="ESP32 Motion System Screenshots">
                                <Carousel playduration={3000}>
                                    <div className="carousel-slide">
                                        <img src="https://via.placeholder.com/600x360/15100D/FF6A00?text=ESP32+%2B+PIR+Circuit" alt="ESP32 and PIR Motion Sensor Setup" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src="https://via.placeholder.com/600x360/15100D/FFC651?text=Ratchet+WebSocket+Stream" alt="PHP Ratchet WebSocket Stream" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src="https://via.placeholder.com/600x360/15100D/FFE6CC?text=Live+Browser+Alert+Logs" alt="Live Browser Alert Logs" />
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
                            </ul>
                            <Link to="#" target="_blank">View Repository</Link>
                        </article>

                        
                        <article>
                            <div className="project-carousel" data-autoplay="4500" aria-label="Student Exam Score Predictor Screenshots">
                                <Carousel playduration={3000}>
                                    <div className="carousel-slide">
                                        <img src="https://via.placeholder.com/600x360/15100D/FF6A00?text=pandas+Data+Cleaning" alt="pandas Data Cleaning Notebook" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src="https://via.placeholder.com/600x360/15100D/FFC651?text=Random+Forest+Regression" alt="Random Forest Regression Evaluation" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src="https://via.placeholder.com/600x360/15100D/FFE6CC?text=Feature+Importance+Plot" alt="Feature Importance Chart" />
                                    </div>
                                </Carousel>
                            </div>

                            <h2>Student Exam Score Predictor</h2>
                            <p>
                                End-to-end data cleaning and Random Forest regression pipeline in Python analyzing study hours, sleep, and 
                                attendance to predict academic outcomes.
                            </p>
                            <ul>
                                <li>Python</li>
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