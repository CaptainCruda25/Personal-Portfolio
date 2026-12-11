import React, { lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css';
import Preloader from './preloader'
// import Header from './header'
// import Main from './mainContent'
// import Footer from './footer'

const Header = lazy(() => import('./header'))  
const Main = lazy(() => import('./mainContent'))  
const Footer = lazy(() => import('./footer'))  

class System extends React.Component {
    render(){
        return (
            <>
                <BrowserRouter basename="/Personal-Portfolio/">
                    <Suspense fallback={<Preloader />}>
                        <Header />
                        <Main />
                        <Footer />
                    </Suspense>
                </BrowserRouter>
            </>
        )    
    }
}

export default System;