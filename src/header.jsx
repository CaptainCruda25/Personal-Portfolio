import React from 'react'
import { NavLink } from 'react-router-dom'
import Home from './index'
import About from './about'
import Projects from './projects'
import Contact from './contact'

const contents = ['Home', 'Projects', 'About', 'Contact'];
const paths = ['/', '/projects', '/about', '/contact'];
const elems = [<Home />, <Projects />, <About />, <Contact />];

class Header extends React.Component {
    render(){
        return (
            <>
                <header>
                    <NavLink className="navlinks" to={paths[0]}>Carl Emmanuel Cruda</NavLink>
                    <nav aria-label="Primary Navigation">
                        <ul>
                            {contents.map((content, index) => (
                                <li key={index}><NavLink className="navlinks" to={paths[index]}>{content}</NavLink></li>
                            ))}
                        </ul>
                    </nav>
                </header>
            </>
        )
    }
}

export default Header;
export { contents, paths, elems };