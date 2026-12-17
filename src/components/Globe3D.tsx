/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, PerspectiveCamera, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { 
  Orbit, 
  Compass, 
  Radio, 
  Crosshair, 
  ChevronDown, 
  ChevronUp, 
  Eye, 
  EyeOff,
  Zap
} from "lucide-react";

interface TelemetryState {
  velocity: number;
  altitude: number;
  inclination: number;
  latitude: number;
  longitude: number;
  trueAnomaly: number;
  periodMinutes: number;
  apogee: number;
  perigee: number;
}

// 3D Scene components for Tesla L023 Trajectory
function TeslaL023Trajectory({ 
  showGroundTrack, 
  showOrbitRing,
  onTelemetryUpdate 
}: { 
  showGroundTrack: boolean;
  showOrbitRing: boolean;
  onTelemetryUpdate: (telemetry: TelemetryState) => void;
}) {
  const satelliteRef = useRef<THREE.Group>(null);
  const groundTrackRef = useRef<THREE.Mesh>(null);

  // Orbital parameters
  const semiMajorAxis = 3.35; // 3D units (~418 km altitude above Earth radius 2.5)
  const eccentricity = 0.015; // Mild eccentricity
  const inclinationRad = THREE.MathUtils.degToRad(51.64);
  const earthRadius = 2.5;

  // Pre-calculate full orbit ellipse path
  const orbitPoints = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const segments = 128;
    for (let i = 0; i <= segments; i++) {
      const theta = (i / segments) * Math.PI * 2;
      const r = (semiMajorAxis * (1 - eccentricity * eccentricity)) / (1 + eccentricity * Math.cos(theta));
      const x = r * Math.cos(theta);
      const z = r * Math.sin(theta);
      const pos = new THREE.Vector3(x, 0, z);
      pos.applyAxisAngle(new THREE.Vector3(1, 0, 0), inclinationRad);
      points.push(pos);
    }
    return points;
  }, [semiMajorAxis, eccentricity, inclinationRad]);

  const orbitLine = useMemo(() => {
    const geom = new THREE.BufferGeometry().setFromPoints(orbitPoints);
    const mat = new THREE.LineBasicMaterial({ color: "#a855f7", transparent: true, opacity: 0.65 });
    return new THREE.Line(geom, mat);
  }, [orbitPoints]);

  // Trail buffer for historical positions
  const maxTrailPoints = 30;
  const trailPositions = useMemo(() => new Float32Array(maxTrailPoints * 3), []);
  const trailGeometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3));
    return geom;
  }, [trailPositions]);

  const trailLine = useMemo(() => {
    const mat = new THREE.LineBasicMaterial({ color: "#38bdf8", transparent: true, opacity: 0.4 });
    return new THREE.Line(trailGeometry, mat);
  }, [trailGeometry]);

  // Laser link from satellite to ground footprint
  const laserPositions = useMemo(() => new Float32Array(6), []);
  const laserGeometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(laserPositions, 3));
    return geom;
  }, [laserPositions]);

  const laserLine = useMemo(() => {
    const mat = new THREE.LineBasicMaterial({ color: "#38bdf8", transparent: true, opacity: 0.5 });
    return new THREE.Line(laserGeometry, mat);
  }, [laserGeometry]);

  const timeRef = useRef(0);
  const lastStateUpdateRef = useRef(0);

  useFrame((_, delta) => {
    timeRef.current += delta * 0.4;
    const theta = timeRef.current;
    
    // Calculate current orbital position
    const r = (semiMajorAxis * (1 - eccentricity * eccentricity)) / (1 + eccentricity * Math.cos(theta));
    const localX = r * Math.cos(theta);
    const localZ = r * Math.sin(theta);
    
    const satPos = new THREE.Vector3(localX, 0, localZ);
    satPos.applyAxisAngle(new THREE.Vector3(1, 0, 0), inclinationRad);

    if (satelliteRef.current) {
      satelliteRef.current.position.copy(satPos);
      satelliteRef.current.rotation.y += delta * 1.5;
    }

    // Ground projection on globe surface
    const groundPos = satPos.clone().normalize().multiplyScalar(earthRadius + 0.02);
    if (groundTrackRef.current) {
      groundTrackRef.current.position.copy(groundPos);
      groundTrackRef.current.lookAt(new THREE.Vector3(0, 0, 0));
    }

    // Update laser line
    if (showGroundTrack) {
      laserPositions[0] = satPos.x;
      laserPositions[1] = satPos.y;
      laserPositions[2] = satPos.z;
      laserPositions[3] = groundPos.x;
      laserPositions[4] = groundPos.y;
      laserPositions[5] = groundPos.z;
      laserGeometry.attributes.position.needsUpdate = true;
    }

    // Shift trail positions
    for (let i = maxTrailPoints - 1; i > 0; i--) {
      trailPositions[i * 3] = trailPositions[(i - 1) * 3];
      trailPositions[i * 3 + 1] = trailPositions[(i - 1) * 3 + 1];
      trailPositions[i * 3 + 2] = trailPositions[(i - 1) * 3 + 2];
    }
    trailPositions[0] = satPos.x;
    trailPositions[1] = satPos.y;
    trailPositions[2] = satPos.z;
    trailGeometry.attributes.position.needsUpdate = true;

    // Dispatch telemetry state roughly every 100ms
    const now = performance.now();
    if (now - lastStateUpdateRef.current > 100) {
      lastStateUpdateRef.current = now;

      // Realistic orbital calculations
      const currentAltitudeKm = ((r - earthRadius) / earthRadius) * 6371;
      
      const rRealKm = 6371 + currentAltitudeKm;
      const aRealKm = 6371 + 418.5;
      const mu = 398600.4418;
      const realVelocity = Math.sqrt(mu * (2 / rRealKm - 1 / aRealKm));

      const norm = groundPos.clone().normalize();
      const latDeg = Math.asin(norm.y) * (180 / Math.PI);
      const lonDeg = Math.atan2(norm.x, norm.z) * (180 / Math.PI);
      const trueAnomalyDeg = ((theta % (Math.PI * 2)) * 180) / Math.PI;

      onTelemetryUpdate({
        velocity: realVelocity,
        altitude: currentAltitudeKm,
        inclination: 51.64,
        latitude: latDeg,
        longitude: lonDeg,
        trueAnomaly: trueAnomalyDeg,
        periodMinutes: 92.8,
        apogee: 424.8,
        perigee: 412.2
      });
    }
  });

  return (
    <group>
      {/* Complete Orbital Trajectory Ring */}
      {showOrbitRing && <primitive object={orbitLine} />}

      {/* Trailing trajectory wake */}
      <primitive object={trailLine} />

      {/* L023 Orbital Vehicle Mesh */}
      <group ref={satelliteRef}>
        {/* Core Vehicle Body */}
        <mesh>
          <boxGeometry args={[0.08, 0.08, 0.16]} />
          <meshStandardMaterial 
            color="#ec4899" 
            metalness={0.9} 
            roughness={0.2} 
            emissive="#a855f7" 
            emissiveIntensity={0.5} 
          />
        </mesh>

        {/* Solar Arrays */}
        <mesh position={[0.16, 0, 0]}>
          <boxGeometry args={[0.22, 0.01, 0.09]} />
          <meshStandardMaterial color="#0284c7" emissive="#0284c7" emissiveIntensity={0.4} />
        </mesh>
        <mesh position={[-0.16, 0, 0]}>
          <boxGeometry args={[0.22, 0.01, 0.09]} />
          <meshStandardMaterial color="#0284c7" emissive="#0284c7" emissiveIntensity={0.4} />
        </mesh>

        {/* Pulsing beacon glow */}
        <pointLight color="#38bdf8" intensity={2} distance={1.2} />
        <mesh>
          <sphereGeometry args={[0.06, 12, 12]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.8} />
        </mesh>
      </group>

      {/* Ground Track Footprint & Projection Laser */}
      {showGroundTrack && (
        <>
          <mesh ref={groundTrackRef}>
            <ringGeometry args={[0.04, 0.08, 16]} />
            <meshBasicMaterial color="#38bdf8" transparent opacity={0.7} side={THREE.DoubleSide} />
          </mesh>
          
          <primitive object={laserLine} />
        </>
      )}
    </group>
  );
}

