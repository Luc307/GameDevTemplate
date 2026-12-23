import Phaser from 'phaser';
import './style.css';

class GameScene extends Phaser.Scene {}

new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  width: 720,
  height: 480,
  backgroundColor: '#101418',
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  scene: GameScene,
});
