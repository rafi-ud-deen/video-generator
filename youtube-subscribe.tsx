import React from 'react';
import { Composition, useCurrentFrame, registerRoot } from 'remotion';

const VideoComponent: React.FC = () => {
  const frame = useCurrentFrame();
  
  const bellShake = Math.sin(frame * 0.8) * 5;
  const buttonScale = frame < 60 ? 1 + (frame / 60) * 0.2 : 1.2;
  const glowIntensity = Math.sin(frame * 0.3) * 0.5 + 0.5;
  
  return (
    <div style={{
      flex: 1,
      backgroundColor: '#1a1a1a',
      justifyContent: 'center',
      alignItems: 'center',
      display: 'flex',
      flexDirection: 'column',
      gap: 40
    }}>
      {/* Subscribe Button */}
      <div style={{
        backgroundColor: '#ff0000',
        color: 'white',
        padding: '15px 30px',
        borderRadius: 25,
        fontSize: 32,
        fontWeight: 'bold',
        transform: `scale(${buttonScale})`,
        boxShadow: `0 0 ${20 + glowIntensity * 30}px rgba(255, 0, 0, 0.6)`,
        cursor: 'pointer'
      }}>
        SUBSCRIBE
      </div>
      
      {/* Bell Icon */}
      <div style={{
        fontSize: 60,
        transform: `rotate(${bellShake}deg)`,
        color: '#ffff00'
      }}>
        🔔
      </div>
      
      {/* Text */}
      <div style={{
        color: 'white',
        fontSize: 24,
        textAlign: 'center',
        opacity: frame > 90 ? 1 : 0
      }}>
        Don't miss new videos!
      </div>
    </div>
  );
};

const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="YouTubeSubscribe"
      component={VideoComponent}
      durationInFrames={150}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};

registerRoot(RemotionRoot);