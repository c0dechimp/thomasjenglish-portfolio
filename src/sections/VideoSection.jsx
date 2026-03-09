import { SectionHeader } from '../components/SectionHeader';
import { VideoCard } from '../components/VideoCard';
import { videos } from '../data/videos';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

function AnimatedVideoCard({ video, index }) {
  const ref = useScrollAnimation();
  return (
    <div
      className="animate-fade-up"
      ref={ref}
      style={{ '--delay': `${index * 0.1}s` }}
    >
      <VideoCard
        type={video.type}
        src={video.src}
        title={video.title}
        description={video.description}
        poster={video.poster}
      />
    </div>
  );
}

export function VideoSection() {
  return (
    <section className="section" id="video">
      <div className="container">
        <SectionHeader title="Video" number="03" />
        <div className="grid grid--2">
          {videos.map((video, i) => (
            <AnimatedVideoCard key={video.id} video={video} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
