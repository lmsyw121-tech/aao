import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  OrbitControls, 
  PerspectiveCamera, 
  Html, 
  Float, 
  Grid, 
  Center,
  Environment,
  ContactShadows
} from '@react-three/drei';
import * as THREE from 'three';
import { ProcessData } from '../hooks/useSimulation';
import { cn } from '../lib/utils';
import { Activity, AlertCircle, Info } from 'lucide-react';

interface AAOProcess3DProps {
  data: ProcessData;
}

export function AAOProcess3D({ data }: AAOProcess3DProps) {
  return (
    <div className="w-full h-[600px] bg-[#020617] rounded-xl border border-slate-800 relative overflow-hidden group">
      {/* 3D Viewport Controls Overlay */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        <div className="bg-blue-600/20 backdrop-blur-md border border-blue-500/30 px-3 py-1.5 rounded-md flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">3D 系统实时渲染中</span>
        </div>
        <div className="flex gap-2">
          <button className="p-2 bg-slate-800/80 hover:bg-slate-700 text-slate-400 rounded-md border border-slate-700 transition-colors">
            <Activity size={14} />
          </button>
        </div>
      </div>

      <Canvas shadows gl={{ antialias: true }}>
        <PerspectiveCamera makeDefault position={[12, 12, 12]} fov={40} />
        <OrbitControls 
          enablePan={true} 
          enableZoom={true} 
          maxPolarAngle={Math.PI / 2.1} 
          makeDefault 
        />
        
        {/* Lights */}
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, 5, -10]} intensity={0.5} color="#3b82f6" />
        
        <Environment preset="city" />

        <Center top>
          <Scene data={data} />
        </Center>

        <ContactShadows 
          position={[0, 0, 0]} 
          opacity={0.4} 
          scale={20} 
          blur={2} 
          far={4.5} 
        />
        
        <Grid 
          infiniteGrid 
          fadeDistance={30} 
          cellColor="#334155" 
          sectionColor="#1e293b" 
          sectionSize={5} 
          cellSize={1} 
        />
      </Canvas>
      
      {/* Legend / Overlay */}
      <div className="absolute bottom-4 right-4 z-10 bg-black/40 backdrop-blur-sm p-4 rounded-lg border border-white/5 text-[10px] text-slate-400">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-3 h-3 bg-blue-600 rounded-sm" /> 缺氧池 (Anoxic)
        </div>
        <div className="flex items-center gap-2 mb-2">
          <div className="w-3 h-3 bg-purple-600 rounded-sm" /> 厌氧池 (Anaerobic)
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-cyan-500 rounded-sm" /> 好氧池 (Oxic)
        </div>
      </div>
    </div>
  );
}

function Scene({ data }: { data: ProcessData }) {
  return (
    <group>
      {/* Inlet Section */}
      <group position={[-8, 0, 0]}>
        <TankPipe length={2} rotation={[0, 0, Math.PI / 2]} />
        <FloatingTag title="进水口" status="Normal" value={`${data.inlet.flow} m³/h`} offset={[0, 1.5, 0]} />
      </group>

      {/* Anaerobic Tank */}
      <Tank 
        position={[-5, 0, 0]} 
        color="#7c3aed" 
        title="厌氧池" 
        data={[
          { label: "P-Rel", value: data.anaerobic.phosphorus, unit: "mg/L" },
          { label: "HRT", value: data.anaerobic.anaerobicTime, unit: "h" }
        ]} 
      />

      {/* Connection */}
      <TankPipe position={[-3, 0.5, 0]} length={2} rotation={[0, 0, Math.PI / 2]} />

      {/* Anoxic Tank */}
      <Tank 
        position={[0, 0, 0]} 
        color="#2563eb" 
        title="缺氧池" 
        data={[
          { label: "Nitrate", value: data.anoxic.nitrate, unit: "mg/L" },
          { label: "Rate", value: data.anoxic.denitrificationRate, unit: "%" }
        ]}
      />

      {/* Connection */}
      <TankPipe position={[2, 0.5, 0]} length={2} rotation={[0, 0, Math.PI / 2]} />

      {/* Oxic Tank */}
      <Tank 
        position={[5, 0, 0]} 
        color="#06b6d4" 
        title="好氧池" 
        data={[
          { label: "DO", value: data.oxic.do, unit: "mg/L" },
          { label: "MLSS", value: data.oxic.mlss, unit: "mg/L" }
        ]} 
        isOxic
      />

      {/* Connection */}
      <TankPipe position={[7, 0.5, 0]} length={2} rotation={[0, 0, Math.PI / 2]} />

      {/* Secondary Clarifier (Cylindrical) */}
      <group position={[10, 0, 0]}>
        <mesh receiveShadow castShadow>
          <cylinderGeometry args={[2.5, 2.5, 2, 32]} />
          <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.2} transparent opacity={0.8} />
        </mesh>
        <mesh position={[0, -0.4, 0]}>
          <cylinderGeometry args={[2.4, 2.4, 1.2, 32]} />
          <meshStandardMaterial color="#3b82f6" transparent opacity={0.3} />
        </mesh>
        <FloatingTag title="二沉池" status="Scraping" value={`${data.outlet.cod} COD`} offset={[0, 2, 0]} />
      </group>

      {/* Recycle Pumps Area */}
      <group position={[2, 0, 5]}>
         <PumpUnit position={[-1, 0, 0]} status="Active" color="#2563eb" label="内回流泵 #1" />
         <PumpUnit position={[1, 0, 0]} status="Standby" color="#64748b" label="内回流泵 #2" />
      </group>

      {/* Warning Area (Semi-transparent Red Box like in image) */}
      <mesh position={[5, 1, 0]} scale={[2, 3, 4]}>
        <boxGeometry />
        <meshStandardMaterial color="#ef4444" transparent opacity={0.05} />
      </mesh>
      <group position={[5, 3, 0]}>
        <Html center distanceFactor={15}>
          <div className="bg-red-500/80 text-white px-2 py-0.5 rounded flex items-center gap-1 border border-red-400 whitespace-nowrap">
            <AlertCircle size={10} />
            <span className="text-[10px] font-bold">曝气强度高告警</span>
          </div>
        </Html>
      </group>
    </group>
  );
}

