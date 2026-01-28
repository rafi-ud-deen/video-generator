import React from 'react';
import { Composition, useCurrentFrame, registerRoot } from 'remotion';

const VideoComponent: React.FC = () => {
  const frame = useCurrentFrame();
  
  const slideDown = frame < 30 ? -200 + (frame / 30) * 200 : 0;
  const fadeOut = frame > 120 ? 1 - ((frame - 120) / 30) : 1;
  
  return (
    <div style={{
      flex: 1,
      backgroundColor: '#f0f0f0',
      position: 'relative',
      backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      {/* Notification */}
      <div style={{
        position: 'absolute',
        top: 50 + slideDown,
        left: 50,
        right: 50,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        borderRadius: 15,
        padding: 20,
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
        opacity: fadeOut,
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 15
        }}>
          {/* App Icon */}
          <div style={{
            width: 60,
            height: 60,
            backgroundColor: '#007AFF',
            borderRadius: 12,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            fontSize: 30
          }}>
            📱
          </div>
          
          {/* Content */}
          <div style={{ flex: 1 }}>
            <div style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: '#333',
              marginBottom: 5
            }}>
              My App
            </div>
            <div style={{
              fontSize: 16,
              color: '#666'
            }}>
              You have a new message!
            </div>
            <div style={{
              fontSize: 14,
              color: '#999',
              marginTop: 5
            }}>
              now
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="iOSNotification"
      component={VideoComponent}
      durationInFrames={150}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};

registerRoot(RemotionRoot);