import { VideoView, useVideoPlayer } from 'expo-video';
import styles from '../styles';

export default function HomeVideo() {
  const player = useVideoPlayer(require('../../assets/homepage-video.mp4'), (videoPlayer) => {
    videoPlayer.loop = true;
    videoPlayer.muted = true;
    videoPlayer.play();
  });

  return (
    <VideoView
      player={player}
      style={styles.video}
      nativeControls
      contentFit="cover"
      accessibilityLabel="토아엔지니어링 홈페이지 소개 영상"
    />
  );
}
