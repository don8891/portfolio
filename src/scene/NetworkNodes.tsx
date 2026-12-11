import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface NetworkNodesProps {
  count?: number;
  reducedMotion?: boolean;
}

export const NetworkNodes: React.FC<NetworkNodesProps> = ({
  count = 55,
  reducedMotion = false,
}) => {
  const instancedMeshRef = useRef<THREE.InstancedMesh>(null);
  const lineSegmentsRef = useRef<THREE.LineSegments>(null);

  // Maximum line connections buffer
  const maxLines = 180;
  const linePositions = useMemo(() => new Float32Array(maxLines * 6), [maxLines]);
  const dummyMatrix = useMemo(() => new THREE.Matrix4(), []);

  // Initialize node kinematics
  const nodes = useMemo(() => {
    return Array.from({ length: count }, () => ({
      position: new THREE.Vector3(
        (Math.random() - 0.5) * 85,
        (Math.random() - 0.5) * 55,
        (Math.random() - 0.5) * 45
      ),
      basePosition: new THREE.Vector3(),
      velocity: new THREE.Vector3(
        (Math.random() - 0.5) * 0.04,
        (Math.random() - 0.5) * 0.04,
        (Math.random() - 0.5) * 0.02
      ),
      scale: Math.random() * 0.35 + 0.25,
    }));
  }, [count]);

  // Set initial matrix transformations
  useEffect(() => {
    if (!instancedMeshRef.current) return;
    nodes.forEach((node, i) => {
      node.basePosition.copy(node.position);
      dummyMatrix.setPosition(node.position);
      dummyMatrix.scale(new THREE.Vector3(node.scale, node.scale, node.scale));
      instancedMeshRef.current!.setMatrixAt(i, dummyMatrix);
    });
    instancedMeshRef.current.instanceMatrix.needsUpdate = true;
  }, [nodes, dummyMatrix]);

  // Pre-allocated Line Geometry (ZERO allocations per frame)
  const lineGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    return geo;
  }, [linePositions]);

  // Zero-allocation animation loop
  useFrame((_, delta) => {
    if (!instancedMeshRef.current || !lineSegmentsRef.current) return;

    if (!reducedMotion) {
      // Step node positions and bounce off spatial volume
      nodes.forEach((node, i) => {
        node.position.addScaledVector(node.velocity, delta * 45);

        if (Math.abs(node.position.x) > 45) node.velocity.x *= -1;
        if (Math.abs(node.position.y) > 30) node.velocity.y *= -1;
        if (Math.abs(node.position.z) > 25) node.velocity.z *= -1;

        dummyMatrix.identity();
        dummyMatrix.setPosition(node.position);
        dummyMatrix.scale(new THREE.Vector3(node.scale, node.scale, node.scale));
        instancedMeshRef.current!.setMatrixAt(i, dummyMatrix);
      });
      instancedMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    // Connect nearby nodes into filaments
    let lineIdx = 0;
    const maxDistance = 18;

    for (let i = 0; i < count && lineIdx < maxLines; i++) {
      for (let j = i + 1; j < count && lineIdx < maxLines; j++) {
        const p1 = nodes[i].position;
        const p2 = nodes[j].position;
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dz = p1.z - p2.z;
        const distSq = dx * dx + dy * dy + dz * dz;

        if (distSq < maxDistance * maxDistance) {
          const offset = lineIdx * 6;
          linePositions[offset] = p1.x;
          linePositions[offset + 1] = p1.y;
          linePositions[offset + 2] = p1.z;
          linePositions[offset + 3] = p2.x;
          linePositions[offset + 4] = p2.y;
          linePositions[offset + 5] = p2.z;
          lineIdx++;
        }
      }
    }

    // Update draw range without re-creating buffer geometry
    lineGeometry.attributes.position.needsUpdate = true;
    lineGeometry.setDrawRange(0, lineIdx * 2);
  });

  return (
    <group>
      {/* Single InstancedMesh for all 55 spheres */}
      <instancedMesh
        ref={instancedMeshRef}
        args={[undefined, undefined, count]}
      >
        <sphereGeometry args={[0.5, 12, 12]} />
        <meshBasicMaterial color="#FF3B30" transparent opacity={0.8} />
      </instancedMesh>

      {/* Single LineSegments for filaments */}
      <lineSegments ref={lineSegmentsRef} geometry={lineGeometry}>
        <lineBasicMaterial
          color="#FF9500"
          transparent
          opacity={0.16}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
};
