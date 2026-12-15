import { Link } from 'react-router-dom'
import {useState, useRef} from 'react'
import { submitMail } from './services/emailServices'


export default function Contact (){
    const [inputs, setInputs] = useState({}); // Inputs
    const [status, setStatus] = useState({type: '', message: ''}); // Status and message
    const timer = useRef(null);

    function handleChange(e){
        const {name, value} = e.target;

        setInputs(values => ({...values, [name]: value}));
    }

    function temporaryMessage(type, message){
        if(timer.current) clearTimeout(timer.current);

        setStatus({ type, message});

        timer.current = setInterval(() => {
            setStatus({type: '', message: ''});
        }, 2000);
    }

    async function sendMail(e){
        e.preventDefault();

        try {
            const res = await submitMail(inputs);
            temporaryMessage('success', "Message sent!");
            
            setInputs({});
        }
        catch(err) {
            setStatus({status: 'error', message: err.message || "Message not sent!"});
        }
    }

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
                        <ul className="contact-links">
                            <li>
                                <Link to="https://github.com/CaptainCruda25" target="_blank" rel="noopener noreferrer">
                                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.06 11.06 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.42.36.79 1.07.79 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/>
                                    </svg>
                                    GitHub
                                </Link>
                            </li>
                            <li>
                                <Link to="https://linkedin.com/in/carl-emmanuel-cruda" target="_blank" rel="noopener noreferrer">
                                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                        <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z"/>
                                    </svg>
                                    LinkedIn
                                </Link>
                            </li>
                            <li>
                                <Link to="https://facebook.com/carl.emmanuel.cruda" target="_blank" rel="noopener noreferrer">
                                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                        <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95Z"/>
                                    </svg>
                                    Facebook
                                </Link>
                            </li>
                            <li>
                                <Link to="https://instagram.com/captaincruda25" target="_blank" rel="noopener noreferrer">
                                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z"/>
                                    </svg>
                                    Instagram
                                </Link>
                            </li>
                            {/* <li><Link to="https://x.com/" target="_blank" rel="noopener noreferrer">X (Twitter)</Link></li> Change it if you have one */}
                            <li>
                                <Link to="mailto:crudacarlemmanuelt25@gmail.com">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                        <rect x="2" y="4" width="20" height="16" rx="2"/>
                                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                                    </svg>
                                    Email
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h2>Send a Message</h2>
                        <form onSubmit={sendMail}>
                            <div>
                                <label htmlFor="name">Full Name</label>
                                <input type="text" id="name" name="name" onChange={handleChange} value={inputs.name || ''} required placeholder="Juan Dela Cruz" />
                            </div>
                            <div>
                                <label htmlFor="subject">Subject</label>
                                <input type="text" id="subject" name="title" onChange={handleChange} value={inputs.title || ''} required placeholder="Project inquiry" />
                            </div>
                            <div>
                                <label htmlFor="email">Email Address</label>
                                <input type="email" id="email" name="email" onChange={handleChange} value={inputs.email || ""} required placeholder="juan@example.com" />
                            </div>
                            <div>
                                <label htmlFor="message">Message</label>
                                <textarea id="message" name="message" onChange={handleChange} rows="5" required placeholder="Hello Carl, I'd like to discuss..." value={inputs.message || ""} />
                            <button type="submit">Send Message</button>
                            </div>
                            {/* Status Message Container  */}
                            <p id="form-status" className={`form-status ${status.type}`} role="status" aria-live="polite">{status.message}</p>
                        </form>
                    </div>
                </section>
            </main>
        </>
    )
}