const Hero = () => {
    return (
        <section className="hero" id="hero">
            {/* Watercolor blobs */}
            <div className="hero-blob hero-blob-1"></div>
            <div className="hero-blob hero-blob-2"></div>
            <div className="hero-blob hero-blob-3"></div>

            <div className="hero-badge">
                <span>❤</span> Happy V-Day
            </div>

            <h1>
                Happy
                <br />
                <span className="valentine-text">Valentine's</span> Day
            </h1>

            <p className="hero-subtitle">
                You are my everything, my today, and all of
                my tomorrows.
            </p>

            <div className="scroll-indicator" onClick={() => {
                document.getElementById('memory-lane')?.scrollIntoView({ behavior: 'smooth' });
            }}>
                <span>Scroll to see our special page</span>
                <div className="scroll-line"></div>
            </div>
        </section>
    );
};

export default Hero;
