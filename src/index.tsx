import React from 'react';
import { Composition, useCurrentFrame, registerRoot } from 'remotion';

const VideoComponent: React.FC = () => {
  const frame = useCurrentFrame();
  
  const data = [65, 45, 80, 30, 95, 40, 75];
  const maxValue = Math.max(...data);
  const progress = Math.min(frame / 90, 1);
  
  return (
    <div style={{
      flex: 1,
      backgroundColor: '#1a1a2e',
      padding: 100,
      display: 'flex',
      flexDirection: 'column',
      gap: 60
    }}>
      {/* Title */}
      <div style={{
        fontSize: 48,
        fontWeight: 'bold',
        color: 'white',
        textAlign: 'center',
        opacity: frame > 30 ? 1 : 0
      }}>
        Sales Performance 2024
      </div>
      
      {/* Chart Container */}
      <div style={{
        display: 'flex',
        alignItems: 'end',
        justifyContent: 'space-around',
        height: 400,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 20,
        padding: 40
      }}>
        {data.map((value, i) => {
          const barHeight = (value / maxValue) * 300 * progress;
          const delay = i * 10;
          const barProgress = Math.max(0, Math.min(1, (frame - delay) / 60));
          
          return (
            <div key={i} style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 10
            }}>
              {/* Value Label */}
              <div style={{
                color: '#00ffff',
                fontSize: 20,
                fontWeight: 'bold',
                opacity: barProgress > 0.8 ? 1 : 0
              }}>
                {Math.round(value * barProgress)}%
              </div>
              
              {/* Bar */}
              <div style={{
                width: 60,
                height: barHeight * barProgress,
                backgroundColor: `hsl(${180 + i * 30}, 70%, 60%)`,
                borderRadius: '8px 8px 0 0',
                boxShadow: `0 0 20px hsla(${180 + i * 30}, 70%, 60%, 0.5)`,
                transition: 'all 0.3s ease'
              }} />
              
              {/* Month Label */}
              <div style={{
                color: '#ccc',
                fontSize: 16,
                opacity: barProgress > 0.5 ? 1 : 0
              }}>
                Q{i + 1}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="DataVisualization"
      component={VideoComponent}
      durationInFrames={180}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};

registerRoot(RemotionRoot);