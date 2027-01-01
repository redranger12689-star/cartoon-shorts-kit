import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {useThree} from "@react-three/fiber";
import * as THREE from "three";
import {useLayoutEffect, useMemo} from "react";
import {WIDTH, HEIGHT, CAMERA} from "./layout";

const mat=(color:string, roughness=0.78)=>new THREE.MeshStandardMaterial({color,roughness});
const addBox=(g:THREE.Group, size:[number,number,number], pos:[number,number,number], material:THREE.Material, bevel=0)=>{
 const geo=bevel?new THREE.BoxGeometry(...size):new THREE.BoxGeometry(...size);
 const m=new THREE.Mesh(geo,material);m.position.set(...pos);m.castShadow=true;m.receiveShadow=true;g.add(m);return m;
};
const cylinder=(g:THREE.Group,r1:number,r2:number,len:number,pos:[number,number,number],rot:[number,number,number],material:THREE.Material,seg=48)=>{
 const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,len,seg),material);m.position.set(...pos);m.rotation.set(...rot);m.castShadow=true;m.receiveShadow=true;g.add(m);return m;
};
function Locomotive(){
 const {scene}=useThree();
 useLayoutEffect(()=>{
  scene.background=new THREE.Color("#9bc9e8");scene.fog=new THREE.Fog("#9bc9e8",22,52);
  const root=new THREE.Group();scene.add(root);
  const iron=mat("#263642"), dark=mat("#17252e"), red=mat("#b83b2e"), brass=mat("#d69a38"), gold=mat("#f1c45a"), boiler=mat("#214f59"), trim=mat("#e4c18a"), wood=mat("#795238"), stone=mat("#626a70"), glass= new THREE.MeshStandardMaterial({color:"#b9e6ef",roughness:.15,metalness:.2,transparent:true,opacity:.45});
  // track bed and rails
  addBox(root,[19,.22,5],[0,-.42,0],stone);
  for(let z of [-.88,.88]) addBox(root,[19,.16,.14],[0,-.25,z],iron);
  for(let x=-8.5;x<=8.5;x+=.8) addBox(root,[.48,.18,2.5],[x,-.34,0],wood);
  // long underframe
  addBox(root,[8.2,.42,1.25],[0,.35,0],dark);
  // boiler barrel, front at x positive
  cylinder(root,1.02,1.02,5.25,[.35,2.02,0],[0,0,Math.PI/2],boiler,64);
  // boiler bands
  for(let x=-1.95;x<=2.35;x+=.85) cylinder(root,1.045,1.045,.09,[x,2.02,0],[0,0,Math.PI/2],brass,64);
  // smokebox front and door
  cylinder(root,.9,.9,.22,[3.05,2.02,0],[0,0,Math.PI/2],dark,64);
  cylinder(root,.72,.72,.045,[3.19,2.02,0],[0,0,Math.PI/2],iron,64);
  cylinder(root,.055,.055,.07,[3.23,2.02,0],[0,0,Math.PI/2],brass,20);
  // chimney, dome, safety valves
  cylinder(root,.22,.31,.82,[2.48,3.05,0],[0,0,0],dark);
  cylinder(root,.34,.27,.14,[2.48,3.48,0],[0,0,0],iron);
  cylinder(root,.31,.31,.45,[.05,3.23,0],[0,0,0],brass);
  cylinder(root,.24,.24,.08,[.05,3.48,0],[0,0,0],gold);
  for(let z of [-.23,.23]) cylinder(root,.075,.075,.42,[-.72,3.08,z],[0,0,0],brass,20);
  // cab, floor and roof
  addBox(root,[1.8,1.9,1.9],[-3.35,1.65,0],red);
  addBox(root,[2.05,.16,2.25],[-3.35,2.67,0],dark);
  addBox(root,[2.25,.16,2.5],[-3.35,2.88,0],iron);
  // cab windows with brass frames
  for(let z of [-.98,.98]){
   addBox(root,[.68,.72,.06],[-3.55,2.12,z],brass);
   addBox(root,[.54,.58,.075],[-3.55,2.12,z*1.035],glass);
  }
  addBox(root,[.18,1.35,.12],[-2.45,1.82,0],dark);
  // firebox glow and grate on visible near side
  addBox(root,[1.0,.86,.12],[-2.22,1.03,.69],dark);
  addBox(root,[.72,.55,.035],[-2.22,1.06,.77],mat("#f06b22"));
  for(let i=0;i<5;i++) cylinder(root,.025,.025,.75,[-2.5+i*.14,.91,.81],[0,0,Math.PI/2],iron,10);
  // wheels, spokes, hubs and connecting rods on both sides
  for(let z of [-.78,.78]){
   for(let x of [-2.55,-.45,1.65]){
    const w=cylinder(root,.78,.78,.16,[x,.15,z],[Math.PI/2,0,0],red,64);
    const rim=new THREE.Mesh(new THREE.TorusGeometry(.7,.07,10,64),brass);rim.position.set(x,.15,z+(z>0?.1:-.1));rim.rotation.y=Math.PI/2;root.add(rim);
    for(let a=0;a<8;a++){const t=a*Math.PI/4;const spoke=addBox(root,[.07,1.22,.08],[x+Math.cos(t)*.34,.15+Math.sin(t)*.34,z+(z>0?.1:-.1)],trim);spoke.rotation.z=t;}
    cylinder(root,.19,.19,.24,[x,.15,z+(z>0?.14:-.14)],[Math.PI/2,0,0],gold,32);
   }
   // connecting and coupling rods
   const rod=addBox(root,[4.15,.14,.12],[-.45,.15,z+(z>0?.17:-.17)],brass);rod.rotation.z=0;
   const piston=cylinder(root,.12,.12,1.55,[2.18,.65,z],[0,0,Math.PI/2],iron,24);
   // steam pipe
   cylinder(root,.09,.09,2.0,[.9,1.55,z*1.05],[0,0,Math.PI/2],brass,20);
  }
  // front cowcatcher and buffers
  const cow=addBox(root,[1.0,.16,1.45],[3.75,.42,0],dark);cow.rotation.z=-.25;
  for(let z of [-.7,.7]) cylinder(root,.13,.13,.28,[3.9,.55,z],[Math.PI/2,0,0],brass,24);
  // rivets along boiler side
  for(let x=-1.8;x<2.5;x+=.32) for(let y of [1.65,2.38]){const r=cylinder(root,.035,.035,.035,[x,y,.98],[Math.PI/2,0,0],gold,10);}
  // platform details, handrails, pipes and lamps
  for(let x of [-2.2,2.9]) cylinder(root,.035,.035,1.0,[x,1.15,.94],[0,0,0],brass,12);
  for(let x=-2.2;x<=2.9;x+=.35) addBox(root,[.025,.025,.025],[x,1.62,.94],gold);
  const lamp=cylinder(root,.16,.16,.22,[3.38,2.68,0],[0,0,0],gold,24);
  // ground scenery
  for(let z of [-3,3]){const hedge=addBox(root,[18,.5,.45],[0,-.05,z],mat("#4f7854"));hedge.rotation.y=.03;}
  const sun=new THREE.DirectionalLight("#ffe4ae",3.1);sun.position.set(-5,10,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);scene.add(sun);
  scene.add(new THREE.HemisphereLight("#d9efff","#7b6049",2.1));
  return ()=>{scene.remove(root);scene.remove(sun);};
 },[scene]);
 return null;
}
export const SteamEngineSet:React.FC=()=>(
 <AbsoluteFill style={{background:"#9bc9e8"}}>
  <ThreeCanvas width={WIDTH} height={HEIGHT} shadows gl={{antialias:true,stencil:false,powerPreference:"high-performance"}} camera={{position:CAMERA.pos,fov:CAMERA.fov,near:.1,far:100}}>
   <Locomotive/>
  </ThreeCanvas>
  <AbsoluteFill style={{background:"radial-gradient(ellipse 85% 75% at 50% 48%, transparent 62%, rgba(25,22,18,.22) 100%)",pointerEvents:"none"}}/>
 </AbsoluteFill>
);
