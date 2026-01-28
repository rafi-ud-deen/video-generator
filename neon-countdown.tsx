import React from 'react';
import { Composition, useCurrentFrame } from 'remotion';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Video"
      component={VideoComponent}
      durationInFrames={150}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};

const VideoComponent: React.FC = () => {
  const frame = useCurrentFrame();
  
  // Calculate which number to show (5 to 1)
  const currentNumber = 5 - Math.floor(frame / 30);
  
  // Calculate pulse animation within each second
  const frameInSecond = frame % 30;
  const pulse = 1 + Math.sin((frameInSecond / 30) * Math.PI) * 0.2;
  
  // Calculate opacity fade for transition
  const opacity = frameInSecond < 25 ? 1 : 1 - ((frameInSecond - 25) / 5);
  
  return (
    <div style={{
      flex: 1,
      backgroundColor: '#0a0a0a',
      justifyContent: 'center',
      alignItems: 'center',
      display: 'flex',
      fontSize: 300 * pulse,
      color: '#fff',
      fontWeight: 'bold',
      fontFamily: 'Arial, sans-serif',
      transition: 'all 0.3s ease'
    }}>
      <div style={{
        opacity: opacity,
        textShadow: `
          0 0 10px #00ffff,
          0 0 20px #00ffff,
          0 0 30px #00ffff,
          0 0 40px #00d4ff,
          0 0 70px #00d4ff,
          0 0 80px #00d4ff,
          0 0 100px #00d4ff,
          0 0 150px #00d4ff
        `,
        color: '#ffffff',
        transform: `scale(${pulse})`
      }}>
        {currentNumber > 0 ? currentNumber : ''}
      </div>
    </div>
  );
};