function Tank({ position, color, title, data, isOxic }: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  return (
    <group position={position}>
      {/* Outer Shell */}
      <mesh receiveShadow castShadow ref={meshRef}>
        <boxGeometry args={[4, 2, 4]} />
        <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.4} />
      </mesh>
      
      {/* Liquid Surface */}
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[3.8, 1.2, 3.8]} />
        <meshStandardMaterial color={color} transparent opacity={0.5} metalness={0.3} roughness={0.1} />
      </mesh>

      {/* Bubbles for Oxic */}
      {isOxic && <Bubbles />}

      {/* Title Label */}
      <FloatingTag title={title} status="Online" value={null} offset={[0, 2, 0]} variant="main" />

      {/* Data Labels */}
      <group position={[0, 3, 0]}>
        <Html center distanceFactor={12}>
          <div className="flex flex-col gap-1">
            {data.map((d: any, i: number) => (
              <div key={i} className="bg-slate-900/90 backdrop-blur-md border border-slate-700 px-3 py-1 rounded shadow-xl flex items-center justify-between min-w-[100px]">
                <span className="text-[10px] text-slate-500 font-bold uppercase">{d.label}</span>
                <span className="text-[10px] text-white font-mono font-bold ml-4">{d.value} <span className="text-slate-600 font-normal">{d.unit}</span></span>
              </div>
            ))}
          </div>
        </Html>
      </group>
    </group>
  );
}

function Bubbles() {
  const points = useMemo(() => {
    const p = new Float32Array(30 * 3);
    for (let i = 0; i < 30; i++) {
       p[i*3] = (Math.random() - 0.5) * 3.5;
       p[i*3+1] = Math.random() * 1.5 - 0.5;
       p[i*3+2] = (Math.random() - 0.5) * 3.5;
    }
    return p;
  }, []);

  const ref = useRef<THREE.Points>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y += 0.005;
      if (ref.current.position.y > 0.5) ref.current.position.y = -0.5;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute 
          attach="attributes-position" 
          count={points.length / 3} 
          array={points} 
          itemSize={3} 
        />
      </bufferGeometry>
      <pointsMaterial color="white" size={0.05} transparent opacity={0.6} />
    </points>
  );
}

function FloatingTag({ title, status, value, offset, variant = "default" }: any) {
  return (
    <group position={offset}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <Html center distanceFactor={15}>
          <div className={cn(
            "flex flex-col items-center select-none pointer-events-none",
            variant === 'main' ? "scale-110" : "scale-100"
          )}>
            {/* Connection Line */}
            <div className="w-px h-8 bg-gradient-to-t from-blue-500/50 to-transparent" />
            
            <div className="bg-slate-900/90 backdrop-blur-md border border-blue-500/30 p-2 rounded-lg shadow-2xl flex flex-col gap-1 min-w-[120px]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-white uppercase tracking-wider">{title}</span>
                <div className="flex items-center gap-1">
                  <div className={cn("w-1 h-1 rounded-full", status === 'Online' ? 'bg-emerald-500' : 'bg-amber-500')} />
                  <span className="text-[8px] text-slate-500">{status}</span>
                </div>
              </div>
              
              {value && (
                <div className="flex items-center gap-2 mt-1 py-1 px-2 bg-blue-500/10 rounded border border-blue-500/20">
                  <span className="text-[10px] text-blue-400 font-mono font-bold">{value}</span>
                </div>
              )}

              {/* Decorative corner */}
              <div className="absolute -top-1 -right-1 w-2 h-2 border-t border-r border-blue-500" />
              <div className="absolute -bottom-1 -left-1 w-2 h-2 border-b border-l border-blue-500" />
            </div>
          </div>
        </Html>
      </Float>
    </group>
  );
}

function TankPipe({ position, length, rotation }: any) {
  return (
    <group position={position} rotation={rotation}>
      <mesh receiveShadow castShadow>
        <cylinderGeometry args={[0.2, 0.2, length, 16]} />
        <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
}

function PumpUnit({ position, label, status, color }: any) {
  return (
    <group position={position}>
       <mesh receiveShadow castShadow>
         <boxGeometry args={[0.8, 0.8, 0.8]} />
         <meshStandardMaterial color="#475569" />
       </mesh>
       <mesh position={[0, 0.5, 0]}>
         <cylinderGeometry args={[0.3, 0.3, 0.4, 16]} />
         <meshStandardMaterial color={color} />
       </mesh>
       <Html center position={[0, 1.2, 0]} distanceFactor={10}>
          <div className="flex flex-col items-center">
            <span className="text-[8px] text-slate-500 bg-black/50 px-1 rounded">{label}</span>
            <div className={cn("text-[8px] font-bold mt-0.5", status === 'Active' ? 'text-emerald-500' : 'text-slate-500')}>
              {status}
            </div>
          </div>
       </Html>
    </group>
  );
}
