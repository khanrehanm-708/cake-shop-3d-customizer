import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowLeft, Check, ShoppingBag, Sparkles, Upload } from 'lucide-react';
import { useCart } from '../context/CartContext';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const SIZES = [
  { id: '0.5', name: '0.5 kg', kg: 0.5, price: 600, serves: 'Serves 4-6' },
  { id: '1', name: '1 kg', kg: 1, price: 900, serves: 'Serves 8-10' },
  { id: '1.5', name: '1.5 kg', kg: 1.5, price: 1200, serves: 'Serves 12-15' },
  { id: '2', name: '2 kg', kg: 2, price: 1500, serves: 'Serves 18-20' },
  { id: '3', name: '3 kg', kg: 3, price: 2100, serves: 'Serves 28-30' },
];

const SHAPES = [
  { id: 'round', name: 'Round', price: 0 },
  { id: 'square', name: 'Square', price: 100 },
  { id: 'rectangle', name: 'Rectangle', price: 200 },
  { id: 'heart', name: 'Heart', price: 150 },
];

const TIERS = [
  { id: '1', name: '1 Tier', price: 0, mult: 1 },
  { id: '2', name: '2 Tiers', price: 400, mult: 1.15 },
  { id: '3', name: '3 Tiers', price: 800, mult: 1.32 },
];

const FLAVORS = [
  { id: 'chocolate', name: 'Chocolate', price: 0, color: '#6b382d' },
  { id: 'vanilla', name: 'Vanilla', price: 0, color: '#efd9ae' },
  { id: 'strawberry', name: 'Strawberry', price: 0, color: '#e9a0a8' },
  { id: 'butterscotch', name: 'Butterscotch', price: 50, color: '#c58a43' },
  { id: 'redvelvet', name: 'Red Velvet', price: 100, color: '#9f3438' },
  { id: 'blackforest', name: 'Black Forest', price: 120, color: '#4a2925' },
  { id: 'mango', name: 'Mango', price: 60, color: '#f2c94c' },
  { id: 'blueberry', name: 'Blueberry', price: 70, color: '#6a5acd' },
];

const FROSTINGS = [
  { id: 'buttercream', name: 'Buttercream', price: 0, roughness: 0.48 },
  { id: 'whippedcream', name: 'Whipped Cream', price: 0, roughness: 0.68 },
  { id: 'chocolateganache', name: 'Chocolate Ganache', price: 150, roughness: 0.26 },
  { id: 'fondant', name: 'Fondant', price: 200, roughness: 0.18 },
];

const FROSTING_COLORS = [
  { id: 'pink', name: 'Blush Pink', price: 0, color: '#f8d0d8' },
  { id: 'lavender', name: 'Lavender', price: 0, color: '#e8e0f0' },
  { id: 'white', name: 'Classic White', price: 0, color: '#ffffff' },
  { id: 'gold', name: 'Gold', price: 100, color: '#f0d080' },
  { id: 'peach', name: 'Soft Peach', price: 0, color: '#fcd3c1' },
  { id: 'mint', name: 'Mint Green', price: 50, color: '#c1f0d0' },
];

const DECORATIONS = [
  { id: 'strawberry', name: 'Strawberry', price: 60, kind: 'strawberry' },
  { id: 'blueberry', name: 'Blueberry', price: 50, kind: 'blueberry' },
  { id: 'raspberry', name: 'Raspberry', price: 55, kind: 'raspberry' },
  { id: 'choc-ball', name: 'Chocolate Ball', price: 40, kind: 'chocball' },
  { id: 'choc-curl', name: 'Chocolate Curl', price: 45, kind: 'choccurl' },
  { id: 'choc-heart', name: 'Chocolate Heart', price: 50, kind: 'heart' },
  { id: 'sprinkle', name: 'Sprinkles', price: 35, kind: 'sprinkle' },
  { id: 'cream-swirl', name: 'Cream Swirl', price: 40, kind: 'cream' },
  { id: 'flower', name: 'Flower', price: 55, kind: 'flower' },
  { id: 'candle', name: 'Candle', price: 30, kind: 'candle' },
  { id: 'topper', name: 'Birthday Topper', price: 120, kind: 'topper' },
  { id: 'text-plaque', name: 'Text Plaque', price: 80, kind: 'plaque' },
  { id: 'macaron', name: 'Macaron', price: 50, kind: 'macaron' },
  { id: 'oreo', name: 'Oreo Cookie', price: 45, kind: 'oreo' },
];

function priceFor(selections) {
  let p = 0;
  p += selections.shape?.price || 0;
  p += selections.size?.price || 0;
  p += selections.tiers?.price || 0;
  p += selections.flavor?.price || 0;
  p += selections.frosting?.price || 0;
  p += selections.frostingColor?.price || 0;
  (selections.decorations || []).forEach((d) => { p += d.price || 0; });
  if (selections.message && selections.message.trim()) p += 40;
  if (selections.customTopper) p += 100;
  return p;
}

