
export default function Preloader(){
    return (
        <>
            <div id="site-preloader" aria-label="Loading portfolio" role="status">
                <div className="preloader-core">
                    <div className="preloader-ring"></div>
                    <div className="preloader-badge">CETC</div>
                </div>
                <p className="preloader-text">Initializing Portfolio<span className="preloader-dots"></span></p>
            </div>
        </>
    )
}