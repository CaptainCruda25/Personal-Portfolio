import React from 'react'
import { Link } from 'react-router-dom'
import { paths, elems } from './header'
import Content from './content'
import introPic from `${import.meta.env.BASE_URL}intro.JPG`

class Home extends React.Component {
    render(){
        return (
            <>
                <Content>
                    <main>
                        <section aria-labelledby="hero-heading">
                            <div>
                                <p>BS Computer Science Graduate &bull; Software Engineer</p>
                                <h1 id="hero-heading">Hi, I'm Emman!</h1>
                                <p>
                                    I build reliable full-stack web applications, real-time WebSocket architectures, 
                                    and microcontroller-based IoT systems.
                                </p>
                                <div>
                                    <Link to={paths[1]}>Explore Projects</Link>
                                    <Link to={paths[3]}>Contact Me</Link>
                                </div>
                            </div>
                            <figure>
                                <img src={introPic} alt="Portrait of Carl Emmanuel Cruda" loading="lazy" />
                            </figure>
                        </section>

                        <section aria-labelledby="highlights-heading">
                            <p className="section-kicker">Core Engineering Domains</p>
                            <h2 id="highlights-heading">What I Build</h2>
                            <p className="section-subtitle">
                                End-to-end software &amp; embedded systems engineered for reliability, real-time responsiveness, and practical impact.
                            </p>

                            <article>
                                <div className="focus-icon" aria-hidden="true">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
                                </div>
                                <h3>Web &amp; Biometric Systems</h3>
                                <p>Full-stack PHP &amp; MySQL platforms with role-based access control, jQuery AJAX, Ratchet WebSockets, and biometric fingerprint authentication.</p>
                            </article>

                            <article>
                                <div className="focus-icon" aria-hidden="true">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="4" y="4" width="16" height="16" rx="2" />
                                        <rect x="9" y="9" width="6" height="6" />
                                        <path d="M15 2v2" /><path d="M15 20v2" />
                                        <path d="M2 15h2" /><path d="M2 9h2" />
                                        <path d="M20 15h2" /><path d="M20 9h2" />
                                        <path d="M9 2v2" /><path d="M9 20v2" />
                                    </svg>
                                </div>
                                <h3>IoT &amp; Embedded Hardware</h3>
                                <p>Sensor-driven automation and real-time alert systems built with ESP32, Arduino, PIR motion sensors, and TCP socket streams.</p>
                            </article>
                            <article>
                                <div className="focus-icon" aria-hidden="true">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="18" y1="20" x2="18" y2="10" />
                                        <line x1="12" y1="20" x2="12" y2="4" />
                                        <line x1="6" y1="20" x2="6" y2="14" />
                                    </svg>
                                </div>
                                <h3>Data &amp; Machine Learning</h3>
                                <p>Cleaning messy real-world datasets and training predictive models in Python using pandas, scikit-learn, and matplotlib.</p>
                            </article>
                        </section>                  
                    </main>
                </Content>
            </>
        )
    }
}

export default Home;