// ---------- Three.js Cake Preview ----------
function CakePreview({ selections, onUpdateDecoration }) {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const cakeGroupRef = useRef(null);
  const decorationGroupsRef = useRef(new Map());
  const dragRef = useRef(null);
  const [selectedId, setSelectedId] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [view, setView] = useState('front');

  const shapeId = selections.shape?.id || 'round';
  const tierCount = Number(selections.tiers?.id || 1);
  const sizeId = selections.size?.id || '1';
  const frostingColor = selections.frostingColor?.color || '#f8d0d8';
  const frostingRough = selections.frosting?.roughness ?? 0.48;
  const flavorColor = selections.flavor?.color || '#e8c99b';
  const decorations = Array.isArray(selections.decorations) ? selections.decorations : [];

  const sizeScale = useMemo(() => {
    const kg = parseFloat(sizeId);
    if (kg <= 0.5) return 0.85;
    if (kg <= 1) return 1;
    if (kg <= 1.5) return 1.12;
    if (kg <= 2) return 1.25;
    return 1.4;
  }, [sizeId]);

  // init scene
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#fff8f8');
    const camera = new THREE.PerspectiveCamera(34, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(3.6, 3.0, 4.6);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xfff5f4, 0x927d78, 2.1));
    const key = new THREE.DirectionalLight(0xffffff, 3.0);
    key.position.set(4, 7, 5); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); scene.add(key);
    const fill = new THREE.DirectionalLight(0xffd9df, 1.15); fill.position.set(-4, 3, -3); scene.add(fill);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshStandardMaterial({ color: '#fff8f8', roughness: 1 }));
    floor.rotation.x = -Math.PI / 2; floor.position.y = -0.08; floor.receiveShadow = true; scene.add(floor);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; controls.dampingFactor = 0.075;
    controls.minDistance = 2.7; controls.maxDistance = 9;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.target.set(0, 0.72, 0); controls.update();

    sceneRef.current = scene; rendererRef.current = renderer; cameraRef.current = camera; controlsRef.current = controls;
    const animate = () => { renderer.setAnimationLoop(() => { controls.update(); renderer.render(scene, camera); }); };
    animate();
    const resize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth, h = mountRef.current.clientHeight;
      camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h);
    };
    const observer = new ResizeObserver(resize); observer.observe(mount);
    return () => {
      observer.disconnect(); renderer.setAnimationLoop(null); controls.dispose();
      renderer.dispose(); if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement);
      sceneRef.current = null; rendererRef.current = null; cameraRef.current = null; controlsRef.current = null;
    };
  }, []);

  const buildShape = (id, width, depth, height, material) => {
    if (id === 'round') {
      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(width / 2, width / 2, height, 72), material);
      mesh.position.y = height / 2; mesh.castShadow = true; mesh.receiveShadow = true; return mesh;
    }
    const shape = new THREE.Shape();
    if (id === 'heart') {
      const pts = [];
      for (let i = 0; i <= 100; i++) { const t = (Math.PI * 2 * i) / 100; pts.push([16 * Math.pow(Math.sin(t), 3) / 17, (13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t)) / 17]); }
      shape.moveTo(pts[0][0] * width * .48, pts[0][1] * depth * .48);
      pts.slice(1).forEach(([x, y]) => shape.lineTo(x * width * .48, y * depth * .48)); shape.closePath();
    } else {
      const w = width / 2, d = depth / 2, r = Math.min(.12, w * .12, d * .12);
      shape.moveTo(-w + r, -d); shape.lineTo(w - r, -d); shape.quadraticCurveTo(w, -d, w, -d + r);
      shape.lineTo(w, d - r); shape.quadraticCurveTo(w, d, w - r, d); shape.lineTo(-w + r, d);
      shape.quadraticCurveTo(-w, d, -w, d - r); shape.lineTo(-w, -d + r); shape.quadraticCurveTo(-w, -d, -w + r, -d);
    }
    const geo = new THREE.ExtrudeGeometry(shape, { depth: height, bevelEnabled: true, bevelSegments: 4, steps: 1, bevelSize: .03, bevelThickness: .03, curveSegments: 32 });
    geo.rotateX(Math.PI / 2);
    const mesh = new THREE.Mesh(geo, material); mesh.position.y = height; mesh.castShadow = true; mesh.receiveShadow = true; return mesh;
  };

  const makeDecoration = (dec) => {
    const group = new THREE.Group(); group.userData.decorationId = dec.id;
    const chocolate = new THREE.MeshStandardMaterial({ color: '#4b241c', roughness: .28, metalness: .02 });
    const berryRed = new THREE.MeshStandardMaterial({ color: '#d92e46', roughness: .34 });
    const leafMat = new THREE.MeshStandardMaterial({ color: '#3c8248', roughness: .8 });
    const white = new THREE.MeshStandardMaterial({ color: '#fff2e8', roughness: .4 });
    const id = dec.kind || dec.id || '';
    const sphere = (radius, material, x=0, y=0, z=0, sx=1, sy=1, sz=1) => { const m = new THREE.Mesh(new THREE.SphereGeometry(radius, 24, 18), material); m.position.set(x,y,z); m.scale.set(sx,sy,sz); m.castShadow = true; group.add(m); return m; };
    if (id === 'strawberry' || id === 'raspberry') {
      sphere(.13, berryRed, 0, .1, 0, .78, 1.18, .78);
      for (let i=0;i<5;i++) { const leaf = new THREE.Mesh(new THREE.ConeGeometry(.035,.12,6), leafMat); leaf.position.set(Math.cos(i*1.25)*.07,.25,Math.sin(i*1.25)*.07); leaf.rotation.z = -.45; group.add(leaf); }
      const seedMat = new THREE.MeshStandardMaterial({color:'#ffe7a5'});
      for(let i=0;i<7;i++) sphere(.008,seedMat,Math.cos(i*2.4)*.08,.08+(i%3)*.035,Math.sin(i*2.4)*.08);
    } else if (id === 'blueberry') {
      const blue = new THREE.MeshStandardMaterial({color:'#344b91',roughness:.32}); sphere(.12,blue); sphere(.018,new THREE.MeshStandardMaterial({color:'#aab9ec'}),-.035,.08,.075);
    } else if (id === 'flower') {
      const petal = new THREE.MeshStandardMaterial({color:'#f5b6ca',roughness:.5});
      for(let i=0;i<6;i++){const m=sphere(.07,petal,Math.cos(i*Math.PI/3)*.09,.035,Math.sin(i*Math.PI/3)*.09,.7,.45,1.25);m.rotation.y=-i*Math.PI/3;}
      sphere(.045,new THREE.MeshStandardMaterial({color:'#e8b93e'}),0,.07,0);
    } else if (id === 'candle') {
      const candle = new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.34,16), white); candle.position.y=.2; group.add(candle);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(.045,.13,12),new THREE.MeshStandardMaterial({color:'#ff9c31',emissive:'#a84b08',emissiveIntensity:.45})); flame.position.y=.43; group.add(flame);
    } else if (id === 'sprinkle') {
      const colors=['#e34e70','#f2c34a','#55a4bb','#7a64ae','#5e9a6a'];
      for(let i=0;i<16;i++){const m=new THREE.Mesh(new THREE.CapsuleGeometry(.012,.055,3,6),new THREE.MeshStandardMaterial({color:colors[i%colors.length]}));m.position.set(Math.sin(i*12.3)*.12,.025,Math.cos(i*7.7)*.12);m.rotation.y=i*1.71;group.add(m);}
    } else if (id === 'heart' || id === 'topper' || id === 'plaque') {
      const heartShape = new THREE.Shape(); heartShape.moveTo(0,.04); heartShape.bezierCurveTo(-.24,.24,-.36,-.04,0,-.22); heartShape.bezierCurveTo(.36,-.04,.24,.24,0,.04);
      const geo=new THREE.ExtrudeGeometry(heartShape,{depth:.035,bevelEnabled:true,bevelThickness:.01,bevelSize:.01,bevelSegments:2});
      const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:id==='topper'?'#b62f4c':'#6b3527',roughness:.3}));m.position.y=.13;group.add(m);
      if (id === 'topper') {
        const stick = new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,.4,8), new THREE.MeshStandardMaterial({color:'#8b5a2b'})); stick.position.y = -.15; group.add(stick);
      }
    } else if (id === 'choc-curl') {
      const m=new THREE.Mesh(new THREE.TorusGeometry(.13,.035,10,32,Math.PI*1.7),chocolate);m.rotation.x=Math.PI/2; m.position.y=.07;group.add(m);
    } else if (id === 'cream') {
      const mat = new THREE.MeshStandardMaterial({color:frostingColor,roughness:.42});
      const swirl = new THREE.Mesh(new THREE.TorusGeometry(.1,.04,8,24,Math.PI*1.5), mat); swirl.rotation.x = Math.PI/2; swirl.position.y=.08; group.add(swirl);
    } else if (id === 'macaron') {
      const m1 = new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.06,24), new THREE.MeshStandardMaterial({color:'#f5b6ca'})); m1.position.y=.03; group.add(m1);
      const m2 = new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.06,24), new THREE.MeshStandardMaterial({color:'#f5b6ca'})); m2.position.y=.11; group.add(m2);
      const fill = new THREE.Mesh(new THREE.CylinderGeometry(.11,.11,.04,24), new THREE.MeshStandardMaterial({color:'#fff2e8'})); fill.position.y=.07; group.add(fill);
    } else if (id === 'oreo') {
      const c1 = new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.04,24), new THREE.MeshStandardMaterial({color:'#2b1a12'})); c1.position.y=.02; group.add(c1);
      const c2 = new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.04,24), new THREE.MeshStandardMaterial({color:'#2b1a12'})); c2.position.y=.1; group.add(c2);
      const cream = new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.03,24), new THREE.MeshStandardMaterial({color:'#f5f0e6'})); cream.position.y=.06; group.add(cream);
    } else {
      const gold = id === 'chocball' && false;
      const mat = new THREE.MeshStandardMaterial({color:gold?'#b77a25':'#4b241c',metalness:gold?.65:0,roughness:gold?.22:.28});
      sphere(.13,mat,0,.1,0,1,1,1);
    }
    return group;
  };

  // rebuild cake
  useEffect(() => {
    const scene = sceneRef.current; if (!scene) return;
    if (cakeGroupRef.current) { scene.remove(cakeGroupRef.current); cakeGroupRef.current.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material.dispose();}}); cakeGroupRef.current=null; }
    const cake = new THREE.Group();
    const baseWidth = (shapeId === 'rectangle' ? 2.15 : 1.75) * sizeScale;
    const baseDepth = (shapeId === 'rectangle' ? 1.35 : 1.75) * sizeScale;
    const totalHeight = 1.15 * sizeScale * (selections.tiers?.mult || 1);
    const tierCountNum = tierCount;
    const hPerTier = totalHeight / tierCountNum;

    // stand
    const standMat = new THREE.MeshStandardMaterial({color:'#d9c7b8',roughness:.3,metalness:.1});
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(baseWidth*0.62, baseWidth*0.7, 0.06, 48), standMat);
    stand.position.y = -0.03; stand.castShadow=true; stand.receiveShadow=true; cake.add(stand);
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(baseWidth*0.25, baseWidth*0.35, 0.18, 48), standMat);
    pedestal.position.y = -0.12; pedestal.castShadow=true; cake.add(pedestal);

    const frostingMat = new THREE.MeshStandardMaterial({color:frostingColor,roughness:frostingRough,metalness:0});
    const spongeMat = new THREE.MeshStandardMaterial({color:flavorColor,roughness:.75});
    const boardMat = new THREE.MeshStandardMaterial({color:'#fffaf7',roughness:.25});

    for(let i=0;i<tierCountNum;i++){
      const ratio=1-i*.18; const width=baseWidth*ratio; const depth=baseDepth*ratio; const h=hPerTier;
      const yBase = i*hPerTier + (i>0?0.02:0);
      const body=buildShape(shapeId,width,depth,h,frostingMat); body.position.y=yBase + (shapeId==='round'?h/2:h); cake.add(body);
      const filling=buildShape(shapeId,width*.985,depth*.985,.055,spongeMat); filling.position.y=yBase + (shapeId==='round'?h*0.16:0.16); cake.add(filling);
      const top=buildShape(shapeId,width*.99,depth*.99,.025,frostingMat); top.position.y=yBase + (shapeId==='round'?h-.0125:h-0.01); cake.add(top);
      // piping pearls
      const count=shapeId==='round'?36:28;
      for(let k=0;k<count;k++){
        const angle=(k/count)*Math.PI*2; const x=Math.cos(angle)*width*.47; const z=Math.sin(angle)*depth*.47;
        const pearl=new THREE.Mesh(new THREE.SphereGeometry(.035,12,10),new THREE.MeshStandardMaterial({color:frostingColor,roughness:.42}));
        pearl.position.set(x, yBase + h - .02, z); pearl.scale.set(1,.65,1); pearl.castShadow=true; cake.add(pearl);
      }
      // drip (ganache) on top tier
      if (i === tierCountNum-1 && selections.frosting?.id === 'chocolateganache') {
        for(let d=0; d<14; d++){
          const ang = (d/14)*Math.PI*2;
          const r = (shapeId==='round'?width/2:Math.min(width,depth)/2)*0.95;
          const drip = new THREE.Mesh(new THREE.CylinderGeometry(.025,.015, 0.18+Math.random()*0.12, 10), new THREE.MeshStandardMaterial({color:'#3a1f18',roughness:.3}));
          drip.position.set(Math.cos(ang)*r, yBase + h - .05, Math.sin(ang)*r);
          drip.castShadow=true; cake.add(drip);
        }
      }
    }
    const boardTop=buildShape(shapeId,baseWidth*1.16,baseDepth*1.16,.035,boardMat);boardTop.position.y=0.075;cake.add(boardTop);

    scene.add(cake); cakeGroupRef.current=cake;
    const topY = totalHeight + 0.08;

    // decorations
    const groups=new Map();
    decorations.forEach((dec,index)=>{
      const group=makeDecoration(dec);
      const x=((dec.x??50)-50)/50*(baseWidth*.37);
      const z=((dec.y??50)-50)/50*(baseDepth*.37);
      group.position.set(x,topY+.035,z);
      group.rotation.y=THREE.MathUtils.degToRad(dec.rotation||0);
      const sc=Math.max(.45,Math.min(1.6,(dec.scale||.5)*1.4));
      group.scale.setScalar(sc);
      group.traverse(o=>{if(o.isMesh){o.userData.decorationId=dec.id;o.castShadow=true;}});
      scene.add(group);groups.set(dec.id,group);
    });
    decorationGroupsRef.current=groups;

    if(selections.message){
      const canvas=document.createElement('canvas');canvas.width=512;canvas.height=128;const c=canvas.getContext('2d');c.fillStyle='#fff7ed';c.strokeStyle='#b98562';c.lineWidth=6;c.roundRect(8,8,496,112,24);c.fill();c.stroke();c.fillStyle='#654333';c.font='italic 42px Georgia';c.textAlign='center';c.fillText(selections.message.slice(0,24),256,80);
      const tex=new THREE.CanvasTexture(canvas);const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true}));sprite.scale.set(.95,.24,1);sprite.position.set(0,topY+.13,0);scene.add(sprite);cake.userData.messageSprite=sprite;
    }
    return () => {
      scene.remove(cake);
      if(cake.userData.messageSprite){scene.remove(cake.userData.messageSprite);cake.userData.messageSprite.material.map?.dispose();cake.userData.messageSprite.material.dispose();}
      groups.forEach(g=>{scene.remove(g);g.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose();});});
    };
  }, [shapeId,tierCount,sizeId,frostingColor,flavorColor,selections.frosting?.id,selections.message,decorations,selections.tiers?.mult]);

  // drag handlers
  useEffect(() => {
    const renderer=rendererRef.current,camera=cameraRef.current,controls=controlsRef.current,mount=mountRef.current;
    if(!renderer||!camera||!controls||!mount)return;
    const raycaster=new THREE.Raycaster();const pointer=new THREE.Vector2();
    const sizeScaleLocal = sizeScale;
    const baseWidth = (shapeId === 'rectangle' ? 2.15 : 1.75) * sizeScaleLocal;
    const baseDepth = (shapeId === 'rectangle' ? 1.35 : 1.75) * sizeScaleLocal;
    const topY = 1.15 * sizeScaleLocal * (selections.tiers?.mult || 1) + 0.08;
    const plane=new THREE.Plane(new THREE.Vector3(0,1,0),-(topY+.04));
    const pointFromEvent=(e)=>{const rect=renderer.domElement.getBoundingClientRect();pointer.x=((e.clientX-rect.left)/rect.width)*2-1;pointer.y=-((e.clientY-rect.top)/rect.height)*2+1;raycaster.setFromCamera(pointer,camera);return raycaster;};
    const down=(e)=>{const ray=pointFromEvent(e);const hits=ray.intersectObjects([...decorationGroupsRef.current.values()].flatMap(g=>g.children),true);if(!hits.length)return;let obj=hits[0].object;while(obj&&!obj.userData.decorationId)obj=obj.parent;if(!obj)return;const id=obj.userData.decorationId;const group=decorationGroupsRef.current.get(id);if(!group)return;setSelectedId(id);controls.enabled=false;dragRef.current={id,group};e.preventDefault();};
    const move=(e)=>{if(!dragRef.current)return;const ray=pointFromEvent(e);const point=new THREE.Vector3();if(ray.ray.intersectPlane(plane,point)){const maxX=shapeId==='rectangle'?.9:.72,maxZ=shapeId==='rectangle'?.53:.72;dragRef.current.group.position.x=THREE.MathUtils.clamp(point.x,-maxX,maxX);dragRef.current.group.position.z=THREE.MathUtils.clamp(point.z,-maxZ,maxZ);}};
    const up=()=>{if(!dragRef.current)return;const {id,group}=dragRef.current;const x=50+(group.position.x/(baseWidth*.37))*50;const y=50+(group.position.z/(baseDepth*.37))*50;onUpdateDecoration(id,{x:THREE.MathUtils.clamp(x,8,92),y:THREE.MathUtils.clamp(y,8,92)});dragRef.current=null;controls.enabled=true;};
    const el=renderer.domElement;el.addEventListener('pointerdown',down);el.addEventListener('pointermove',move);window.addEventListener('pointerup',up);
    return()=>{el.removeEventListener('pointerdown',down);el.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);};
  }, [shapeId,sizeId,selections.tiers?.mult,onUpdateDecoration,sizeScale]);

  useEffect(()=>{if(controlsRef.current){const distance=5.6/zoom;const direction=cameraRef.current.position.clone().sub(controlsRef.current.target).normalize();cameraRef.current.position.copy(controlsRef.current.target).add(direction.multiplyScalar(distance));controlsRef.current.update();}},[zoom]);

  const applyView = (v) => {
    setView(v);
    const c = cameraRef.current, ctrl = controlsRef.current;
    if (!c || !ctrl) return;
    const target = new THREE.Vector3(0, 0.72, 0);
    const dist = 5.6 / zoom;
    let pos;
    if (v === 'front') pos = new THREE.Vector3(0, 2.6, dist);
    else if (v === 'side') pos = new THREE.Vector3(dist, 2.6, 0);
    else if (v === 'top') pos = new THREE.Vector3(0, dist + 1, 0.01);
    else pos = new THREE.Vector3(3.6, 3.0, 4.6);
    c.position.copy(pos); ctrl.target.copy(target); ctrl.update();
  };

  const rotateSelected=(delta)=>{if(!selectedId)return;const dec=decorations.find(d=>d.id===selectedId);if(dec)onUpdateDecoration(selectedId,{rotation:((dec.rotation||0)+delta+360)%360});};
  const scaleSelected=(delta)=>{if(!selectedId)return;const dec=decorations.find(d=>d.id===selectedId);if(dec)onUpdateDecoration(selectedId,{scale:Math.max(.2,Math.min(1.3,(dec.scale||.5)+delta))});};
  const removeSelected=()=>{if(selectedId){onUpdateDecoration(selectedId,{remove:true});setSelectedId(null);}};
  const duplicateSelected=()=>{if(!selectedId)return;const dec=decorations.find(d=>d.id===selectedId);if(dec){onUpdateDecoration('__add__', { ...dec, id: undefined });}};

  return (
    <div className="w-full">
      <div className="relative overflow-hidden rounded-2xl border border-rose-100 shadow-inner bg-[#fff8f8]">
        <div ref={mountRef} className="w-full h-[420px] sm:h-[500px] touch-none" aria-label="Interactive 3D cake simulator." />
        <div className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-600 shadow pointer-events-none">Drag to rotate · Drag decorations to place</div>
        <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-xl bg-white/95 p-1.5 shadow-lg border border-rose-100 flex-wrap">
          <button type="button" onClick={()=>setZoom(z=>Math.max(.7,z-.1))} className="w-8 h-8 rounded-lg hover:bg-rose-50" aria-label="Zoom out">−</button>
          <span className="text-xs text-slate-500 w-10 text-center">{Math.round(zoom*100)}%</span>
          <button type="button" onClick={()=>setZoom(z=>Math.min(1.4,z+.1))} className="w-8 h-8 rounded-lg hover:bg-rose-50" aria-label="Zoom in">+</button>
          <button type="button" onClick={()=>{setZoom(1);applyView('front');}} className="px-2 h-8 rounded-lg text-xs hover:bg-rose-50">Reset</button>
        </div>
        <div className="absolute top-3 right-3 flex gap-1">
          {['front','side','top'].map(v=>(
            <button key={v} type="button" onClick={()=>applyView(v)} className={`px-2 py-1 rounded-lg text-xs font-medium shadow ${view===v?'bg-brand-500 text-white':'bg-white/90 text-slate-600 hover:bg-white'}`}>{v}</button>
          ))}
        </div>
      </div>
      {selectedId&&<div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl bg-white p-3 border border-rose-100 shadow-sm"><span className="mr-auto text-sm font-medium text-slate-700">Selected decoration</span><button type="button" onClick={()=>rotateSelected(-15)} className="px-3 py-2 rounded-lg border text-sm">Rotate −</button><button type="button" onClick={()=>rotateSelected(15)} className="px-3 py-2 rounded-lg border text-sm">Rotate +</button><button type="button" onClick={()=>scaleSelected(-.1)} className="px-3 py-2 rounded-lg border text-sm">Smaller</button><button type="button" onClick={()=>scaleSelected(.1)} className="px-3 py-2 rounded-lg border text-sm">Larger</button><button type="button" onClick={duplicateSelected} className="px-3 py-2 rounded-lg border text-sm">Duplicate</button><button type="button" onClick={removeSelected} className="px-3 py-2 rounded-lg bg-red-50 text-red-600 text-sm">Remove</button></div>}
      <p className="mt-2 text-xs text-slate-500">Use your mouse or touch to rotate the cake. Drag a decoration to move it on the cake; select it to resize, rotate or remove.</p>
    </div>
  );
}

