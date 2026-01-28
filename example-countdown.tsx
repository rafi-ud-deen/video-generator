import React, { useEffect, useState } from 'react';
import { Composition, useCurrentFrame } from 'remotion';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="CountdownVideo"
        component={CountdownComponent}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};

export const CountdownComponent: React.FC = () => {
  const frame = useCurrentFrame();
  const currentNumber = Math.max(1, 6 - Math.floor(frame / 30));
  
  const glowIntensity = Math.sin(frame * 0.3) * 0.5 + 0.5;
  
  return (
    <div style={{
      flex: 1,
      backgroundColor: '#000',
      justifyContent: 'center',
      alignItems: 'center',
      display: 'flex',
      fontSize: 200,
      color: '#00ffff',
      fontFamily: 'Arial, sans-serif',
      fontWeight: 'bold',
      textShadow: `0 0 ${20 + glowIntensity * 30}px #00ffff, 0 0 ${40 + glowIntensity * 60}px #00ffff`,
      transform: `scale(${0.8 + glowIntensity * 0.4})`,
      transition: 'all 0.1s ease'
    }}>
      {currentNumber}
    </div>
  );
};