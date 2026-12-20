import videoSource from '../../assets/homepage-video.webm';
import posterSource from '../../assets/homepage-video-poster.jpg';

export default function HomeVideo() {
  return (
    <video
      src={videoSource}
      poster={posterSource}
      controls
      autoPlay
      muted
      loop
      playsInline
      aria-label="토아엔지니어링 홈페이지 소개 영상"
      style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
    />
  );
}
