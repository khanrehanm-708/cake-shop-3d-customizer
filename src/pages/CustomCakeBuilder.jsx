import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowLeft, Check, X, ShoppingBag, Plus, Trash2, Sparkles, RotateCcw, Minimize2, Maximize2, Trash } from 'lucide-react';
import { useCart } from '../context/CartContext';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// Asset path helper for public/cake-assets/
const ASSET = (category, filename) => `/cake-assets/${category}/${filename}`;

// Default assets mapped to generated transparent SVGs
const DEFAULT_OPTIONS = {
  shapes: [
    { id: 'round', name: 'Round', price: 0, description: 'Classic circular cake', image: ASSET('cake-shapes', 'round.svg'), baseImage: ASSET('cake-bases', '1-tier.svg') },
    { id: 'square', name: 'Square', price: 100, description: 'Modern squared cake', image: ASSET('cake-shapes', 'square.svg'), baseImage: ASSET('cake-bases', '1-tier.svg') },
    { id: 'rectangle', name: 'Rectangle', price: 200, description: 'Sheet cake for large parties', image: ASSET('cake-shapes', 'rectangle.svg'), baseImage: ASSET('cake-bases', '1-tier.svg') },
    { id: 'heart', name: 'Heart-Shaped', price: 150, description: 'Romantic heart cake', image: ASSET('cake-shapes', 'heart.svg'), baseImage: ASSET('cake-bases', '1-tier.svg') },
  ],
  sizes: [
    { id: 'small', name: 'Small (6 inches)', price: 800, description: 'Serves 4-6', image: ASSET('cake-shapes', 'round.svg') },
    { id: 'medium', name: 'Medium (8 inches)', price: 1000, description: 'Serves 8-10', image: ASSET('cake-shapes', 'round.svg') },
    { id: 'large', name: 'Large (10 inches)', price: 1200, description: 'Serves 12-15', image: ASSET('cake-shapes', 'round.svg') },
  ],
  tiers: [
    { id: '1', name: 'Single Tier', price: 0, image: ASSET('cake-bases', '1-tier.svg') },
    { id: '2', name: 'Double Tier', price: 400, image: ASSET('cake-bases', '2-tier.svg') },
    { id: '3', name: 'Triple Tier', price: 800, image: ASSET('cake-bases', '3-tier.svg') },
  ],
  flavors: [
    { id: 'vanilla', name: 'Vanilla Bean', price: 0, image: ASSET('cake-shapes', 'round.svg') },
    { id: 'chocolate', name: 'Chocolate', price: 0, image: ASSET('cake-shapes', 'round.svg') },
    { id: 'strawberry', name: 'Strawberry', price: 0, image: ASSET('cake-shapes', 'round.svg') },
    { id: 'redvelvet', name: 'Red Velvet', price: 100, image: ASSET('cake-shapes', 'round.svg') },
    { id: 'butterscotch', name: 'Butterscotch', price: 50, image: ASSET('cake-shapes', 'round.svg') },
    { id: 'blackforest', name: 'Black Forest', price: 120, image: ASSET('cake-shapes', 'round.svg') },
  ],
  frostings: [
    { id: 'buttercream', name: 'Buttercream', price: 0, image: ASSET('frosting', 'cream-drip.svg') },
    { id: 'chocolateganache', name: 'Chocolate Ganache', price: 150, image: ASSET('frosting', 'chocolate-drip.svg') },
    { id: 'creamcheese', name: 'Cream Cheese', price: 100, image: ASSET('frosting', 'cream-drip.svg') },
    { id: 'whippedcream', name: 'Whipped Cream', price: 0, image: ASSET('frosting', 'cream-drip.svg') },
  ],
  frostingColors: [
    { id: 'pink', name: 'Blush Pink', price: 0, color: '#f8d0d8', image: ASSET('frosting', 'cream-drip.svg') },
    { id: 'lavender', name: 'Lavender', price: 0, color: '#e8e0f0', image: ASSET('frosting', 'cream-drip.svg') },
    { id: 'white', name: 'Classic White', price: 0, color: '#ffffff', image: ASSET('frosting', 'cream-drip.svg') },
    { id: 'gold', name: 'Gold', price: 100, color: '#f0d080', image: ASSET('frosting', 'cream-drip.svg') },
    { id: 'peach', name: 'Soft Peach', price: 0, color: '#fcd3c1', image: ASSET('frosting', 'cream-drip.svg') },
    { id: 'mint', name: 'Mint Green', price: 50, color: '#c1f0d0', image: ASSET('frosting', 'cream-drip.svg') },
  ],
  decorationsList: [
    { id: 'chocolate-heart', name: 'Chocolate Heart Plaque', price: 120, image: ASSET('chocolate-decorations', 'chocolate-heart-plaque.svg'), category: 'chocolate-decorations', defaultScale: 0.5, defaultRotation: 0 },
    { id: 'chocolate-balls', name: 'Chocolate Balls', price: 100, image: ASSET('chocolate-decorations', 'chocolate-balls.svg'), category: 'chocolate-decorations', defaultScale: 0.4, defaultRotation: 0 },
    { id: 'ferrero-gold', name: 'Ferrero Gold', price: 150, image: ASSET('chocolate-balls', 'ferrero-gold.svg'), category: 'chocolate-balls', defaultScale: 0.35, defaultRotation: 0 },
    { id: 'truffle-dark', name: 'Dark Truffle', price: 120, image: ASSET('chocolate-balls', 'truffle-dark.svg'), category: 'chocolate-balls', defaultScale: 0.35, defaultRotation: 0 },
    { id: 'truffle-white', name: 'White Truffle', price: 120, image: ASSET('chocolate-balls', 'truffle-white.svg'), category: 'chocolate-balls', defaultScale: 0.35, defaultRotation: 0 },
    { id: 'happy-birthday', name: 'Happy Birthday Sticker', price: 80, image: ASSET('edible-stickers', 'happy-birthday-gold.svg'), category: 'edible-stickers', defaultScale: 0.5, defaultRotation: 0 },
    { id: 'congratulations', name: 'Congratulations Star', price: 80, image: ASSET('edible-stickers', 'congratulations-star.svg'), category: 'edible-stickers', defaultScale: 0.5, defaultRotation: 0 },
    { id: 'love-heart', name: 'Love Heart Sticker', price: 80, image: ASSET('edible-stickers', 'love-heart.svg'), category: 'edible-stickers', defaultScale: 0.5, defaultRotation: 0 },
    { id: 'strawberry-cluster', name: 'Strawberry Cluster', price: 100, image: ASSET('fruits', 'strawberry-cluster.svg'), category: 'fruits', defaultScale: 0.45, defaultRotation: 0 },
    { id: 'blueberries', name: 'Blueberries', price: 80, image: ASSET('fruits', 'blueberries.svg'), category: 'fruits', defaultScale: 0.4, defaultRotation: 0 },
    { id: 'cherries', name: 'Cherries', price: 60, image: ASSET('fruits', 'cherries.svg'), category: 'fruits', defaultScale: 0.4, defaultRotation: 0 },
    { id: 'raspberries', name: 'Raspberries', price: 80, image: ASSET('fruits', 'raspberries.svg'), category: 'fruits', defaultScale: 0.4, defaultRotation: 0 },
    { id: 'rainbow-sprinkles', name: 'Rainbow Sprinkles', price: 50, image: ASSET('sprinkles', 'rainbow-sprinkles.svg'), category: 'sprinkles', defaultScale: 0.6, defaultRotation: 0 },
    { id: 'chocolate-sprinkles', name: 'Chocolate Sprinkles', price: 50, image: ASSET('sprinkles', 'chocolate-sprinkles.svg'), category: 'sprinkles', defaultScale: 0.6, defaultRotation: 0 },
    { id: 'gold-dust', name: 'Gold Dust', price: 100, image: ASSET('sprinkles', 'gold-dust.svg'), category: 'sprinkles', defaultScale: 0.6, defaultRotation: 0 },
    { id: 'birthday-topper', name: 'Happy Birthday Topper', price: 120, image: ASSET('cake-toppers', 'happy-birthday-acrylic.svg'), category: 'cake-toppers', defaultScale: 0.5, defaultRotation: 0 },
    { id: 'love-topper', name: 'Love Topper', price: 120, image: ASSET('cake-toppers', 'love-topper.svg'), category: 'cake-toppers', defaultScale: 0.5, defaultRotation: 0 },
    { id: 'birthday-candle', name: 'Birthday Candle', price: 30, image: ASSET('candles', 'birthday-candle.svg'), category: 'candles', defaultScale: 0.3, defaultRotation: 0 },
    { id: 'sparkler-candle', name: 'Sparkler Candle', price: 40, image: ASSET('candles', 'sparkler-candle.svg'), category: 'candles', defaultScale: 0.3, defaultRotation: 0 },
  ],
};

