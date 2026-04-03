import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const Particles = ({ count }) => {
  const mesh = useRef();
  
  // Create random positions and velocities for particles
  const [positions, velocities] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const velocities = [];
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20; // x
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20; // y
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10; // z
      
      velocities.push({
        x: (Math.random() - 0.5) * 0.01,
        y: (Math.random() - 0.5) * 0.01,
        z: (Math.random() - 0.5) * 0.01
      });
    }
    return [positions, velocities];
  }, [count]);

  useFrame(() => {
    const positionsArray = mesh.current.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      positionsArray[i * 3] += velocities[i].x;
      positionsArray[i * 3 + 1] += velocities[i].y;
      positionsArray[i * 3 + 2] += velocities[i].z;

      // Wrap around
      if (positionsArray[i * 3] > 10) positionsArray[i * 3] = -10;
      if (positionsArray[i * 3] < -10) positionsArray[i * 3] = 10;
      if (positionsArray[i * 3 + 1] > 10) positionsArray[i * 3 + 1] = -10;
      if (positionsArray[i * 3 + 1] < -10) positionsArray[i * 3 + 1] = 10;
    }
    mesh.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#FAF8F4" transparent opacity={0.6} sizeAttenuation={true} />
    </points>
  );
};

const ParticleField = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none opacity-50 bg-radial-void">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <Particles count={250} />
      </Canvas>
    </div>
  );
};

export default ParticleField;