function GlobeContent({ 
  showGroundTrack, 
  showOrbitRing,
  onTelemetryUpdate 
}: { 
  showGroundTrack: boolean;
  showOrbitRing: boolean;
  onTelemetryUpdate: (telemetry: TelemetryState) => void;
}) {
  const globeRef = useRef<THREE.Group>(null);
  
  // Create earth surface reference nodes
  const nodes = useMemo(() => {
    const points = [];
    const radius = 2.5;
    for (let i = 0; i < 20; i++) {
      const phi = Math.acos(-1 + (2 * i) / 20);
      const theta = Math.sqrt(20 * Math.PI) * phi;
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      points.push(new THREE.Vector3(x, y, z));
    }
    return points;
  }, []);

  // Planetary communication arcs
  const arcMeshes = useMemo(() => {
    const meshes: THREE.Line[] = [];
    for (let i = 0; i < 10; i++) {
      const start = nodes[Math.floor(Math.random() * nodes.length)];
      const end = nodes[Math.floor(Math.random() * nodes.length)];
      
      if (start !== end) {
        const mid = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(3.2);
        const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
        const geom = new THREE.BufferGeometry().setFromPoints(curve.getPoints(50));
        const mat = new THREE.LineBasicMaterial({ color: "#6366f1", transparent: true, opacity: 0.35 });
        meshes.push(new THREE.Line(geom, mat));
      }
    }
    return meshes;
  }, [nodes]);

  useFrame(() => {
    if (globeRef.current) {
      globeRef.current.rotation.y += 0.0012;
    }
  });

  return (
    <group>
      {/* Rotating Planetary Core */}
      <group ref={globeRef}>
        {/* Wireframe Spherical Grid */}
        <Sphere args={[2.5, 32, 32]}>
          <meshBasicMaterial 
            color="#8b5cf6" 
            wireframe 
            transparent 
            opacity={0.16} 
          />
        </Sphere>
        
        {/* Core Atmosphere Glow */}
        <Sphere args={[2.48, 32, 32]}>
          <meshBasicMaterial 
            color="#3b0764" 
            transparent 
            opacity={0.08} 
          />
        </Sphere>

        {/* Surface Ground Stations */}
        {nodes.map((pos, i) => (
          <mesh key={i} position={pos}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshBasicMaterial color="#a78bfa" />
            <pointLight color="#a78bfa" intensity={0.3} distance={0.8} />
          </mesh>
        ))}

        {/* Terrestrial Mesh Comms */}
        {arcMeshes.map((mesh, i) => (
          <primitive key={i} object={mesh} />
        ))}
      </group>

      {/* Dedicated Tesla L023 Orbital Renderer */}
      <TeslaL023Trajectory 
        showGroundTrack={showGroundTrack}
        showOrbitRing={showOrbitRing}
        onTelemetryUpdate={onTelemetryUpdate}
      />
    </group>
  );
}

