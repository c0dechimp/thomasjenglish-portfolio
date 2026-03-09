import { useState, useRef, useEffect } from 'react';

function LazyIframe({ src, title }) {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoaded(true);
          observer.unobserve(el);
        }
      },
      { rootMargin: '200px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ width: '100%', height: '100%' }}>
      {loaded ? (
        <iframe
          src={src}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <div
          style={{
            width: '100%',
            height: '100%',
            background: 'var(--color-bg-elevated)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-text-dim)',
            fontSize: 'var(--fs-small)',
          }}
        >
          Loading...
        </div>
      )}
    </div>
  );
}

function getIframeSrc(type, src) {
  switch (type) {
    case 'youtube':
      return `https://www.youtube-nocookie.com/embed/${src}`;
    case 'vimeo':
      return `https://player.vimeo.com/video/${src}`;
    case 'rumble':
      return src; // Rumble uses full embed URL
    default:
      return src;
  }
}

export function VideoCard({ type, src, title, description, poster }) {
  const isMp4 = type === 'mp4';

  return (
    <div className="video-card">
      <div className="video-card__player">
        {isMp4 ? (
          <video
            controls
            preload="metadata"
            poster={poster || undefined}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          >
            <source src={src} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        ) : (
          <>
            {poster ? (
              <PosterOverlay poster={poster} type={type} src={src} title={title} />
            ) : (
              <LazyIframe src={getIframeSrc(type, src)} title={title} />
            )}
          </>
        )}
      </div>
      <h3 className="video-card__title">{title}</h3>
      <p className="video-card__description">{description}</p>
    </div>
  );
}

function PosterOverlay({ poster, type, src, title }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return <LazyIframe src={getIframeSrc(type, src)} title={title} />;
  }

  return (
    <div className="video-card__poster" onClick={() => setPlaying(true)}>
      <img src={poster} alt={`${title} thumbnail`} loading="lazy" />
      <div className="video-card__poster-play">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="#0a0a0a">
          <polygon points="8,5 20,12 8,19" />
        </svg>
      </div>
    </div>
  );
}
