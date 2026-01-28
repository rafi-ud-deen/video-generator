import React from 'react';
import { Composition, useCurrentFrame, registerRoot } from 'remotion';

const VideoComponent: React.FC = () => {
  const frame = useCurrentFrame();
  
  const logoScale = frame < 60 ? frame / 60 : 1;
  const textOpacity = frame > 80 ? Math.min(1, (frame - 80) / 40) : 0;
  const particleCount = 20;
  
  return (
    <div style={{
      flex: 1,
      backgroundColor: '#000',
      justifyContent: 'center',
      alignItems: 'center',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative'
    }}>
      {/* Particles */}
      {Array.from({ length: particleCount }).map((_, i) => {
        const angle = (i / particleCount) * Math.PI * 2;
        const radius = 200 + Math.sin(frame * 0.1 + i) * 50;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: `translate(${x}px, ${y}px)`,
              width: 4,
              height: 4,
              backgroundColor: '#00ffff',
              borderRadius: '50%',
              opacity: logoScale
            }}
          />
        );
      })}
      
      {/* Logo Circle */}
      <div style={{
        width: 200,
        height: 200,
        borderRadius: '50%',
        backgroundColor: '#ff6b35',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        transform: `scale(${logoScale})`,
        boxShadow: '0 0 50px rgba(255, 107, 53, 0.8)',
        marginBottom: 40
      }}>
        <div style={{
          fontSize: 80,
          fontWeight: 'bold',
          color: 'white'
        }}>
          A
        </div>
      </div>
      
      {/* Company Name */}
      <div style={{
        fontSize: 48,
        fontWeight: 'bold',
        color: 'white',
        opacity: textOpacity,
        textShadow: '0 0 20px rgba(255, 255, 255, 0.5)'
      }}>
        AWESOME COMPANY
      </div>
    </div>
  );
};

const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="LogoReveal"
      component={VideoComponent}
      durationInFrames={180}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};

registerRoot(RemotionRoot);