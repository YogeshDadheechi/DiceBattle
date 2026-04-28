import SoundPlayer from 'react-native-sound-player';

export const playSound = (soundName) => {
  try {
    const soundPath = getSoundPath(soundName);
    SoundPlayer.playAsset(soundPath);
  } catch (e) {
    console.log('cannot play sound', e);
  }
};

const getSoundPath = (soundName, loop = false) => {
  switch (soundName) {
    case 'home':
      return require('../assets/sfx/home.mp3');
     case 'safe_spot':
      return require('../assets/sfx/safe_spot.mp3');
    case 'cheer':
      return require('../assets/sfx/cheer.mp3');
     case 'collide':
      return require('../assets/sfx/collide.mp3');
    case 'pile_move':
      return require('../assets/sfx/pile_move.mp3');
     case 'game-start':
      return require('../assets/sfx/game-start.mp3');
    case 'girl1':
      return require('../assets/sfx/girl1.mp3');
    case 'girl2':
      return require('../assets/sfx/girl2.mp3');
    case 'girl3':
      return require('../assets/sfx/girl3.mp3');
    case 'dice_Roll':
      return require('../assets/sfx/dice_Roll.mp3');
    default:
      throw new Error(`Sound ${soundName} not found`);
  }
};
