import React, { lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css';
import Preloader from './preloader'

const Header = lazy(() => import('./header'))  
const Main = lazy(() => import('./mainContent'))  
const Footer = lazy(() => import('./footer'))  

class System extends React.Component {
    render(){
        return (
            <>
                <BrowserRouter basename={import.meta.env.BASE_URL}>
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