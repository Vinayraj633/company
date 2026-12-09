import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { asset } from '../data/siteData';

// Tries your own file first (public/textures/earth.jpg), then a CDN copy.
const TEXTURES = [
  asset('textures/earth.jpg'),
  'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/textures/planets/earth_atmos_2048.jpg'
];
const START_Y = Math.PI + 0.21; // faces India / Asia

export default function EarthBackground() {
  const isHome = true; // single-page site
  const mount = useRef(null);
  const sat = useRef(null);
  const layer = useRef(null);
  const homeRef = useRef(isHome);
  homeRef.current = isHome;

  useEffect(() => {
    const el = mount.current;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.z = 4.6;
    // bright, even lighting so the face we look at is never dark
    const sun = new THREE.DirectionalLight(0xffffff, 2.3);
    sun.position.set(-2.2, 1.4, 5);
    scene.add(sun, new THREE.AmbientLight(0xbcd4ff, 1.15), new THREE.HemisphereLight(0xdcecff, 0x2a3f66, 0.8));

    const tilt = new THREE.Group(); tilt.rotation.x = 0.32; scene.add(tilt);
    const mat = new THREE.MeshPhongMaterial({ color: 0x3f86d6, shininess: 14, specular: 0x24364f, emissive: 0x0b2a55, emissiveIntensity: 0.55 });
    const earth = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 64), mat);
    earth.rotation.y = START_Y; tilt.add(earth);

    scene.add(new THREE.Mesh(
      new THREE.SphereGeometry(1.1, 40, 40),
      new THREE.ShaderMaterial({
        vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
        fragmentShader: 'varying vec3 vN; void main(){ float i = pow(max(0.72 - dot(vN, vec3(0.0,0.0,1.0)), 0.0), 3.0); gl_FragColor = vec4(0.42,0.78,1.0,1.0) * i; }',
        blending: THREE.AdditiveBlending, side: THREE.BackSide, transparent: true, depthWrite: false
      })
    ));

    const clouds = new THREE.Mesh(new THREE.SphereGeometry(1.012, 48, 48),
      new THREE.MeshPhongMaterial({ transparent: true, opacity: 0, depthWrite: false, color: 0xffffff }));
    tilt.add(clouds);
    const loader = new THREE.TextureLoader(); loader.setCrossOrigin('anonymous');
    loader.load('https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/textures/planets/earth_clouds_1024.png',
      (t) => { clouds.material.map = t; clouds.material.opacity = 0.5; clouds.material.needsUpdate = true; }, undefined, () => {});
    const tryLoad = (i) => {
      if (i >= TEXTURES.length) return;
      loader.load(TEXTURES[i], (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
        mat.map = tex; mat.emissiveMap = tex; mat.emissive.set(0xffffff); mat.emissiveIntensity = 0.42; mat.color.set(0xffffff); mat.needsUpdate = true;
      }, undefined, () => tryLoad(i + 1));
    };
    tryLoad(0);

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = '100%'; renderer.domElement.style.height = '100%';
      camera.aspect = w / h; camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize); ro.observe(el); resize();

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // The Earth travels smoothly from one side of the page to the other as you scroll.
    // Each section says which side the Earth sits on (data-earth); between two
    // sections the Earth is blended with an eased curve, so the movement follows the scroll.
    let cx = null, frameNo = 0; const cache = { secs: [], mid: [] }; let lastOp = '';
    const ease = (u) => { const t = Math.min(Math.max((u - 0.2) / 0.6, 0), 1); return t * t * (3 - 2 * t); };
    const place = () => {
      if (!homeRef.current || window.innerWidth <= 900) { el.style.left = ''; el.style.transform = ''; cx = null; return; }
      const W = window.innerWidth, g = el.clientWidth / 1.235;
      const xs = { left: 0.04 * W + g / 2, right: 0.96 * W - g / 2 };
      if (!cache.secs.length || frameNo % 45 === 0) {
        cache.secs = [...document.querySelectorAll('[data-earth]')];
        cache.mid = cache.secs.map((sec) => { const r = sec.getBoundingClientRect(); return window.scrollY + r.top + r.height / 2; });
      }
      const secs = cache.secs, mid = cache.mid;
      if (!secs.length) return;
      const y = window.scrollY + window.innerHeight * 0.5;
      let i = 0; while (i < secs.length - 1 && y >= mid[i + 1]) i++;
      let target = xs[secs[i].dataset.earth], e = 0;
      if (i < secs.length - 1 && y > mid[i]) {
        const u = (y - mid[i]) / (mid[i + 1] - mid[i]);
        e = ease(u);
        target = xs[secs[i].dataset.earth] + (xs[secs[i + 1].dataset.earth] - xs[secs[i].dataset.earth]) * e;
      }
      cx = cx === null ? target : cx + (target - cx) * 0.14;
      el.style.left = cx + 'px';
      el.style.transform = `translate(-50%, -50%) scale(${1 - 0.1 * Math.sin(Math.PI * e)})`;
    };
    let raf; const t0 = performance.now();
    const loop = (t) => {
      raf = requestAnimationFrame(loop);
      if (document.hidden) return;
      frameNo++;
      // slow self-rotation + rotation driven by page scroll
      earth.rotation.y = START_Y + (calm ? 0 : (t - t0) * 0.00005) + window.scrollY * 0.0022;
      place();
      // On the home page the Earth is full-strength in the hero, then softens to a
      // glowing backdrop so the content panels can sit over it and stay readable.
      if (layer.current) {
        if (homeRef.current) {
          const phone = window.innerWidth <= 900;   // on phones the Earth fades right out so text stays easy to read
          const f = Math.min(Math.max(window.scrollY / (window.innerHeight * (phone ? 0.45 : 0.7)), 0), 1);
          const light = document.documentElement.dataset.theme === 'light';
          const soft = phone ? (light ? 0.1 : 0.16) : (light ? 0.32 : 0.6);
          const top = phone ? (light ? 0.3 : 0.42) : 1;   // phones: Earth is a soft backdrop behind the hero text
          const o = (top - f * (top - soft)).toFixed(2); if (o !== lastOp) { lastOp = o; layer.current.style.opacity = o; }
        } else if (lastOp !== '') { lastOp = ''; layer.current.style.opacity = ''; }
      }
      clouds.rotation.y = earth.rotation.y * 1.06 + 0.4;
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); renderer.dispose(); mat.map && mat.map.dispose(); el.removeChild(renderer.domElement); };
  }, []);


  return (
    <>
      <div className="sat-bg" aria-hidden="true"><div className="sat-img" ref={sat} style={{ backgroundImage: `url(${asset('satellite-bg.jpg')})` }} /></div>
      <div className="stars" aria-hidden="true"><i /><i /><i /></div>
      <div ref={layer} className={`earth-layer ${isHome ? '' : 'dim'}`} aria-hidden="true">
        <div className="earth-canvas" ref={mount}><span className="orbit o1"><i /></span><span className="orbit o2"><i /></span></div>
      </div>
    </>
  );
}