// ---------- Main Builder ----------
export default function CustomCakeBuilder() {
  const [mode, setMode] = useState('build'); // build | upload
  const [options] = useState({
    shapes: SHAPES, sizes: SIZES, tiers: TIERS, flavors: FLAVORS, frostings: FROSTINGS, frostingColors: FROSTING_COLORS, decorationsList: DECORATIONS,
  });
  const [selections, setSelections] = useState({
    shape: SHAPES[0],
    size: SIZES[1],
    tiers: TIERS[0],
    flavor: FLAVORS[2],
    frosting: FROSTINGS[0],
    frostingColor: FROSTING_COLORS[0],
    decorations: [],
    message: '',
    customTopper: false,
  });
  const [customColor, setCustomColor] = useState('#f8d0d8');
  const [history, setHistory] = useState([[]]);
  const [histIdx, setHistIdx] = useState(0);
  const [currentStep, setCurrentStep] = useState(1);
  const [showReview, setShowReview] = useState(false);
  const { addToCart } = useCart();

  // upload state
  const [refImage, setRefImage] = useState(null);
  const [refError, setRefError] = useState('');
  const [uploadForm, setUploadForm] = useState({
    name: '', weight: '1 kg', shape: 'Round', flavor: 'Strawberry', frosting: 'Buttercream', color: '#f8d0d8',
    decorations: '', message: '', servings: '10', deliveryDate: '', instructions: '', contact: '',
  });

  const totalPrice = useMemo(() => priceFor(selections), [selections]);

  const pushHistory = useCallback((decs) => {
    setHistory((prev) => {
      const sliced = prev.slice(0, histIdx + 1);
      return [...sliced, decs];
    });
    setHistIdx((i) => i + 1);
  }, [histIdx]);

  const undo = () => {
    if (histIdx <= 0) return;
    setHistIdx(histIdx - 1);
    setSelections((s) => ({ ...s, decorations: history[histIdx - 1] }));
  };
  const redo = () => {
    if (histIdx >= history.length - 1) return;
    setHistIdx(histIdx + 1);
    setSelections((s) => ({ ...s, decorations: history[histIdx + 1] }));
  };

  const selectOption = (category, option) => {
    setSelections((prev) => ({ ...prev, [category]: option }));
  };

  const toggleDecoration = (decoration) => {
    setSelections((prev) => {
      const exists = prev.decorations.find((d) => d.sourceId === decoration.id);
      let updated;
      if (exists) {
        updated = prev.decorations.filter((d) => d.sourceId !== decoration.id);
      } else {
        const slot = prev.decorations.length;
        const instanceId = `${decoration.id}-${Date.now()}-${slot}`;
        updated = [...prev.decorations, {
          ...decoration,
          sourceId: decoration.id,
          id: instanceId,
          price: decoration.price,
          x: [32, 50, 68, 38, 62][slot % 5],
          y: slot < 3 ? 43 : 61,
          scale: 0.5,
          rotation: 0,
        }];
      }
      pushHistory(updated);
      return { ...prev, decorations: updated };
    });
  };

  const handleUpdateDecoration = useCallback((id, update) => {
    setSelections((prev) => {
      if (id === '__add__') return prev;
      if (update.remove) {
        const updated = prev.decorations.filter((d) => d.id !== id);
        pushHistory(updated);
        return { ...prev, decorations: updated };
      }
      const decorations = [...prev.decorations];
      const index = decorations.findIndex((d) => d.id === id);
      if (index === -1) return prev;
      decorations[index] = { ...decorations[index], ...update };
      pushHistory(decorations);
      return { ...prev, decorations };
    });
  }, [pushHistory]);

  const handleFile = (file) => {
    setRefError('');
    if (!file) return;
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) { setRefError('Invalid file type. Please upload JPG, PNG or WEBP.'); return; }
    if (file.size > 5 * 1024 * 1024) { setRefError('File too large. Max 5MB.'); return; }
    const reader = new FileReader();
    reader.onload = (e) => setRefImage(e.target.result);
    reader.onerror = () => setRefError('Failed to read file.');
    reader.readAsDataURL(file);
  };

  const handleAddToCart = () => {
    const customizationDetails = {
      shape: selections.shape?.name,
      size: selections.size?.name,
      tiers: selections.tiers?.name,
      flavor: selections.flavor?.name,
      frosting: selections.frosting?.name,
      frostingColor: selections.frostingColor?.name || customColor,
      decorations: selections.decorations.map((d) => d.name).join(', '),
      message: selections.message || 'No message',
    };
    addToCart({
      id: `custom-${Date.now()}`,
      name: `Custom ${selections.shape?.name || 'Round'} Cake (${selections.size?.name})`,
      description: `Custom cake with ${selections.flavor?.name} flavor, ${selections.frosting?.name} frosting`,
      price: totalPrice,
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80',
      isCustom: true,
      customization: customizationDetails,
    });
  };

  const handleUploadSubmit = (e) => {
    e.preventDefault();
    if (!refImage) { setRefError('Please upload a reference image first.'); return; }
    addToCart({
      id: `custom-ref-${Date.now()}`,
      name: `Custom Cake (Reference): ${uploadForm.name || 'Untitled'}`,
      description: `Reference design order. ${uploadForm.flavor} / ${uploadForm.frosting} / ${uploadForm.weight}`,
      price: 0,
      image: refImage,
      isCustom: true,
      customization: { ...uploadForm, referenceImage: refImage },
    });
    alert('Reference design added to cart!');
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-xl mb-4">Select Cake Shape</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {options.shapes.map((shape) => (
                  <button key={shape.id} onClick={() => selectOption('shape', shape)}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${selections.shape?.id === shape.id ? 'border-brand-500 bg-brand-50 shadow-md ring-2 ring-brand-300/50' : 'border-slate-200 bg-white hover:border-brand-300'}`}>
                    <span className="font-medium text-slate-900 text-sm">{shape.name}</span>
                    {shape.price > 0 && <span className="text-brand-600 font-semibold text-sm ml-2">+₹{shape.price}</span>}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-display text-xl mb-4">Select Cake Size (kg)</h3>
              <div className="grid md:grid-cols-3 gap-4">
                {options.sizes.map((size) => (
                  <button key={size.id} onClick={() => selectOption('size', size)}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${selections.size?.id === size.id ? 'border-brand-500 bg-brand-50 shadow-md ring-2 ring-brand-300/50' : 'border-slate-200 bg-white hover:border-brand-300'}`}>
                    <span className="font-medium text-slate-900 text-sm">{size.name}</span>
                    <p className="text-xs text-slate-500">{size.serves}</p>
                    <span className="text-brand-600 font-semibold text-sm">+₹{size.price}</span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-display text-xl mb-4">Select Number of Tiers</h3>
              <div className="grid md:grid-cols-3 gap-4">
                {options.tiers.map((tier) => (
                  <button key={tier.id} onClick={() => selectOption('tiers', tier)}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${selections.tiers?.id === tier.id ? 'border-brand-500 bg-brand-50 shadow-md ring-2 ring-brand-300/50' : 'border-slate-200 bg-white hover:border-brand-300'}`}>
                    <span className="font-medium text-slate-900 text-sm">{tier.name}</span>
                    {tier.price > 0 && <span className="text-brand-600 font-semibold text-sm ml-2">+₹{tier.price}</span>}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-xl mb-4">Select Flavor</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {options.flavors.map((flavor) => (
                  <button key={flavor.id} onClick={() => selectOption('flavor', flavor)}
                    className={`p-3 rounded-xl border-2 text-left flex items-center gap-3 transition-all ${selections.flavor?.id === flavor.id ? 'border-brand-500 bg-brand-50 shadow-md ring-2 ring-brand-300/50' : 'border-slate-200 bg-white hover:border-brand-300'}`}>
                    <div className="w-6 h-6 rounded-full border" style={{ backgroundColor: flavor.color }} />
                    <span className="font-medium text-slate-900 text-sm flex-1">{flavor.name}</span>
                    {flavor.price > 0 && <span className="text-brand-600 font-semibold text-sm">+₹{flavor.price}</span>}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-display text-xl mb-4">Select Frosting Type</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {options.frostings.map((f) => (
                  <button key={f.id} onClick={() => selectOption('frosting', f)}
                    className={`p-3 rounded-xl border-2 text-left transition-all ${selections.frosting?.id === f.id ? 'border-brand-500 bg-brand-50 shadow-md ring-2 ring-brand-300/50' : 'border-slate-200 bg-white hover:border-brand-300'}`}>
                    <span className="font-medium text-slate-900 text-sm">{f.name}</span>
                    {f.price > 0 && <span className="text-brand-600 font-semibold text-sm ml-2">+₹{f.price}</span>}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-display text-xl mb-4">Frosting Color</h3>
              <div className="flex flex-wrap gap-3 mb-3">
                {options.frostingColors.map((color) => (
                  <button key={color.id} onClick={() => selectOption('frostingColor', color)}
                    className={`w-10 h-10 rounded-full border-2 transition-all ${selections.frostingColor?.id === color.id ? 'border-brand-500 scale-110 ring-2 ring-brand-300' : 'border-slate-300'}`}
                    style={{ backgroundColor: color.color }} title={color.name} />
                ))}
                <label className="w-10 h-10 rounded-full border-2 border-slate-300 cursor-pointer overflow-hidden" title="Custom color">
                  <input type="color" value={customColor} onChange={(e) => { setCustomColor(e.target.value); setSelections((s) => ({ ...s, frostingColor: { id: 'custom', name: 'Custom', price: 50, color: e.target.value } })); }} className="opacity-0 w-full h-full cursor-pointer" />
                  <div className="w-full h-full" style={{ background: 'conic-gradient(red,yellow,lime,cyan,blue,magenta,red)' }} />
                </label>
              </div>
              <p className="text-xs text-slate-500">Selected: {selections.frostingColor?.name} {selections.frostingColor?.price > 0 && `(+₹${selections.frostingColor.price})`}</p>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-xl mb-2">Add Decorations & Toppings</h3>
              <p className="text-sm text-slate-500 mb-4">Add as many toppings as you like, then drag each one directly on the cake preview to position it.</p>
              <div className="grid md:grid-cols-2 gap-4">
                {options.decorationsList.map((decoration) => {
                  const isSelected = selections.decorations.some((d) => d.sourceId === decoration.id);
                  return (
                    <button key={decoration.id} onClick={() => toggleDecoration(decoration)}
                      className={`p-3 rounded-xl border-2 flex items-center justify-between transition-all ${isSelected ? 'border-brand-500 bg-brand-50 shadow-md ring-2 ring-brand-300/50' : 'border-slate-200 bg-white hover:border-brand-300'}`}>
                      <span className="font-medium text-slate-900 text-sm">{decoration.name}</span>
                      <span className="text-brand-600 font-semibold text-sm">+₹{decoration.price}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={undo} disabled={histIdx <= 0} className="px-3 py-2 rounded-lg border text-sm disabled:opacity-40">Undo</button>
              <button onClick={redo} disabled={histIdx >= history.length - 1} className="px-3 py-2 rounded-lg border text-sm disabled:opacity-40">Redo</button>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-xl mb-4">Add a Custom Message</h3>
              <textarea value={selections.message} onChange={(e) => setSelections({ ...selections, message: e.target.value })} placeholder="e.g. Happy 30th Birthday Priya!" maxLength={40} className="w-full p-4 rounded-xl border-2 border-slate-200 focus:border-brand-500 outline-none resize-none" rows={3} />
              <p className="text-sm text-slate-500 mt-2">{selections.message.length}/40 characters</p>
            </div>
            <div className="bg-brand-50 rounded-xl p-4">
              <h4 className="font-medium text-slate-900 mb-2">Preview Summary</h4>
              <p className="text-sm text-slate-600">Shape: {selections.shape?.name}, Size: {selections.size?.name}, Tiers: {selections.tiers?.name}, Flavor: {selections.flavor?.name}</p>
            </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="pt-24 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center mb-8">
          <h1 className="font-display text-4xl md:text-5xl text-slate-900 mb-4">Build Your Custom <span className="text-brand-600">Masterpiece</span></h1>
          <p className="text-slate-600 text-lg">Interactive live preview with real-time geometry, tiers, and pricing</p>
        </motion.div>

        {/* Mode toggle */}
        <div className="flex justify-center gap-3 mb-8">
          <button onClick={() => setMode('build')} className={`px-5 py-2.5 rounded-xl font-medium ${mode === 'build' ? 'bg-brand-600 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>Build Your Own Cake</button>
          <button onClick={() => setMode('upload')} className={`px-5 py-2.5 rounded-xl font-medium ${mode === 'upload' ? 'bg-brand-600 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>Upload Your Cake Design</button>
        </div>

        {mode === 'upload' ? (
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-50 space-y-4">
              <h3 className="font-display text-xl">Upload Reference Image</h3>
              <div onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); handleFile(e.dataTransfer.files?.[0]); }}
                className="border-2 border-dashed border-rose-200 rounded-xl p-8 text-center cursor-pointer hover:border-brand-400"
                onClick={() => document.getElementById('refFile').click()}>
                <input id="refFile" type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => handleFile(e.target.files?.[0])} />
                {refImage ? <img src={refImage} alt="reference" className="max-h-64 mx-auto rounded-lg" /> : <div><Upload className="mx-auto mb-2 text-brand-500" /><p className="text-slate-600">Drag & drop or click to browse (JPG/PNG/WEBP, max 5MB)</p></div>}
              </div>
              {refError && <p className="text-red-600 text-sm">{refError}</p>}
              {refImage && <button onClick={() => setRefImage(null)} className="text-sm text-red-600">Remove image</button>}
            </div>
            <form onSubmit={handleUploadSubmit} className="bg-white rounded-2xl p-6 shadow-sm border border-brand-50 space-y-3">
              <h3 className="font-display text-xl">Customization Details</h3>
              <input className="w-full p-2 border rounded-lg" placeholder="Cake name / occasion" value={uploadForm.name} onChange={(e) => setUploadForm({ ...uploadForm, name: e.target.value })} required />
              <div className="grid grid-cols-2 gap-3">
                <select className="p-2 border rounded-lg" value={uploadForm.weight} onChange={(e) => setUploadForm({ ...uploadForm, weight: e.target.value })}>{SIZES.map(s => <option key={s.id}>{s.name}</option>)}</select>
                <select className="p-2 border rounded-lg" value={uploadForm.shape} onChange={(e) => setUploadForm({ ...uploadForm, shape: e.target.value })}>{SHAPES.map(s => <option key={s.id}>{s.name}</option>)}</select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select className="p-2 border rounded-lg" value={uploadForm.flavor} onChange={(e) => setUploadForm({ ...uploadForm, flavor: e.target.value })}>{FLAVORS.map(f => <option key={f.id}>{f.name}</option>)}</select>
                <select className="p-2 border rounded-lg" value={uploadForm.frosting} onChange={(e) => setUploadForm({ ...uploadForm, frosting: e.target.value })}>{FROSTINGS.map(f => <option key={f.id}>{f.name}</option>)}</select>
              </div>
              <input type="color" value={uploadForm.color} onChange={(e) => setUploadForm({ ...uploadForm, color: e.target.value })} />
              <input className="w-full p-2 border rounded-lg" placeholder="Required decorations" value={uploadForm.decorations} onChange={(e) => setUploadForm({ ...uploadForm, decorations: e.target.value })} />
              <input className="w-full p-2 border rounded-lg" placeholder="Custom message on cake" value={uploadForm.message} onChange={(e) => setUploadForm({ ...uploadForm, message: e.target.value })} />
              <div className="grid grid-cols-2 gap-3">
                <input className="p-2 border rounded-lg" placeholder="Servings" value={uploadForm.servings} onChange={(e) => setUploadForm({ ...uploadForm, servings: e.target.value })} />
                <input type="date" className="p-2 border rounded-lg" value={uploadForm.deliveryDate} onChange={(e) => setUploadForm({ ...uploadForm, deliveryDate: e.target.value })} />
              </div>
              <textarea className="w-full p-2 border rounded-lg" placeholder="Additional instructions" value={uploadForm.instructions} onChange={(e) => setUploadForm({ ...uploadForm, instructions: e.target.value })} rows={3} />
              <input className="w-full p-2 border rounded-lg" placeholder="Customer contact details" value={uploadForm.contact} onChange={(e) => setUploadForm({ ...uploadForm, contact: e.target.value })} />
              <button type="submit" className="w-full bg-brand-600 text-white py-3 rounded-xl font-medium hover:bg-brand-700">Add Reference Design to Cart</button>
            </form>
          </div>
        ) : (
          <>
            {/* Progress Steps */}
            <div className="flex justify-center mb-8">
              <div className="flex items-center gap-4">
                {[{id:1,name:'Shape & Size'},{id:2,name:'Flavor & Frosting'},{id:3,name:'Decorations'},{id:4,name:'Message & Review'}].map((step, i, arr) => (
                  <React.Fragment key={step.id}>
                    <motion.div className={`flex items-center gap-2 ${currentStep >= step.id ? 'text-brand-600' : 'text-slate-400'}`} animate={{ scale: currentStep === step.id ? 1.05 : 1 }}>
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-medium ${currentStep >= step.id ? 'bg-brand-500 text-white shadow-md' : 'bg-slate-200 text-slate-600'}`}>
                        {currentStep > step.id ? <Check className="w-5 h-5" /> : step.id}
                      </div>
                      <span className="hidden md:block text-sm font-medium">{step.name}</span>
                    </motion.div>
                    {i < arr.length - 1 && <div className={`w-10 md:w-16 h-1 rounded ${currentStep > step.id ? 'bg-brand-500' : 'bg-slate-200'}`} />}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 items-start">
              <motion.div key={currentStep} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }} className="bg-white rounded-2xl p-6 shadow-sm border border-brand-50">
                {renderStep()}
                <div className="flex gap-3 mt-8 pt-6 border-t border-slate-100">
                  {currentStep > 1 && (
                    <button type="button" onClick={() => setCurrentStep(currentStep - 1)} className="px-6 py-3 rounded-xl border-2 border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition flex items-center gap-2">
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                  )}
                  <button type="button" onClick={() => { if (currentStep < 4) setCurrentStep(currentStep + 1); else setShowReview(true); }} className="flex-1 px-6 py-3 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 transition flex items-center justify-center gap-2 shadow-lg shadow-brand-500/20">
                    {currentStep === 4 ? 'Review & Confirm' : 'Continue'} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>

              <div className="space-y-6 sticky top-28">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-50">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-display text-xl text-slate-900 flex items-center gap-2"><Sparkles className="w-5 h-5 text-brand-500" /> Live Cake Preview</h3>
                    <span className="text-xs px-3 py-1 rounded-full bg-brand-50 text-brand-700 font-medium">{selections.shape?.name} • {selections.tiers?.name}</span>
                  </div>
                  <div className="bg-gradient-to-br from-brand-50/50 via-white to-brand-100/50 rounded-2xl p-6 border border-brand-100 flex items-center justify-center">
                    <CakePreview selections={selections} onUpdateDecoration={handleUpdateDecoration} />
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-50">
                  <h3 className="font-display text-xl mb-4 text-slate-900">Price Breakdown</h3>
                  <div className="space-y-2.5 text-sm">
                    <div className="flex justify-between"><span className="text-slate-600">Shape ({selections.shape?.name})</span><span className="font-medium">₹{selections.shape?.price || 0}</span></div>
                    <div className="flex justify-between"><span className="text-slate-600">Size ({selections.size?.name})</span><span className="font-medium">₹{selections.size?.price || 0}</span></div>
                    {selections.tiers?.price > 0 && <div className="flex justify-between"><span className="text-slate-600">Tiers ({selections.tiers?.name})</span><span className="font-medium">+₹{selections.tiers.price}</span></div>}
                    {selections.flavor?.price > 0 && <div className="flex justify-between"><span className="text-slate-600">Flavor ({selections.flavor?.name})</span><span className="font-medium">+₹{selections.flavor.price}</span></div>}
                    {selections.frosting?.price > 0 && <div className="flex justify-between"><span className="text-slate-600">Frosting ({selections.frosting?.name})</span><span className="font-medium">+₹{selections.frosting.price}</span></div>}
                    {selections.frostingColor?.price > 0 && <div className="flex justify-between"><span className="text-slate-600">Frosting Color</span><span className="font-medium">+₹{selections.frostingColor.price}</span></div>}
                    {selections.decorations.map((d) => (<div key={d.id} className="flex justify-between"><span className="text-slate-600">{d.name}</span><span className="font-medium">+₹{d.price}</span></div>))}
                    {selections.message && selections.message.trim() && <div className="flex justify-between"><span className="text-slate-600">Custom Message</span><span className="font-medium">+₹40</span></div>}
                    <div className="border-t border-slate-200 pt-3 flex justify-between items-center">
                      <span className="font-semibold text-slate-900 text-base">Total Price</span>
                      <motion.span key={totalPrice} initial={{ scale: 1.15, opacity: 0.6 }} animate={{ scale: 1, opacity: 1 }} className="text-2xl font-bold text-brand-600">₹{totalPrice}</motion.span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        <AnimatePresence>
          {showReview && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowReview(false)}>
              <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl border border-brand-100" onClick={(e) => e.stopPropagation()}>
                <div className="text-center mb-6">
                  <div className="w-16 h-16 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center mx-auto mb-3 text-2xl">🎂</div>
                  <h3 className="font-display text-2xl text-slate-900">Review Your Custom Cake</h3>
                  <p className="text-sm text-slate-500">Handcrafted just for your celebration</p>
                </div>
                <div className="space-y-3 mb-6 bg-slate-50 p-4 rounded-2xl text-sm">
                  <div className="flex justify-between"><span className="text-slate-600">Shape</span><span className="font-medium text-slate-900">{selections.shape?.name}</span></div>
                  <div className="flex justify-between"><span className="text-slate-600">Size & Tiers</span><span className="font-medium text-slate-900">{selections.size?.name} • {selections.tiers?.name}</span></div>
                  <div className="flex justify-between"><span className="text-slate-600">Flavor</span><span className="font-medium text-slate-900">{selections.flavor?.name}</span></div>
                  <div className="flex justify-between"><span className="text-slate-600">Frosting</span><span className="font-medium text-slate-900">{selections.frosting?.name} ({selections.frostingColor?.name})</span></div>
                  <div className="flex justify-between"><span className="text-slate-600">Decorations</span><span className="font-medium text-slate-900">{selections.decorations.map(d => d.name).join(', ') || 'None'}</span></div>
                  {selections.message && <div className="flex justify-between"><span className="text-slate-600">Message</span><span className="font-medium text-brand-700">"{selections.message}"</span></div>}
                  <div className="border-t border-slate-200 pt-3 flex justify-between items-center"><span className="font-semibold text-slate-900">Total</span><span className="text-xl font-bold text-brand-600">₹{totalPrice}</span></div>
                </div>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setShowReview(false)} className="flex-1 px-5 py-3 rounded-xl border-2 border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition">Edit Selections</button>
                  <button type="button" onClick={() => { handleAddToCart(); setShowReview(false); alert('Custom cake successfully added to cart!'); }} className="flex-1 px-5 py-3 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 transition flex items-center justify-center gap-2 shadow-lg shadow-brand-500/20"><ShoppingBag className="w-4 h-4" /> Add to Cart</button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}