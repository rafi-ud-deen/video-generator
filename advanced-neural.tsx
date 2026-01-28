import React from 'react';
import { Composition, useCurrentFrame, registerRoot } from 'remotion';

const VideoComponent: React.FC = () => {
  const frame = useCurrentFrame();
  
  // Define neural network layers
  const layers = [
    { nodes: 4, x: 400 },
    { nodes: 6, x: 800 },
    { nodes: 5, x: 1200 },
    { nodes: 3, x: 1520 }
  ];
  
  const nodeRadius = 30;
  const height = 1080;
  
  // Animation progress
  const progress = Math.min(frame / 60, 1);
  
  // Calculate node positions
  const getNodePositions = () => {
    const positions: Array<{ x: number; y: number; layer: number; index: number }> = [];
    
    layers.forEach((layer, layerIndex) => {
      const spacing = height / (layer.nodes + 1);
      for (let i = 0; i < layer.nodes; i++) {
        positions.push({
          x: layer.x,
          y: spacing * (i + 1),
          layer: layerIndex,
          index: i
        });
      }
    });
    
    return positions;
  };
  
  const nodePositions = getNodePositions();
  
  // Pulse animation for active signals
  const pulseFrame = frame % 60;
  const pulseProgress = pulseFrame / 60;
  
  return (
    <div style={{
      flex: 1,
      backgroundColor: '#0a0a1a',
      justifyContent: 'center',
      alignItems: 'center',
      display: 'flex',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <svg width={1920} height={1080} style={{ position: 'absolute' }}>
        {/* Draw connections */}
        {nodePositions.map((startNode, i) => {
          return nodePositions.map((endNode, j) => {
            if (endNode.layer === startNode.layer + 1) {
              const connectionProgress = Math.max(0, Math.min(1, (frame - 20 - i * 2) / 40));
              
              // Calculate if signal is passing through
              const signalPos = (pulseProgress + (i + j) * 0.1) % 1;
              const showSignal = connectionProgress > 0.8 && signalPos > 0.1 && signalPos < 0.9;
              
              const signalX = startNode.x + (endNode.x - startNode.x) * signalPos;
              const signalY = startNode.y + (endNode.y - startNode.y) * signalPos;
              
              return (
                <g key={`connection-${i}-${j}`}>
                  <line
                    x1={startNode.x}
                    y1={startNode.y}
                    x2={startNode.x + (endNode.x - startNode.x) * connectionProgress}
                    y2={startNode.y + (endNode.y - startNode.y) * connectionProgress}
                    stroke="#3a3a6a"
                    strokeWidth={2}
                    opacity={0.3 * connectionProgress}
                  />
                  {showSignal && (
                    <circle
                      cx={signalX}
                      cy={signalY}
                      r={4}
                      fill="#00ffff"
                      opacity={0.8}
                      style={{
                        filter: 'blur(1px)'
                      }}
                    />
                  )}
                </g>
              );
            }
            return null;
          });
        })}
        
        {/* Draw nodes */}
        {nodePositions.map((node, i) => {
          const nodeProgress = Math.max(0, Math.min(1, (frame - i * 3) / 30));
          const scale = nodeProgress;
          
          // Node activation (pulsing)
          const activation = 0.5 + 0.5 * Math.sin(frame * 0.1 + i * 0.5);
          const nodeColor = `rgb(${50 + activation * 150}, ${100 + activation * 100}, ${200 + activation * 55})`;
          
          return (
            <g key={`node-${i}`} opacity={nodeProgress}>
              {/* Outer glow */}
              <circle
                cx={node.x}
                cy={node.y}
                r={nodeRadius * scale * (1 + activation * 0.3)}
                fill={nodeColor}
                opacity={0.2 * activation}
              />
              {/* Main node */}
              <circle
                cx={node.x}
                cy={node.y}
                r={nodeRadius * scale}
                fill={nodeColor}
                stroke="#00ffff"
                strokeWidth={2}
                opacity={0.8}
              />
              {/* Inner highlight */}
              <circle
                cx={node.x - 8}
                cy={node.y - 8}
                r={8 * scale}
                fill="rgba(255, 255, 255, 0.4)"
              />
            </g>
          );
        })}
      </svg>
      
      {/* Title */}
      <div style={{
        position: 'absolute',
        top: 80,
        left: 0,
        right: 0,
        textAlign: 'center',
        fontSize: 60,
        fontWeight: 'bold',
        color: '#ffffff',
        opacity: Math.min(1, frame / 30),
        textShadow: `
          0 0 10px #00ffff,
          0 0 20px #00ffff,
          0 0 30px #0088ff
        `
      }}>
        Neural Network
      </div>
      
      {/* Layer labels */}
      {layers.map((layer, i) => (
        <div
          key={`label-${i}`}
          style={{
            position: 'absolute',
            left: layer.x - 50,
            bottom: 50,
            fontSize: 24,
            color: '#8888ff',
            opacity: Math.min(1, (frame - 40 - i * 5) / 20),
            fontFamily: 'monospace'
          }}
        >
          Layer {i + 1}
        </div>
      ))}
    </div>
  );
};

const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Video"
      component={VideoComponent}
      durationInFrames={300}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};

registerRoot(RemotionRoot);