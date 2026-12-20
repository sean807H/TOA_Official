import React from 'react';
import { Asset } from 'expo-asset';

export default function HomeVideo() {
  return React.createElement('video', {
    src: require('../../assets/homepage-video.webm'),
    poster: Asset.fromModule(require('../../assets/homepage-video-poster.jpg')).uri,
    controls: true,
    autoPlay: true,
    muted: true,
    loop: true,
    playsInline: true,
    'aria-label': '토아엔지니어링 홈페이지 소개 영상',
    style: {
      display: 'block',
      width: '100%',
      aspectRatio: '16 / 9',
      objectFit: 'cover',
    },
  });
}
