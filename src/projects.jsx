import React, {useState, useEffect} from 'react'
import { Link } from 'react-router-dom'
import Content from './content'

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
                    <section aria-labelledby="projects-heading">
                        <h1 id="projects-heading">Projects Compilation</h1>
                        <p>
                            A selection of web platforms, real-time networking tools, and hardware-software integrations I have engineered.
                        </p>

                        <article>
                            <div className="project-carousel" >                                    
                                <Carousel playduration={3000} >
                                    <div className="carousel-slide">
                                        <img src="/about.JPG" alt="Role-Based Admin Dashboard Screenshot" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src="/about.JPG" alt="Role-Based Admin Dashboard Screenshot" />
                                    </div>
                                    <div className="carousel-slide">
                                        <img src="/about.JPG" alt="Role-Based Admin Dashboard Screenshot" />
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
                            <a href="#">View Repository</a>
                        </article>

                        {/* Project 1 */}
                        <article>
                            <div className="project-carousel" data-autoplay="3500" aria-label="Biometric Event Management Screenshots">
                                <div className="carousel-track">
                                    <Carousel playduration={3000}>
                                        <div className="carousel-slide">
                                            <img src="/about.JPG" alt="Role-Based Admin Dashboard Screenshot" />
                                        </div>
                                        <div className="carousel-slide">
                                            <div className="biometric-banner">
                                                <div className="biometric-reticle">
                                                    <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                                                        <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" />
                                                        <path d="M14 13.12c0 2.38 0 6.38-1 8.88" />
                                                        <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02" />
                                                        <path d="M2 12a10 10 0 0 1 18-6" />
                                                        <path d="M2 16h.01" />
                                                        <path d="M21.8 16c.2-2 .131-5.354 0-6" />
                                                        <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" />
                                                        <path d="M8.65 22c.21-.66.45-1.32.57-2" />
                                                        <path d="M9 6.8a6 6 0 0 1 9 5.2v2" />
                                                    </svg>
                                                    <div className="biometric-scan-line"></div>
                                                </div>
                                                <span className="biometric-status">Fingerprint Scanner Ready</span>
                                            </div>
                                        </div>
                                        
                                        <div className="carousel-slide">
                                            <img src="https://via.placeholder.com/600x360/15100D/FFC651?text=Live+Attendance+Logs" alt="Live Attendance Logs Screenshot" />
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
                            <a href="#">View Repository</a>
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
                            <a href="#">View Repository</a>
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
                                <button type="button" className="carousel-btn carousel-prev" aria-label="Previous slide">&#10094;</button>
                                <button type="button" className="carousel-btn carousel-next" aria-label="Next slide">&#10095;</button>
                                <div className="carousel-dots" aria-label="Slide pagination"></div>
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
                            <a href="#">View Repository</a>
                        </article>
                    </section>
                </main>
            </Content>
        </>
    )
}