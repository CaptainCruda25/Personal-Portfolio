import React from 'react'

class Footer extends React.Component {
    render(){
        return (
            <>
                <footer>
                    <p>&copy; {new Date().getFullYear()} Carl Emmanuel Cruda. All rights reserved.</p>
                </footer>
            </>
        )
    }
}

export default Footer;