const getStoredOptions = () => {
  try {
    const saved = localStorage.getItem('alisha_cake_options');
    if (saved) return JSON.parse(saved);
  } catch (e) {}
  return DEFAULT_OPTIONS;
};

// Real Three.js cake configurator. Cake shapes are generated as 3D meshes and
// decorations are individual selectable meshes that can be repositioned on top.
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

  const shapeId = selections.shape?.id || 'round';
  const tierCount = Number(selections.tiers?.id || 1);
  const sizeId = selections.size?.id || 'small';
  const frostingColor = selections.frostingColor?.color || '#f5cbd4';
  const decorations = Array.isArray(selections.decorations) ? selections.decorations : [];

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
    const geo = new THREE.ExtrudeGeometry(shape, { depth: height, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: .025, bevelThickness: .025, curveSegments: 24 });
    geo.rotateX(Math.PI / 2);
    const mesh = new THREE.Mesh(geo, material); mesh.position.y = height; mesh.castShadow = true; mesh.receiveShadow = true; return mesh;
  };

  const makeDecoration = (dec) => {
    const group = new THREE.Group(); group.userData.decorationId = dec.id;
    const chocolate = new THREE.MeshStandardMaterial({ color: '#4b241c', roughness: .28, metalness: .02 });
    const berryRed = new THREE.MeshStandardMaterial({ color: '#d92e46', roughness: .34 });
    const leafMat = new THREE.MeshStandardMaterial({ color: '#3c8248', roughness: .8 });
    const white = new THREE.MeshStandardMaterial({ color: '#fff2e8', roughness: .4 });
    const id = dec.id || '';
    const sphere = (radius, material, x=0, y=0, z=0, sx=1, sy=1, sz=1) => { const m = new THREE.Mesh(new THREE.SphereGeometry(radius, 24, 18), material); m.position.set(x,y,z); m.scale.set(sx,sy,sz); m.castShadow = true; group.add(m); return m; };
    if (id.includes('strawberry') || id.includes('raspberry') || id.includes('cherries')) {
      sphere(.13, berryRed, 0, .1, 0, .78, 1.18, .78);
      for (let i=0;i<5;i++) { const leaf = new THREE.Mesh(new THREE.ConeGeometry(.035,.12,6), leafMat); leaf.position.set(Math.cos(i*1.25)*.07,.25,Math.sin(i*1.25)*.07); leaf.rotation.z = -.45; group.add(leaf); }
      const seedMat = new THREE.MeshStandardMaterial({color:'#ffe7a5'});
      for(let i=0;i<7;i++) sphere(.008,seedMat,Math.cos(i*2.4)*.08,.08+(i%3)*.035,Math.sin(i*2.4)*.08);
    } else if (id.includes('blueberr')) {
      const blue = new THREE.MeshStandardMaterial({color:'#344b91',roughness:.32}); sphere(.12,blue); sphere(.018,new THREE.MeshStandardMaterial({color:'#aab9ec'}),-.035,.08,.075);
    } else if (id.includes('flower')) {
      const petal = new THREE.MeshStandardMaterial({color:'#f5b6ca',roughness:.5});
      for(let i=0;i<6;i++){const m=sphere(.07,petal,Math.cos(i*Math.PI/3)*.09,.035,Math.sin(i*Math.PI/3)*.09,.7,.45,1.25);m.rotation.y=-i*Math.PI/3;}
      sphere(.045,new THREE.MeshStandardMaterial({color:'#e8b93e'}),0,.07,0);
    } else if (id.includes('candle')) {
      const candle = new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.34,16), white); candle.position.y=.2; group.add(candle);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(.045,.13,12),new THREE.MeshStandardMaterial({color:'#ff9c31',emissive:'#a84b08',emissiveIntensity:.45})); flame.position.y=.43; group.add(flame);
    } else if (id.includes('sprinkle') || id.includes('dust')) {
      const colors=['#e34e70','#f2c34a','#55a4bb','#7a64ae','#5e9a6a'];
      for(let i=0;i<16;i++){const m=new THREE.Mesh(new THREE.CapsuleGeometry(.012,.055,3,6),new THREE.MeshStandardMaterial({color:colors[i%colors.length]}));m.position.set(Math.sin(i*12.3)*.12,.025,Math.cos(i*7.7)*.12);m.rotation.y=i*1.71;group.add(m);}
    } else if (id.includes('heart') || id.includes('sticker') || id.includes('topper') || id.includes('birthday') || id.includes('congratulations')) {
      const heartShape = new THREE.Shape(); heartShape.moveTo(0,.04); heartShape.bezierCurveTo(-.24,.24,-.36,-.04,0,-.22); heartShape.bezierCurveTo(.36,-.04,.24,.24,0,.04);
      const geo=new THREE.ExtrudeGeometry(heartShape,{depth:.035,bevelEnabled:true,bevelThickness:.01,bevelSize:.01,bevelSegments:2});
      const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:id.includes('love')?'#b62f4c':'#6b3527',roughness:.3}));m.position.y=.13;group.add(m);
    } else if (id.includes('curl')) {
      const m=new THREE.Mesh(new THREE.TorusGeometry(.13,.035,10,32,Math.PI*1.7),chocolate);m.rotation.x=Math.PI/2; m.position.y=.07;group.add(m);
    } else {
      const gold = id.includes('ferrero'); const mat=gold?new THREE.MeshStandardMaterial({color:'#b77a25',metalness:.65,roughness:.22}):chocolate;
      sphere(.13,mat,0,.1,0,1,1,1);
      if(id.includes('balls')) for(let i=0;i<3;i++)sphere(.075,mat,Math.cos(i*2.1)*.14,.06,Math.sin(i*2.1)*.14);
    }
    return group;
  };

  useEffect(() => {
    const scene = sceneRef.current; if (!scene) return;
    if (cakeGroupRef.current) { scene.remove(cakeGroupRef.current); cakeGroupRef.current.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material.dispose();}}); cakeGroupRef.current=null; }
    const cake = new THREE.Group();
    const sizeScale = sizeId === 'small' ? .86 : sizeId === 'large' ? 1.14 : 1;
    const baseWidth = (shapeId === 'rectangle' ? 2.15 : 1.75) * sizeScale;
    const baseDepth = (shapeId === 'rectangle' ? 1.35 : 1.75) * sizeScale;
    const totalHeight = 1.15 * sizeScale;
    const boardMat = new THREE.MeshStandardMaterial({color:'#e8ded8',roughness:.32,metalness:.05});
    const board = buildShape(shapeId,baseWidth*1.16,baseDepth*1.16,.09,boardMat); board.position.y=shapeId==='round'?.045:.09; cake.add(board);
    const frostingRoughness = selections.frosting?.id === 'chocolateganache' ? .26 : selections.frosting?.id === 'whippedcream' ? .68 : .48;
    const frostingMat = new THREE.MeshStandardMaterial({color:frostingColor,roughness:frostingRoughness,metalness:0});
    const flavorColors={chocolate:'#6b382d',redvelvet:'#9f3438',strawberry:'#e9a0a8',butterscotch:'#c58a43',blackforest:'#4a2925',vanilla:'#efd9ae'};
    const spongeMat = new THREE.MeshStandardMaterial({color:flavorColors[selections.flavor?.id]||'#e8c99b',roughness:.75});
    for(let i=0;i<tierCount;i++){
      const ratio=1-i*.2; const width=baseWidth*ratio; const depth=baseDepth*ratio; const h=totalHeight/tierCount;
      const body=buildShape(shapeId,width,depth,h,frostingMat); body.position.y=shapeId==='round'?.09+i*h+h/2:.09+i*h+h; cake.add(body);
      const filling=buildShape(shapeId,width*.985,depth*.985,.055,spongeMat); filling.position.y=shapeId==='round'?.09+i*h+.16:.09+i*h+.16+.055; cake.add(filling);
      const top=buildShape(shapeId,width*.99,depth*.99,.025,frostingMat); top.position.y=shapeId==='round'?.09+(i+1)*h-.0125:.09+(i+1)*h; cake.add(top);
      // Small piped frosting pearls around the visible rim.
      const count=shapeId==='round'?32:28;
      for(let k=0;k<count;k++){
        const angle=(k/count)*Math.PI*2; const x=Math.cos(angle)*width*.47; const z=Math.sin(angle)*depth*.47;
        const pearl=new THREE.Mesh(new THREE.SphereGeometry(.035,12,10),new THREE.MeshStandardMaterial({color:frostingColor,roughness:.42}));
        pearl.position.set(x,.09+(i+1)*h-.02,z); pearl.scale.set(1,.65,1); cake.add(pearl);
      }
    }
    const boardTop=buildShape(shapeId,baseWidth*1.16,baseDepth*1.16,.035,new THREE.MeshStandardMaterial({color:'#fffaf7',roughness:.25}));boardTop.position.y=shapeId==='round'?.0775:.095;cake.add(boardTop);
    scene.add(cake); cakeGroupRef.current=cake;
    const topY=.09+totalHeight;
    const groups=new Map();
    decorations.forEach((dec,index)=>{
      const group=makeDecoration(dec); const x=((dec.x??50)-50)/50*(baseWidth*.37); const z=((dec.y??50)-50)/50*(baseDepth*.37);
      group.position.set(x,topY+.035,z); group.rotation.y=THREE.MathUtils.degToRad(dec.rotation||0); const sc=Math.max(.45,Math.min(1.6,(dec.scale||dec.defaultScale||.5)*1.4));group.scale.setScalar(sc);
      group.traverse(o=>{if(o.isMesh){o.userData.decorationId=dec.id;o.castShadow=true;}}); scene.add(group);groups.set(dec.id,group);
    });
    decorationGroupsRef.current=groups;
    if(selections.message){
      const canvas=document.createElement('canvas');canvas.width=512;canvas.height=128;const c=canvas.getContext('2d');c.fillStyle='#fff7ed';c.strokeStyle='#b98562';c.lineWidth=6;c.roundRect(8,8,496,112,24);c.fill();c.stroke();c.fillStyle='#654333';c.font='italic 42px Georgia';c.textAlign='center';c.fillText(selections.message.slice(0,24),256,80);
      const tex=new THREE.CanvasTexture(canvas);const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true}));sprite.scale.set(.95,.24,1);sprite.position.set(0,topY+.13,0);scene.add(sprite);cake.userData.messageSprite=sprite;
    }
    return () => { scene.remove(cake); if(cake.userData.messageSprite){scene.remove(cake.userData.messageSprite);cake.userData.messageSprite.material.map?.dispose();cake.userData.messageSprite.material.dispose();} groups.forEach(g=>{scene.remove(g);g.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose();});}); };
  }, [shapeId,tierCount,sizeId,frostingColor,selections.flavor?.id,selections.frosting?.id,selections.message,decorations]);

  useEffect(() => {
    const renderer=rendererRef.current,camera=cameraRef.current,controls=controlsRef.current,mount=mountRef.current;
    if(!renderer||!camera||!controls||!mount)return;
    const raycaster=new THREE.Raycaster();const pointer=new THREE.Vector2();const sizeScale=sizeId==='small'?.86:sizeId==='large'?1.14:1;const plane=new THREE.Plane(new THREE.Vector3(0,1,0),-(.09+1.15*sizeScale+.04));
    const pointFromEvent=(e)=>{const rect=renderer.domElement.getBoundingClientRect();pointer.x=((e.clientX-rect.left)/rect.width)*2-1;pointer.y=-((e.clientY-rect.top)/rect.height)*2+1;raycaster.setFromCamera(pointer,camera);return raycaster;};
    const down=(e)=>{const ray=pointFromEvent(e);const hits=ray.intersectObjects([...decorationGroupsRef.current.values()].flatMap(g=>g.children),true);if(!hits.length)return;let obj=hits[0].object;while(obj&&!obj.userData.decorationId)obj=obj.parent;if(!obj)return;const id=obj.userData.decorationId;const group=decorationGroupsRef.current.get(id);if(!group)return;setSelectedId(id);controls.enabled=false;dragRef.current={id,group};e.preventDefault();};
    const move=(e)=>{if(!dragRef.current)return;const ray=pointFromEvent(e);const point=new THREE.Vector3();if(ray.ray.intersectPlane(plane,point)){const maxX=shapeId==='rectangle'?.9:.72,maxZ=shapeId==='rectangle'?.53:.72;dragRef.current.group.position.x=THREE.MathUtils.clamp(point.x,-maxX,maxX);dragRef.current.group.position.z=THREE.MathUtils.clamp(point.z,-maxZ,maxZ);}};
    const up=()=>{if(!dragRef.current)return;const {id,group}=dragRef.current;const sizeScale=sizeId==='small'?.86:sizeId==='large'?1.14:1;const baseWidth=(shapeId==='rectangle'?2.15:1.75)*sizeScale,baseDepth=(shapeId==='rectangle'?1.35:1.75)*sizeScale;const x=50+(group.position.x/(baseWidth*.37))*50;const y=50+(group.position.z/(baseDepth*.37))*50;onUpdateDecoration(id,{x:THREE.MathUtils.clamp(x,8,92),y:THREE.MathUtils.clamp(y,8,92)});dragRef.current=null;controls.enabled=true;};
    const el=renderer.domElement;el.addEventListener('pointerdown',down);el.addEventListener('pointermove',move);window.addEventListener('pointerup',up);
    return()=>{el.removeEventListener('pointerdown',down);el.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);};
  }, [shapeId,sizeId,onUpdateDecoration]);

  useEffect(()=>{if(controlsRef.current){const distance=5.6/zoom;const direction=cameraRef.current.position.clone().sub(controlsRef.current.target).normalize();cameraRef.current.position.copy(controlsRef.current.target).add(direction.multiplyScalar(distance));controlsRef.current.update();}},[zoom]);

  const rotateSelected=(delta)=>{if(!selectedId)return;const dec=decorations.find(d=>d.id===selectedId);if(dec)onUpdateDecoration(selectedId,{rotation:((dec.rotation||0)+delta+360)%360});};
  const scaleSelected=(delta)=>{if(!selectedId)return;const dec=decorations.find(d=>d.id===selectedId);if(dec)onUpdateDecoration(selectedId,{scale:Math.max(.2,Math.min(1.3,(dec.scale||dec.defaultScale||.5)+delta))});};
  const removeSelected=()=>{if(selectedId){onUpdateDecoration(selectedId,{remove:true});setSelectedId(null);}};
  return <div className="w-full">
    <div className="relative overflow-hidden rounded-2xl border border-rose-100 shadow-inner bg-[#fff8f8]">
      <div ref={mountRef} className="w-full h-[420px] sm:h-[500px] touch-none" aria-label="Interactive 3D cake simulator. Drag the background to rotate the cake and drag decorations to reposition them." />
      <div className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-600 shadow pointer-events-none">Drag to rotate · Drag decorations to place</div>
      <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-xl bg-white/95 p-1.5 shadow-lg border border-rose-100">
        <button type="button" onClick={()=>setZoom(z=>Math.max(.7,z-.1))} className="w-8 h-8 rounded-lg hover:bg-rose-50" aria-label="Zoom out">−</button>
        <span className="text-xs text-slate-500 w-10 text-center">{Math.round(zoom*100)}%</span>
        <button type="button" onClick={()=>setZoom(z=>Math.min(1.4,z+.1))} className="w-8 h-8 rounded-lg hover:bg-rose-50" aria-label="Zoom in">+</button>
        <button type="button" onClick={()=>{setZoom(1);if(controlsRef.current){cameraRef.current.position.set(3.6,3,4.6);controlsRef.current.target.set(0,.72,0);controlsRef.current.update();}}} className="px-2 h-8 rounded-lg text-xs hover:bg-rose-50">Reset</button>
      </div>
    </div>
    {selectedId&&<div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl bg-white p-3 border border-rose-100 shadow-sm"><span className="mr-auto text-sm font-medium text-slate-700">Selected decoration</span><button type="button" onClick={()=>rotateSelected(-15)} className="px-3 py-2 rounded-lg border text-sm">Rotate −</button><button type="button" onClick={()=>rotateSelected(15)} className="px-3 py-2 rounded-lg border text-sm">Rotate +</button><button type="button" onClick={()=>scaleSelected(-.1)} className="px-3 py-2 rounded-lg border text-sm">Smaller</button><button type="button" onClick={()=>scaleSelected(.1)} className="px-3 py-2 rounded-lg border text-sm">Larger</button><button type="button" onClick={removeSelected} className="px-3 py-2 rounded-lg bg-red-50 text-red-600 text-sm">Remove</button></div>}
    <p className="mt-2 text-xs text-slate-500">Use your mouse or touch to rotate the cake. Drag a decoration to move it on the cake; select it to resize, rotate or remove.</p>
  </div>;
}

