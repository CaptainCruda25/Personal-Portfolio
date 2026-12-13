import Content from './content'
import aboutPic from `${import.meta.env.BASE_URL}about.JPG`

export default function About(){
    return (
        <>
            <Content>
                <main>
                    <section aria-labelledby="about-heading">
                        <figure>
                            <img src={aboutPic} alt="Carl Emmanuel Cruda" loading="lazy"/>
                        </figure>
                        <div>
                            <h1 id="about-heading">About Me</h1>
                            <p>
                                I am <strong>Carl Emmanuel T. Cruda</strong>, a Bachelor of Science in Computer Science graduate from Cavite State University – Naic Campus (Class of 2026). I enjoy digging into how systems work from the ground up—whether that means structuring raw TCP socket frames in PHP or wiring hardware sensors on a breadboard.
                            </p>
                            <p>
                                During my undergraduate studies, I served as Capstone Thesis Group Leader and completed a 240-hour Academic On-the-Job Training (OJT) internship, gaining hands-on experience building dependable software under real deadlines.
                            </p>
                            <blockquote>
                                "Maaaring mabigo, huwag lamang susuko."
                            </blockquote>
                        </div>
                    </section>

                    <section aria-labelledby="background-heading">
                        <h2 id="background-heading">Education &amp; Experience</h2>
                        <article>
                            <h3>BS in Computer Science</h3>
                            <p>Cavite State University – Naic Campus</p>
                            <p>Graduated 2026 &bull; Thesis Group Leader</p>
                        </article>
                        <article>
                            <h3>Full-Stack Developer &amp; IT Support Intern </h3>
                            <p>Emilio Aguinaldo College Medical Center – Cavite &bull; Web Systems &amp; IT Support</p>
                            <p>Completed 2026</p>
                        </article>
                    </section>

                    <section aria-labelledby="skills-heading">
                        <h2 id="skills-heading">Technical Stack</h2>
                        <div>
                            <h3>Frontend</h3>
                            <ul>
                                <li>HTML5 &amp; CSS3</li>
                                <li>JavaScript (ES6+)</li>
                                <li>React.js</li>
                            </ul>
                        </div>
                        <div>
                            <h3>Backend &amp; Database</h3>
                            <ul>
                                <li>PHP &amp; Ratchet WebSockets</li>
                                <li>MySQL</li>
                                <li>WordPress</li>
                            </ul>
                        </div>
                        <div>
                            <h3>Languages &amp; Data</h3>
                            <ul>
                                <li>Python (pandas, scikit-learn)</li>
                                <li>Java</li>
                                <li>SQL</li>
                                <li>SQLite</li>
                            </ul>
                        </div>
                        <div>
                            <h3>IoT &amp; Tools</h3>
                            <ul>
                                <li>ESP32 &amp; Arduino</li>
                                <li>Git &amp; GitHub</li>
                                <li>XAMPP</li>
                            </ul>
                        </div>
                    </section>
                </main>
            </Content>
        </>
    )
}