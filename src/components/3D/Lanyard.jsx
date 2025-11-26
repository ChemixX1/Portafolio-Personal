/* eslint-disable react/no-unknown-property */
'use client';
import { useEffect, useRef, useState } from 'react';
import { Canvas, extend, useFrame } from '@react-three/fiber';
import { useGLTF, useTexture, Environment, Lightformer } from '@react-three/drei';
import { BallCollider, CuboidCollider, Physics, RigidBody, useRopeJoint, useSphericalJoint } from '@react-three/rapier';
import { MeshLineGeometry, MeshLineMaterial } from 'meshline';

import cardGLB from '../../assets/card.glb'; 
import lanyard from '../../assets/lanyard.jpg';

import * as THREE from 'three';
import './Lanyard.css';

extend({ MeshLineGeometry, MeshLineMaterial });

export default function Lanyard({ position = [0, 0, 30], gravity = [0, -40, 0], fov = 20, transparent = true }) {
  // ... (Canvas y Environment sin cambios) ...
   return (
    <div className="lanyard-wrapper">
      <Canvas
        camera={{ position: position, fov: fov }}
        gl={{ alpha: transparent }}
        onCreated={({ gl }) => gl.setClearColor(new THREE.Color(0x000000), transparent ? 0 : 1)}
      >
        <ambientLight intensity={Math.PI} />
        <Physics gravity={gravity} timeStep={1 / 60}>
          <Band />
        </Physics>
        <Environment blur={0.75}>
            <Lightformer intensity={2} color="white" position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]}/>
            <Lightformer intensity={3} color="white" position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]}/>
            <Lightformer intensity={3} color="white" position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]}/>
            <Lightformer intensity={10} color="white" position={[-10, 0, 14]} rotation={[0, Math.PI / 2, Math.PI / 3]} scale={[100, 10, 1]}/>
        </Environment>
      </Canvas>
    </div>
  );
}
function Band({ maxSpeed = 50, minSpeed = 0 }) {
  // ... (refs, vectors, props, assets, curve, state sin cambios) ...
  const band = useRef(), fixed = useRef(), j1 = useRef(), j2 = useRef(), j3 = useRef(), card = useRef();
  const vec = new THREE.Vector3(), ang = new THREE.Vector3(), rot = new THREE.Vector3(), dir = new THREE.Vector3();
  const segmentProps = { type: 'dynamic', canSleep: true, colliders: false, angularDamping: 4, linearDamping: 4 };
  const { nodes, materials } = useGLTF(cardGLB);
  const texture = useTexture(lanyard);
  const [curve] = useState(() => new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]));
  const [dragged, drag] = useState(false);
  const [hovered, hover] = useState(false);
  const [isSmall, setIsSmall] = useState(() => typeof window !== 'undefined' && window.innerWidth < 1024);

  // --- AJUSTE 1: ACORTAR LAS DISTANCIAS DE LAS "CUERDAS" FÍSICAS ---
  // Reducimos la longitud de las cuerdas que conectan los RigidBodies
  // Esto hará que la tira se vea más "corta" y suba.
  // Probamos con 0.7, pero puedes ajustar (0.6, 0.8, etc.)
  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 0.7]); // <-- AJUSTE (era 1)
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 0.7]);   // <-- AJUSTE (era 1)
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 0.7]);   // <-- AJUSTE (era 1)
  
  // Mantenemos la tarjeta un poco más cerca del último punto de la tira
  useSphericalJoint(j3, card, [[0, 0, 0], [0, 2.52, 0]]); // <-- AJUSTE (era 1.5, para que la tarjeta no se vea "despegada" si la tira es más corta)

  // ... (useEffect hooks sin cambios) ...
   useEffect(() => {
    if (hovered) {
      document.body.style.cursor = dragged ? 'grabbing' : 'grab';
      return () => void (document.body.style.cursor = 'auto');
    }
  }, [hovered, dragged]);
  useEffect(() => {
    const handleResize = () => setIsSmall(window.innerWidth < 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // ... (useFrame logic sin cambios) ...
  useFrame((state, delta) => {
    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach(ref => ref.current?.wakeUp());
      card.current?.setNextKinematicTranslation({ x: vec.x - dragged.x, y: vec.y - dragged.y, z: vec.z - dragged.z });
    }
    if (fixed.current) {
      [j1, j2].forEach(ref => {
        if (!ref.current.lerped) ref.current.lerped = new THREE.Vector3().copy(ref.current.translation());
        const clampedDistance = Math.max(0.1, Math.min(1, ref.current.lerped.distanceTo(ref.current.translation())));
        ref.current.lerped.lerp( ref.current.translation(), delta * (minSpeed + clampedDistance * (maxSpeed - minSpeed)));
      });
      curve.points[0].copy(j3.current.translation());
      curve.points[1].copy(j2.current.lerped);
      curve.points[2].copy(j1.current.lerped);
      curve.points[3].copy(fixed.current.translation());
      band.current.geometry.setPoints(curve.getPoints(32));
      ang.copy(card.current.angvel());
      rot.copy(card.current.rotation());
      card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z });
    }
  });


  curve.curveType = 'chordal';
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;

  return (
    <>
      {/* --- AJUSTE 2: BAJAR EL PUNTO DE ANCLAJE SUPERIOR --- */}
      {/* Reducimos la Y para que el punto fijo de la tira esté más abajo.
          Así, la tira completa (visual) bajará.
          Empezamos con 4.5, pero puedes probar 4, 3.5, etc.
      */}
      <group position={[0, 4.5, 0]}> {/* <-- AJUSTE (era 5) */}
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />

        {/* --- AJUSTE 3: ACORTAR LAS POSICIONES DE LOS RigidBody DE LA TIRA ---
            Acercamos un poco más estos puntos para que la tira física sea más compacta.
            Esto, junto con el useRopeJoint, controlará la forma de la curva.
        */}
        <RigidBody position={[0.4, 0, 0]} ref={j1} {...segmentProps}> {/* <-- AJUSTE (era 0.5) */}
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[0.8, 0, 0]} ref={j2} {...segmentProps}> {/* <-- AJUSTE (era 1) */}
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1.2, 0, 0]} ref={j3} {...segmentProps}> {/* <-- AJUSTE (era 1.5) */}
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody
          position={[1.5, 0, 0]} /* <-- AJUSTE (era 2, lo acercamos más para que se conecte bien con j3) */
          ref={card}
          {...segmentProps}
          type={dragged ? 'kinematicPosition' : 'dynamic'}
        >
          <CuboidCollider args={[0.8, 1.125, 0.01]} />
          <group
            // --- TU ESCALA ORIGINAL ---
            scale={3.1}
            position={[0, -1.2, -0.05]}
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerUp={e => (e.target.releasePointerCapture(e.pointerId), drag(false))}
            onPointerDown={e => (
              e.target.setPointerCapture(e.pointerId),
              drag(new THREE.Vector3().copy(e.point).sub(vec.copy(card.current.translation())))
            )}
          >
            {/* ... Meshes de la tarjeta (sin cambios) ... */}
             <mesh geometry={nodes.card.geometry}>
              <meshPhysicalMaterial
                map={materials.base.map} // <-- La textura original
                map-anisotropy={16}
                clearcoat={1}
                clearcoatRoughness={0.15}
                roughness={0.9}
                metalness={0.8}

                // --- ¡AJUSTA AQUÍ PARA ARREGLAR EL RECORTE! ---
                ref={(material) => {
                  // Aseguramos que el material y su mapa (textura) existan
                  if (material && material.map) {
                    const texture = material.map;

                    // --- 1. AJUSTE DE ESCALA (REPEAT) ---
                    // 'repeat' controla cuántas veces se repite la textura.
                    // Valores < 1 la hacen MÁS GRANDE (zoom in, puede recortar más).
                    // Valores > 1 la hacen MÁS PEQUEÑA (zoom out, puede mostrar bordes o repetir).
                    // Empieza con (1, 1). Si se ve recortada, prueba a AUMENTAR
                    // ligeramente los números para "alejar" la imagen.
                    // Si ves que se repite, prueba a DISMINUIR los números.
                    // .set(horizontal, vertical)
                    // texture.repeat.set(1, 1); // Valor por defecto (sin zoom)
                    texture.repeat.set(1, 1.2); // Prueba esto: Hace la imagen un 10% más grande (quizás muestra lo que falta?)
                    // texture.repeat.set(1.1, 1.1); // O prueba esto: Hace la imagen un 10% más pequeña (útil si hay bordes extra)


                    // --- 2. AJUSTE DE POSICIÓN (OFFSET) ---
                    // 'offset' mueve la textura. Útil si la imagen está recortada
                    // pero DESCENTRADA. Valores entre 0 y 1.
                    // .set(horizontal, vertical)
                    // (0, 0) es la esquina superior izquierda.
                    // texture.offset.set(0, 0); // Valor por defecto (sin mover)
                    // texture.offset.set(0.05, 0.05); // Prueba moverla un 5% a la derecha y abajo
                    // texture.offset.set(-0.05, 0); // Prueba moverla un 5% a la izquierda


                    // 3. ROTATION (Menos probable para arreglar recorte)
                    // texture.rotation = 0; // Rotación por defecto

                    // ¡MUY IMPORTANTE! Avisa a three.js que actualice la textura
                    texture.needsUpdate = true;
                  }
                }}
              />
            </mesh>
            <mesh geometry={nodes.clip.geometry} material={materials.metal} material-roughness={0.3} />
            <mesh geometry={nodes.clamp.geometry} material={materials.metal} />
          </group>
        </RigidBody>
      </group>

      {/* tira visual (tu lineWidth original) */}
      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial
          color="white"
          depthTest={false}
          resolution={isSmall ? [1000, 2000] : [1000, 1000]}
          useMap
          map={texture}
          repeat={[-4, 1]}
          lineWidth={1.6} /* <-- Tu valor original */
        />
      </mesh>
    </>
  );
}

