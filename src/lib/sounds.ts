import { Howl } from 'howler';

// Using high-quality UI sounds from a reliable CDN
const clickSound = new Howl({
  src: ['https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3'],
  volume: 0.5,
});

const successSound = new Howl({
  src: ['https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3'],
  volume: 0.3,
});

const transitionSound = new Howl({
  src: ['https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3'],
  volume: 0.2,
});

export const playClick = () => clickSound.play();
export const playSuccess = () => successSound.play();
export const playTransition = () => transitionSound.play();
