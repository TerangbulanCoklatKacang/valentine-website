const photos = [
    { id: 1, caption: 'Silly Moments', src: '/photos/Gambar 1.jpg' },
    { id: 2, caption: 'Number 7', src: '/photos/Gambar 2.jpg' },
    { id: 3, caption: 'Best Day', src: '/photos/Gambar 3.jpg' },
    { id: 4, caption: 'Cafe Date', src: '/photos/Gambar 4.jpg' },
    { id: 5, caption: 'Gilang', src: '/photos/Gambar 5.jpg' },
    { id: 6, caption: 'Farah', src: '/photos/Gambar 6.jpg' },
];

const MemoryLane = () => {
    return (
        <section className="memory-lane" id="memory-lane">
            <h2>Our Memory Lane</h2>
            <p className="section-subtitle">
                Every picture tells a story. Here the best moments of our relationship.
            </p>

            <div className="polaroid-grid">
                {photos.map((photo) => (
                    <div key={photo.id} className="polaroid-card">
                        <div className="polaroid-image">
                            <img
                                src={photo.src}
                                alt={photo.caption || `Memory ${photo.id}`}
                                loading="lazy"
                            />
                        </div>
                        {photo.caption && (
                            <p className="polaroid-caption">{photo.caption}</p>
                        )}
                    </div>
                ))}
            </div>

            <p className="xoxo-text">XOXO</p>
        </section>
    );
};

export default MemoryLane;