// Option Card Component
function OptionCard({ option, selected, onClick, showPrice = true }) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`p-3 rounded-xl border-2 text-left transition-all flex flex-col items-center ${
        selected
          ? 'border-brand-500 bg-brand-50 shadow-md ring-2 ring-brand-300/50'
          : 'border-slate-200 bg-white hover:border-brand-300'
      }`}
    >
      {option.image && (
        <img
          src={option.image}
          alt={option.name}
          className="w-24 h-24 rounded-xl object-cover mb-2 shadow-sm border border-slate-200"
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
      )}
      <div className="flex items-center justify-between w-full mb-1">
        <span className="font-medium text-slate-900 text-sm">{option.name}</span>
        {selected && (
          <div className="w-5 h-5 rounded-full bg-brand-500 flex items-center justify-center text-white">
            <Check className="w-3 h-3" />
          </div>
        )}
      </div>
      {option.description && (
        <p className="text-sm text-slate-500 mb-1 text-center">{option.description}</p>
      )}
      {showPrice && option.price > 0 && (
        <span className="text-brand-600 font-semibold text-sm">+₹{option.price}</span>
      )}
    </motion.button>
  );
}

export default function CustomCakeBuilder() {
  const [options, setOptions] = useState(getStoredOptions());
  const [currentStep, setCurrentStep] = useState(1);
  const [selections, setSelections] = useState({
    shape: options.shapes[0],
    size: options.sizes[0],
    tiers: options.tiers[0],
    flavor: options.flavors[0],
    frosting: options.frostings[0],
    frostingColor: options.frostingColors[0],
    decorations: [options.decorationsList[0]], // Array for multiple decorations
    message: '',
  });

  const [showReview, setShowReview] = useState(false);
  const { addToCart } = useCart();

  // Listen to storage events or custom option updates from admin
  useEffect(() => {
    const handleStorage = () => {
      setOptions(getStoredOptions());
    };
    window.addEventListener('storage', handleStorage);
    // Also check on interval or focus
    const interval = setInterval(() => {
      setOptions(getStoredOptions());
    }, 2000);
    return () => {
      window.removeEventListener('storage', handleStorage);
      clearInterval(interval);
    };
  }, []);

  const totalPrice = useMemo(() => {
    let price = (selections.shape?.price || 0) +
                (selections.size?.price || 0) +
                (selections.tiers?.price || 0) +
                (selections.flavor?.price || 0) +
                (selections.frosting?.price || 0) +
                (selections.frostingColor?.price || 0);

    if (Array.isArray(selections.decorations)) {
      selections.decorations.forEach((d) => {
        price += d?.price || 0;
      });
    }
    return price;
  }, [selections]);

  const steps = [
    { id: 1, name: 'Shape & Size', icon: '📐' },
    { id: 2, name: 'Flavor & Frosting', icon: '🍰' },
    { id: 3, name: 'Decorations', icon: '🎨' },
    { id: 4, name: 'Message & Review', icon: '💌' },
  ];

  const selectOption = (category, option) => {
    setSelections((prev) => ({ ...prev, [category]: option }));
  };

  const toggleDecoration = (decoration) => {
    setSelections((prev) => {
      const slot = prev.decorations.length;
      const instanceId = `${decoration.id}-${Date.now()}-${slot}`;
      const updated = [...prev.decorations, {
        ...decoration,
        sourceId: decoration.id,
        id: instanceId,
        x: decoration.x ?? [32, 50, 68, 38, 62][slot % 5],
        y: decoration.y ?? (slot < 3 ? 43 : 61),
        scale: decoration.scale ?? decoration.defaultScale ?? 0.5,
        rotation: decoration.rotation ?? decoration.defaultRotation ?? 0,
        zIndex: slot,
      }];
      return { ...prev, decorations: updated };
    });
  };

  const handleUpdateDecoration = useCallback((id, update) => {
    setSelections((prev) => {
      const decorations = [...prev.decorations];

      if (update.remove) {
        return { ...prev, decorations: decorations.filter((d) => d.id !== id) };
      }

      const index = decorations.findIndex((d) => d.id === id);
      if (index === -1) return prev;

      decorations[index] = {
        ...decorations[index],
        ...update,
      };

      return { ...prev, decorations };
    });
  }, []);

  const handleNext = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
    else setShowReview(true);
  };

  const handleBack = () => {
    if (showReview) setShowReview(false);
    else if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleAddToCart = () => {
    const customizationDetails = {
      shape: selections.shape?.name,
      size: selections.size?.name,
      tiers: selections.tiers?.name,
      flavor: selections.flavor?.name,
      frosting: selections.frosting?.name,
      frostingColor: selections.frostingColor?.name,
      decorations: selections.decorations.map((d) => d.name).join(', '),
      message: selections.message || 'No message',
    };

    addToCart({
      id: `custom-${Date.now()}`,
      name: `Custom ${selections.shape?.name || 'Round'} Cake (${selections.size?.name})`,
      description: `Custom cake with ${selections.flavor?.name} flavor, ${selections.frosting?.name} frosting, ${selections.decorations.map(d => d.name).join(', ')}`,
      price: totalPrice,
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80',
      isCustom: true,
      customization: customizationDetails,
    });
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
                  <OptionCard
                    key={shape.id}
                    option={shape}
                    selected={selections.shape?.id === shape.id}
                    onClick={() => selectOption('shape', shape)}
                  />
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-display text-xl mb-4">Select Cake Size</h3>
              <div className="grid md:grid-cols-3 gap-4">
                {options.sizes.map((size) => (
                  <OptionCard
                    key={size.id}
                    option={size}
                    selected={selections.size?.id === size.id}
                    onClick={() => selectOption('size', size)}
                  />
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-display text-xl mb-4">Select Number of Tiers</h3>
              <div className="grid md:grid-cols-3 gap-4">
                {options.tiers.map((tier) => (
                  <OptionCard
                    key={tier.id}
                    option={tier}
                    selected={selections.tiers?.id === tier.id}
                    onClick={() => selectOption('tiers', tier)}
                  />
                ))}
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-xl mb-4">Select Cake Flavor</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {options.flavors.map((flavor) => (
                  <OptionCard
                    key={flavor.id}
                    option={flavor}
                    selected={selections.flavor?.id === flavor.id}
                    onClick={() => selectOption('flavor', flavor)}
                  />
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-display text-xl mb-4">Select Frosting Type</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {options.frostings.map((frosting) => (
                  <OptionCard
                    key={frosting.id}
                    option={frosting}
                    selected={selections.frosting?.id === frosting.id}
                    onClick={() => selectOption('frosting', frosting)}
                  />
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-display text-xl mb-4">Select Frosting Color</h3>
              <div className="grid md:grid-cols-3 gap-4">
                {options.frostingColors.map((color) => (
                  <motion.button
                    key={color.id}
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => selectOption('frostingColor', color)}
                    className={`p-3 rounded-xl border-2 text-left flex items-center gap-3 transition-all ${
                      selections.frostingColor?.id === color.id
                        ? 'border-brand-500 bg-brand-50 shadow-md ring-2 ring-brand-300/50'
                        : 'border-slate-200 bg-white hover:border-brand-300'
                    }`}
                  >
                    <div
                      className="w-8 h-8 rounded-full border border-slate-300 shadow-inner flex-shrink-0"
                      style={{ backgroundColor: color.color }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-slate-900 text-sm truncate">{color.name}</p>
                      {color.price > 0 && <p className="text-xs text-brand-600">+₹{color.price}</p>}
                    </div>
                  </motion.button>
                ))}
              </div>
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
                    <motion.button
                      key={decoration.id}
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => toggleDecoration(decoration)}
                      className={`p-3 rounded-xl border-2 flex flex-col items-center transition-all ${
                        isSelected
                          ? 'border-brand-500 bg-brand-50 shadow-md ring-2 ring-brand-300/50'
                          : 'border-slate-200 bg-white hover:border-brand-300'
                      }`}
                    >
                      {decoration.image && (
                        <img
                          src={decoration.image}
                          alt={decoration.name}
                          className="w-16 h-16 rounded-full object-cover mb-2 shadow-sm border border-slate-200"
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }}
                        />
                      )}
                      <div className="flex items-center justify-between w-full mb-1">
                        <span className="font-medium text-slate-900 text-sm">{decoration.name}</span>
                        <div
                          className={`w-5 h-5 rounded-full flex items-center justify-center ${
                            isSelected ? 'bg-brand-500 text-white' : 'border border-slate-300'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3" />}
                        </div>
                      </div>
                      {decoration.price > 0 && (
                        <span className="text-brand-600 font-semibold text-sm">+₹{decoration.price}</span>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-xl mb-4">Add a Custom Message</h3>
              <textarea
                value={selections.message}
                onChange={(e) => setSelections({ ...selections, message: e.target.value })}
                placeholder="e.g. Happy 30th Birthday Priya!"
                maxLength={40}
                className="w-full p-4 rounded-xl border-2 border-slate-200 focus:border-brand-500 outline-none resize-none"
                rows={3}
              />
              <p className="text-sm text-slate-500 mt-2">
                {selections.message.length}/40 characters
              </p>
            </div>
            <div className="bg-brand-50 rounded-xl p-4">
              <h4 className="font-medium text-slate-900 mb-2">Preview Summary</h4>
              <p className="text-sm text-slate-600">
                Shape: {selections.shape?.name}, Size: {selections.size?.name}, Tiers: {selections.tiers?.name}, Flavor: {selections.flavor?.name}
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="pt-24 pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="font-display text-4xl md:text-5xl text-slate-900 mb-4">
            Build Your Custom <span className="text-brand-600">Masterpiece</span>
          </h1>
          <p className="text-slate-600 text-lg">
            Interactive live preview with real-time geometry, tiers, and pricing
          </p>
        </motion.div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-4">
            {steps.map((step, i) => (
              <React.Fragment key={step.id}>
                <motion.div
                  className={`flex items-center gap-2 ${
                    currentStep >= step.id ? 'text-brand-600' : 'text-slate-400'
                  }`}
                  animate={{ scale: currentStep === step.id ? 1.05 : 1 }}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-medium ${
                      currentStep >= step.id
                        ? 'bg-brand-500 text-white shadow-md'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {currentStep > step.id ? <Check className="w-5 h-5" /> : <span>{step.icon}</span>}
                  </div>
                  <span className="hidden md:block text-sm font-medium">{step.name}</span>
                </motion.div>
                {i < steps.length - 1 && (
                  <div
                    className={`w-10 md:w-16 h-1 rounded ${
                      currentStep > step.id ? 'bg-brand-500' : 'bg-slate-200'
                    }`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left - Options Panel */}
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-brand-50"
          >
            {renderStep()}

            <div className="flex gap-3 mt-8 pt-6 border-t border-slate-100">
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-6 py-3 rounded-xl border-2 border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
              )}
              <button
                type="button"
                onClick={handleNext}
                className="flex-1 px-6 py-3 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 transition flex items-center justify-center gap-2 shadow-lg shadow-brand-500/20"
              >
                {currentStep === 4 ? 'Review & Confirm' : 'Continue'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Right - Live Interactive Preview & Breakdown */}
          <div className="space-y-6 sticky top-28">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-50">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-xl text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-brand-500" />
                  Live Cake Preview
                </h3>
                <span className="text-xs px-3 py-1 rounded-full bg-brand-50 text-brand-700 font-medium">
                  {selections.shape?.name} • {selections.tiers?.name}
                </span>
              </div>
              <div className="bg-gradient-to-br from-brand-50/50 via-white to-brand-100/50 rounded-2xl p-6 border border-brand-100 flex items-center justify-center">
                <CakePreview selections={selections} onUpdateDecoration={handleUpdateDecoration} />
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-brand-50">
              <h3 className="font-display text-xl mb-4 text-slate-900">Price Breakdown</h3>
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Shape ({selections.shape?.name})</span>
                  <span className="font-medium">₹{selections.shape?.price || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Size ({selections.size?.name})</span>
                  <span className="font-medium">₹{selections.size?.price || 0}</span>
                </div>
                {selections.tiers?.price > 0 && (
                  <div className="flex justify-between">
                    <span className="text-slate-600">Tiers ({selections.tiers?.name})</span>
                    <span className="font-medium">+₹{selections.tiers.price}</span>
                  </div>
                )}
                {selections.flavor?.price > 0 && (
                  <div className="flex justify-between">
                    <span className="text-slate-600">Flavor ({selections.flavor?.name})</span>
                    <span className="font-medium">+₹{selections.flavor.price}</span>
                  </div>
                )}
                {selections.frostingColor?.price > 0 && (
                  <div className="flex justify-between">
                    <span className="text-slate-600">Frosting Color</span>
                    <span className="font-medium">+₹{selections.frostingColor.price}</span>
                  </div>
                )}
                {selections.decorations.map((d) => (
                  <div key={d.id} className="flex justify-between">
                    <span className="text-slate-600">{d.name}</span>
                    <span className="font-medium">+₹{d.price}</span>
                  </div>
                ))}
                <div className="border-t border-slate-200 pt-3 flex justify-between items-center">
                  <span className="font-semibold text-slate-900 text-base">Total Price</span>
                  <motion.span
                    key={totalPrice}
                    initial={{ scale: 1.15, opacity: 0.6 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-2xl font-bold text-brand-600"
                  >
                    ₹{totalPrice}
                  </motion.span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Review Modal */}
        <AnimatePresence>
          {showReview && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setShowReview(false)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl border border-brand-100"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="text-center mb-6">
                  <div className="w-16 h-16 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center mx-auto mb-3 text-2xl">
                    🎂
                  </div>
                  <h3 className="font-display text-2xl text-slate-900">Review Your Custom Cake</h3>
                  <p className="text-sm text-slate-500">Handcrafted just for your celebration</p>
                </div>

                <div className="space-y-3 mb-6 bg-slate-50 p-4 rounded-2xl text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Shape</span>
                    <span className="font-medium text-slate-900">{selections.shape?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Size & Tiers</span>
                    <span className="font-medium text-slate-900">{selections.size?.name} • {selections.tiers?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Flavor</span>
                    <span className="font-medium text-slate-900">{selections.flavor?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Frosting</span>
                    <span className="font-medium text-slate-900">{selections.frosting?.name} ({selections.frostingColor?.name})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Decorations</span>
                    <span className="font-medium text-slate-900">{selections.decorations.map(d => d.name).join(', ') || 'None'}</span>
                  </div>
                  {selections.message && (
                    <div className="flex justify-between">
                      <span className="text-slate-600">Message</span>
                      <span className="font-medium text-brand-700">"{selections.message}"</span>
                    </div>
                  )}
                  <div className="border-t border-slate-200 pt-3 flex justify-between items-center">
                    <span className="font-semibold text-slate-900">Total</span>
                    <span className="text-xl font-bold text-brand-600">₹{totalPrice}</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowReview(false)}
                    className="flex-1 px-5 py-3 rounded-xl border-2 border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition"
                  >
                    Edit Selections
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleAddToCart();
                      setShowReview(false);
                      alert('Custom cake successfully added to cart!');
                    }}
                    className="flex-1 px-5 py-3 rounded-xl bg-brand-600 text-white font-medium hover:bg-brand-700 transition flex items-center justify-center gap-2 shadow-lg shadow-brand-500/20"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Add to Cart
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