export default function Globe3D() {
  const [telemetry, setTelemetry] = useState<TelemetryState>({
    velocity: 7.674,
    altitude: 418.5,
    inclination: 51.64,
    latitude: 28.57,
    longitude: -80.64,
    trueAnomaly: 142.4,
    periodMinutes: 92.8,
    apogee: 424.8,
    perigee: 412.2
  });

  const [panelExpanded, setPanelExpanded] = useState(true);
  const [showGroundTrack, setShowGroundTrack] = useState(true);
  const [showOrbitRing, setShowOrbitRing] = useState(true);
  const [unitSystem, setUnitSystem] = useState<"metric" | "imperial">("metric");

  // Speed and altitude formatted conversions
  const displayVelocity = unitSystem === "metric" 
    ? `${telemetry.velocity.toFixed(3)} km/s`
    : `${(telemetry.velocity * 2236.936).toLocaleString('en-US', { maximumFractionDigits: 0 })} mph`;

  const displayVelocityKmh = `${(telemetry.velocity * 3600).toLocaleString('en-US', { maximumFractionDigits: 0 })} km/h`;

  const displayAltitude = unitSystem === "metric"
    ? `${telemetry.altitude.toFixed(1)} km`
    : `${(telemetry.altitude * 0.621371).toFixed(1)} mi`;

  return (
    <div className="w-full h-[480px] relative bg-slate-950/80 rounded-2xl overflow-hidden border border-white/10 shadow-2xl backdrop-blur-md">
      {/* Top Left Header Badge */}
      <div className="absolute top-4 left-4 z-10 pointer-events-none select-none">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <div className="text-[11px] font-mono font-bold text-amethyst-300 uppercase tracking-[0.25em]">
            TESLA L023 ORBITAL TRAJECTORY
          </div>
        </div>
        <div className="text-[9px] font-mono text-white/40 uppercase tracking-widest mt-1 flex items-center gap-2">
          <span>Ephemeris: Live JPL DE440</span>
          <span>•</span>
          <span className="text-cyan-400">Low Earth Orbit (LEO)</span>
        </div>
      </div>

      {/* Three.js Canvas Scene */}
      <Canvas dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 1.5, 7.8]} />
        <OrbitControls 
          enableZoom={true} 
          enablePan={false} 
          maxDistance={14}
          minDistance={4}
          autoRotate 
          autoRotateSpeed={0.3}
        />
        <ambientLight intensity={0.7} />
        <directionalLight position={[10, 10, 5]} intensity={1.2} />
        <GlobeContent 
          showGroundTrack={showGroundTrack}
          showOrbitRing={showOrbitRing}
          onTelemetryUpdate={setTelemetry}
        />
      </Canvas>

      {/* Floating Info-Panel Overlay for Tesla L023 Telemetry */}
      <div className="absolute top-4 right-4 z-20 w-80 max-w-[calc(100%-2rem)]">
        <div className="bg-slate-900/85 backdrop-blur-xl border border-amethyst-500/30 rounded-xl shadow-2xl overflow-hidden transition-all duration-300">
          
          {/* Panel Header */}
          <div className="px-3.5 py-2.5 bg-amethyst-950/40 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1 rounded-md bg-amethyst-500/20 text-amethyst-300 border border-amethyst-500/40">
                <Orbit className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '10s' }} />
              </div>
              <div>
                <div className="text-[11px] font-mono font-bold text-white tracking-wider flex items-center gap-1.5">
                  <span>L023 TELEMETRY</span>
                  <span className="inline-block px-1.5 py-0.2 text-[8px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-sm">
                    LIVE LOCK
                  </span>
                </div>
                <div className="text-[8px] font-mono text-white/50 tracking-tight">
                  Telemetry Frequency: 10 Hz
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button 
                onClick={() => setUnitSystem(u => u === "metric" ? "imperial" : "metric")}
                className="px-1.5 py-0.5 text-[8px] font-mono rounded bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10 transition-colors"
                title="Toggle units"
              >
                {unitSystem === "metric" ? "KM" : "MI"}
              </button>
              <button
                onClick={() => setPanelExpanded(v => !v)}
                className="p-1 rounded bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
                aria-label="Toggle panel collapse"
              >
                {panelExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Panel Main Body */}
          {panelExpanded && (
            <div className="p-3.5 space-y-3">
              
              {/* Primary Metrics Grid */}
              <div className="grid grid-cols-2 gap-2">
                
                {/* Metric 1: Real-time Velocity */}
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 hover:border-amethyst-500/30 transition-colors">
                  <div className="flex items-center justify-between text-[9px] font-mono text-amethyst-300/80 mb-1">
                    <span className="flex items-center gap-1">
                      <Zap className="w-2.5 h-2.5 text-amethyst-400" />
                      VELOCITY
                    </span>
                    <span className="text-[8px] text-white/40">Orbital</span>
                  </div>
                  <div className="text-base font-mono font-bold text-white tracking-tight flex items-baseline gap-1">
                    {displayVelocity}
                  </div>
                  <div className="text-[8px] font-mono text-white/40 mt-0.5 truncate">
                    ≈ {displayVelocityKmh}
                  </div>
                  {/* Visual speed bar */}
                  <div className="w-full bg-white/10 h-1 rounded-full mt-1.5 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-amethyst-500 to-cyan-400 h-full transition-all duration-300"
                      style={{ width: `${Math.min(100, Math.max(10, ((telemetry.velocity - 7.5) / 0.3) * 100))}%` }}
                    />
                  </div>
                </div>

                {/* Metric 2: Distance to Surface (Altitude) */}
                <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-colors">
                  <div className="flex items-center justify-between text-[9px] font-mono text-cyan-300/80 mb-1">
                    <span className="flex items-center gap-1">
                      <Crosshair className="w-2.5 h-2.5 text-cyan-400" />
                      ALTITUDE
                    </span>
                    <span className="text-[8px] text-white/40">Surf Dist</span>
                  </div>
                  <div className="text-base font-mono font-bold text-cyan-200 tracking-tight flex items-baseline gap-1">
                    {displayAltitude}
                  </div>
                  <div className="text-[8px] font-mono text-white/40 mt-0.5 flex justify-between">
                    <span>Per: {telemetry.perigee}km</span>
                    <span>Apo: {telemetry.apogee}km</span>
                  </div>
                  {/* Visual altitude bar */}
                  <div className="w-full bg-white/10 h-1 rounded-full mt-1.5 overflow-hidden">
                    <div 
                      className="bg-cyan-400 h-full transition-all duration-300"
                      style={{ width: `${((telemetry.altitude - telemetry.perigee) / (telemetry.apogee - telemetry.perigee || 1)) * 100}%` }}
                    />
                  </div>
                </div>

              </div>

              {/* Metric 3: Orbital Inclination & Ground Coordinates */}
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/5 space-y-2">
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[9px] font-mono text-white/60">
                    <Compass className="w-3 h-3 text-amethyst-400" />
                    <span>INCLINATION</span>
                  </div>
                  <div className="text-xs font-mono font-bold text-amethyst-300">
                    {telemetry.inclination.toFixed(2)}° <span className="text-[9px] font-normal text-white/40">(Prograde)</span>
                  </div>
                </div>

                <div className="h-px bg-white/5 w-full" />

                <div className="grid grid-cols-2 gap-2 text-[9px] font-mono">
                  <div>
                    <span className="text-white/40">Sub-Sat Lat:</span>
                    <div className="text-white/90 font-bold">
                      {Math.abs(telemetry.latitude).toFixed(2)}° {telemetry.latitude >= 0 ? "N" : "S"}
                    </div>
                  </div>
                  <div>
                    <span className="text-white/40">Sub-Sat Lon:</span>
                    <div className="text-white/90 font-bold">
                      {Math.abs(telemetry.longitude).toFixed(2)}° {telemetry.longitude >= 0 ? "E" : "W"}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[9px] font-mono pt-0.5 border-t border-white/5 text-white/50">
                  <div>Period: <span className="text-white/80 font-bold">{telemetry.periodMinutes} min</span></div>
                  <div>Anomaly: <span className="text-white/80 font-bold">{telemetry.trueAnomaly.toFixed(1)}°</span></div>
                </div>

              </div>

              {/* Trajectory Controls & Visual Layers */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-[9px] font-mono text-white/40 uppercase">Layers:</span>
                
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setShowOrbitRing(v => !v)}
                    className={`px-2 py-1 rounded text-[8px] font-mono flex items-center gap-1 border transition-all ${
                      showOrbitRing 
                        ? "bg-amethyst-600/30 text-amethyst-200 border-amethyst-500/40" 
                        : "bg-white/5 text-white/40 border-white/10"
                    }`}
                  >
                    {showOrbitRing ? <Eye className="w-2.5 h-2.5" /> : <EyeOff className="w-2.5 h-2.5" />}
                    <span>Orbit Ring</span>
                  </button>

                  <button
                    onClick={() => setShowGroundTrack(v => !v)}
                    className={`px-2 py-1 rounded text-[8px] font-mono flex items-center gap-1 border transition-all ${
                      showGroundTrack 
                        ? "bg-cyan-600/30 text-cyan-200 border-cyan-500/40" 
                        : "bg-white/5 text-white/40 border-white/10"
                    }`}
                  >
                    {showGroundTrack ? <Eye className="w-2.5 h-2.5" /> : <EyeOff className="w-2.5 h-2.5" />}
                    <span>Ground Track</span>
                  </button>
                </div>
              </div>

            </div>
          )}

        </div>
      </div>

      {/* Bottom Status Ticker Overlay */}
      <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-900/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
            <div className="w-1.5 h-1.5 rounded-full bg-amethyst-400 animate-pulse" />
            <span className="text-[8px] font-mono text-white/70 uppercase tracking-widest">
              Earth Engine Sync: 100%
            </span>
          </div>

          <div className="flex items-center gap-2 bg-slate-900/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
            <Radio className="w-2.5 h-2.5 text-cyan-400 animate-pulse" />
            <span className="text-[8px] font-mono text-cyan-300 uppercase tracking-widest">
              L023 Downlink: 4.8 Gbps
            </span>
          </div>
        </div>

        <div className="text-[8px] font-mono text-white/30 hidden sm:block">
          Rotate / Drag to inspect orbital plane • Scroll to zoom
        </div>
      </div>
    </div>
  );
}
