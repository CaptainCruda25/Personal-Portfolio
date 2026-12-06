import { Link } from 'react-router-dom'
export default function Contact (){
    return (
        <>
            <main>
                <section aria-labelledby="contact-heading">
                    <h1 id="contact-heading">Get In Touch</h1>
                    <p>
                        I am currently open to entry-level Software Engineer roles and collaborative projects. Reach out through any of my social channels or send a direct message below.
                    </p>

                    <div>
                        <h2>Socials &amp; Profiles</h2>
                        <ul>
                            <li><Link to="https://github.com/CaptainCruda25" target="_blank" rel="noopener noreferrer">GitHub</Link></li>
                            <li><Link to="https://linkedin.com/in/carl-emmanuel-cruda" target="_blank" rel="noopener noreferrer">LinkedIn</Link></li>
                            <li><Link to="https://facebook.com/carl.emmanuel.cruda" target="_blank" rel="noopener noreferrer">Facebook</Link></li>
                            <li><Link to="https://instagram.com/captaincruda25" target="_blank" rel="noopener noreferrer">Instagram</Link></li>
                            {/* <li><Link to="https://x.com/" target="_blank" rel="noopener noreferrer">X (Twitter)</Link></li> Change it if you have one */}
                            <li><Link to="mailto:crudacarlemmanuelt25@gmail.com">Email</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h2>Send a Message</h2>
                        <form onSubmit="" method="POST">
                            <div>
                                <label for="name">Full Name</label>
                                <input type="text" id="name" name="name" required placeholder="Juan Dela Cruz" />
                            </div>
                            <div>
                                <label for="email">Email Address</label>
                                <input type="email" id="email" name="email" required placeholder="juan@example.com" />
                            </div>
                            <div>
                                <label for="message">Message</label>
                                <textarea id="message" name="message" rows="5" required placeholder="Hello Carl, I'd like to discuss..."></textarea>
                            </div>
                            <button type="submit">Send Message</button>
                        </form>
                    </div>
                </section>
            </main>
        </>
    )
}