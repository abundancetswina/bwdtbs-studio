import {useMemo} from 'react';
import * as THREE from 'three';
import {useThree, useFrame} from '@react-three/fiber';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {BokehPass} from 'three/examples/jsm/postprocessing/BokehPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';

// KA v4 (8 Dec 2026): real lens depth of field (BokehPass) + soft bloom on highlights, rendered inside the
// Three.js canvas. focus = distance in metres from the camera to the subject.
const skyTex: Record<string, THREE.Texture> = {};
const skyGrad = (c: [string, string, string]) => { const k = c.join(); if (skyTex[k]) return skyTex[k];
  const cv = document.createElement('canvas'); cv.width = 4; cv.height = 512; const g = cv.getContext('2d')!; const gr = g.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0, c[0]); gr.addColorStop(0.45, c[1]); gr.addColorStop(0.7, c[2]); gr.addColorStop(1, c[2]); g.fillStyle = gr; g.fillRect(0, 0, 4, 512);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return (skyTex[k] = t); };
export const Post: React.FC<{focus: number; aperture?: number; maxblur?: number; bloom?: number; sky: [string, string, string]}> = ({focus, aperture = 0.0045, maxblur = 0.012, bloom = 0.28, sky}) => {
  const Q = (globalThis as any).KAQ ?? {};
  const {gl, scene, camera, size} = useThree();
  if (Q.noPost) { scene.background = skyGrad(sky); return null; }
  scene.background = skyGrad(sky); // the composer cannot see the CSS sky behind the canvas, so the sky goes into the scene
  const comp = useMemo(() => {
    const c = new EffectComposer(gl);
    c.setSize(size.width, size.height);
    c.addPass(new RenderPass(scene, camera));
    const b = new BokehPass(scene, camera, {focus, aperture, maxblur});
    c.addPass(b);
    if (bloom > 0) c.addPass(new UnrealBloomPass(new THREE.Vector2(size.width, size.height), bloom, 0.5, 0.82));
    c.addPass(new OutputPass());
    return {c, b};
  }, [gl, scene, camera, size.width, size.height, bloom]);
  const u = (comp.b as any).uniforms;
  u.focus.value = focus; u.aperture.value = aperture; u.maxblur.value = maxblur;
  useFrame(() => { comp.c.render(); }, 1);
  return null;
};
