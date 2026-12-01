import * as THREE from 'three';

/**
 * Lightweight, child-friendly interactive 3D toy diorama for BKB PAUD Anggrek 06.
 * Features wooden educational blocks, a blooming orchid (anggrek), fluffy clouds,
 * a warm golden star, a soft pastel rainbow arch, and a waving wooden toy buddy.
 *
 * Performance & accessibility safeguards:
 * - Caps devicePixelRatio at 1.5 and keeps mesh count small.
 * - Pauses rendering automatically when off-screen or when browser tab is hidden.
 * - Respects prefers-reduced-motion (renders static pose unless interacted with).
 * - Exposes pause/resume and triggerNudge() for keyboard & accessible button controls.
 */
export function initToyWorld({ canvas, container, fallbackEl, onInteract }) {
  if (!canvas || !container) return null;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let renderer;

  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'low-power',
    });
  } catch {
    showFallback(canvas, fallbackEl);
    return null;
  }

  if (!renderer.getContext()) {
    showFallback(canvas, fallbackEl);
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50);
  camera.position.set(0.25, 2.35, 7.6);
  camera.lookAt(0, 0.55, 0);

  // Soft sunlit toy-room lighting (3 lightweight lights, no expensive shadow maps)
  const hemiLight = new THREE.HemisphereLight(0xfff9eb, 0xd8eadf, 1.35);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff5de, 1.25);
  keyLight.position.set(4.5, 6.5, 5.5);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xe5f4ff, 0.45);
  fillLight.position.set(-5, 3, 2.5);
  scene.add(fillLight);

  // Root diorama group so gentle pointer parallax tilts the whole island smoothly
  const world = new THREE.Group();
  world.position.set(0, -0.35, 0);
  scene.add(world);

  // Shared materials (tactile matte clay/painted wood feel)
  const matClay = (color, roughness = 0.62) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.04 });

  const matWood = matClay(0xebcaa0, 0.72);
  const matGrass = matClay(0x66b889, 0.78);
  const matSoil = matClay(0xd8a373, 0.8);
  const matGreen = matClay(0x1f8a5b, 0.52);
  const matGold = matClay(0xf4be2a, 0.48);
  const matCoral = matClay(0xd9533f, 0.52);
  const matCream = matClay(0xfff8ea, 0.6);
  const matOrchidPetal = matClay(0xf3a6c8, 0.55);
  const matOrchidCore = matClay(0xf6c343, 0.45);
  const matCloud = matClay(0xffffff, 0.82);
  const matInk = matClay(0x1d2939, 0.4);

  // 1. Tactile wooden + grassy island base
  const islandGroup = new THREE.Group();
  const grassTop = new THREE.Mesh(new THREE.CylinderGeometry(2.55, 2.7, 0.42, 36), matGrass);
  grassTop.position.y = -0.18;
  islandGroup.add(grassTop);

  const woodBase = new THREE.Mesh(new THREE.CylinderGeometry(2.68, 2.35, 0.36, 36), matSoil);
  woodBase.position.y = -0.54;
  islandGroup.add(woodBase);
  world.add(islandGroup);

  // Track interactive toy groups for gentle raycast bounce & wobble
  const interactiveToys = [];

  function registerToy(group, label, basePos, baseRot = { x: 0, y: 0, z: 0 }) {
    const toy = {
      group,
      label,
      basePos: { x: basePos.x, y: basePos.y, z: basePos.z },
      baseRot: { x: baseRot.x, y: baseRot.y, z: baseRot.z },
      impulse: 0,
      velocity: 0,
      phase: Math.random() * Math.PI * 2,
      wobbleDir: 1,
    };
    group.userData.toy = toy;
    group.traverse((child) => {
      if (child.isMesh) {
        child.userData.toy = toy;
      }
    });
    interactiveToys.push(toy);
    return toy;
  }

  // Helper for chunky beveled-feel wooden blocks (box + soft corner frame)
  function createToyBlock(size, material, trimMaterial) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(size, size, size), material);
    g.add(body);
    const inset = new THREE.Mesh(
      new THREE.BoxGeometry(size * 0.72, size * 0.72, size * 1.03),
      trimMaterial
    );
    g.add(inset);
    const insetSide = new THREE.Mesh(
      new THREE.BoxGeometry(size * 1.03, size * 0.72, size * 0.72),
      trimMaterial
    );
    g.add(insetSide);
    return g;
  }

  // 2. Three stacked wooden educational blocks (left-center)
  const blockGreen = createToyBlock(0.92, matGreen, matCream);
  blockGreen.position.set(-1.18, 0.48, 0.32);
  blockGreen.rotation.y = 0.24;
  world.add(blockGreen);
  registerToy(blockGreen, 'Balok hijau bergoyang lembut', blockGreen.position, blockGreen.rotation);

  const blockCoral = createToyBlock(0.84, matCoral, matCream);
  blockCoral.position.set(-0.22, 0.44, 0.46);
  blockCoral.rotation.y = -0.18;
  world.add(blockCoral);
  registerToy(blockCoral, 'Balok merah hangat memantul pelan', blockCoral.position, blockCoral.rotation);

  const blockGold = createToyBlock(0.76, matGold, matCream);
  blockGold.position.set(-0.7, 1.28, 0.36);
  blockGold.rotation.y = 0.08;
  world.add(blockGold);
  registerToy(blockGold, 'Balok kuning di puncak ikut bergoyang', blockGold.position, blockGold.rotation);

  // Small wooden triangle roof resting on top of the gold block
  const roofMesh = new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.52, 4), matWood);
  roofMesh.position.set(0, 0.62, 0);
  roofMesh.rotation.y = Math.PI / 4;
  blockGold.add(roofMesh);

  // 3. Friendly wooden peg-doll buddy (right-front) with gently waving arm
  const buddyGroup = new THREE.Group();
  buddyGroup.position.set(1.12, 0.04, 0.52);
  buddyGroup.rotation.y = -0.32;

  const buddyBody = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.44, 0.88, 24), matCoral);
  buddyBody.position.y = 0.46;
  buddyGroup.add(buddyBody);

  const buddyCollar = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.06, 10, 20), matCream);
  buddyCollar.rotation.x = Math.PI / 2;
  buddyCollar.position.y = 0.88;
  buddyGroup.add(buddyCollar);

  const buddyHead = new THREE.Mesh(new THREE.SphereGeometry(0.38, 24, 20), matWood);
  buddyHead.position.y = 1.24;
  buddyGroup.add(buddyHead);

  // Friendly hat/cap in sunflower gold
  const buddyCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.39, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.52),
    matGold
  );
  buddyCap.position.y = 1.28;
  buddyGroup.add(buddyCap);

  // Simple cute eyes
  const eyeGeo = new THREE.SphereGeometry(0.042, 12, 12);
  const leftEye = new THREE.Mesh(eyeGeo, matInk);
  leftEye.position.set(-0.12, 1.24, 0.34);
  const rightEye = new THREE.Mesh(eyeGeo, matInk);
  rightEye.position.set(0.12, 1.24, 0.34);
  buddyGroup.add(leftEye, rightEye);

  // Waving arm pivot
  const waveArmPivot = new THREE.Group();
  waveArmPivot.position.set(0.34, 0.8, 0.05);
  const armMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.34, 8, 12), matWood);
  armMesh.position.set(0.14, 0.14, 0);
  armMesh.rotation.z = -0.6;
  waveArmPivot.add(armMesh);
  buddyGroup.add(waveArmPivot);

  // Resting left arm
  const leftArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.28, 8, 12), matWood);
  leftArm.position.set(-0.4, 0.62, 0.05);
  leftArm.rotation.z = 0.35;
  buddyGroup.add(leftArm);

  world.add(buddyGroup);
  registerToy(
    buddyGroup,
    'Teman mainan kayu melambaikan tangan menyapa',
    buddyGroup.position,
    buddyGroup.rotation
  );

  // 4. Blooming Anggrek (Orchid) flower honoring "BKB PAUD Anggrek 06"
  const orchidGroup = new THREE.Group();
  orchidGroup.position.set(0.32, 0.04, -0.58);

  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 1.22, 12), matGreen);
  stem.position.y = 0.61;
  orchidGroup.add(stem);

  const leafGeo = new THREE.SphereGeometry(0.24, 14, 10);
  const leafL = new THREE.Mesh(leafGeo, matGreen);
  leafL.scale.set(1.5, 0.32, 0.7);
  leafL.position.set(-0.24, 0.26, 0.05);
  leafL.rotation.z = 0.35;
  const leafR = new THREE.Mesh(leafGeo, matGreen);
  leafR.scale.set(1.5, 0.32, 0.7);
  leafR.position.set(0.24, 0.34, -0.04);
  leafR.rotation.z = -0.35;
  orchidGroup.add(leafL, leafR);

  const blossom = new THREE.Group();
  blossom.position.set(0, 1.28, 0.08);
  blossom.rotation.x = 0.22;
  const petalGeo = new THREE.SphereGeometry(0.22, 14, 12);
  for (let i = 0; i < 5; i += 1) {
    const angle = (i / 5) * Math.PI * 2 + Math.PI / 10;
    const petal = new THREE.Mesh(petalGeo, matOrchidPetal);
    petal.scale.set(1.15, 0.85, 0.38);
    petal.position.set(Math.cos(angle) * 0.24, Math.sin(angle) * 0.24, 0);
    petal.rotation.z = angle;
    blossom.add(petal);
  }
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 12), matOrchidCore);
  core.position.z = 0.07;
  blossom.add(core);
  orchidGroup.add(blossom);

  world.add(orchidGroup);
  registerToy(orchidGroup, 'Bunga anggrek bergoyang ceria', orchidGroup.position, orchidGroup.rotation);

  // 5. Soft pastel rainbow arch framing the background
  const rainbowGroup = new THREE.Group();
  rainbowGroup.position.set(0, 0.04, -1.35);
  const bands = [
    { radius: 2.25, color: 0xd9533f },
    { radius: 2.02, color: 0xf4be2a },
    { radius: 1.79, color: 0x2f8f63 },
  ];
  bands.forEach(({ radius, color }) => {
    const arc = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.11, 14, 42, Math.PI),
      matClay(color, 0.65)
    );
    rainbowGroup.add(arc);
  });
  world.add(rainbowGroup);

  // 6. Two fluffy clouds & one warm golden star floating softly above
  function createCloud(scale = 1) {
    const g = new THREE.Group();
    const parts = [
      [0, 0, 0, 0.34],
      [-0.3, -0.06, 0.04, 0.25],
      [0.3, -0.05, 0.02, 0.26],
      [0.1, 0.14, -0.04, 0.24],
    ];
    parts.forEach(([x, y, z, r]) => {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), matCloud);
      puff.position.set(x, y, z);
      g.add(puff);
    });
    g.scale.setScalar(scale);
    return g;
  }

  const cloudLeft = createCloud(0.95);
  cloudLeft.position.set(-2.05, 2.25, -0.75);
  world.add(cloudLeft);

  const cloudRight = createCloud(0.82);
  cloudRight.position.set(2.05, 2.05, -0.95);
  world.add(cloudRight);

  // 5-pointed rounded star extruded cleanly
  const starShape = new THREE.Shape();
  const outerR = 0.34;
  const innerR = 0.16;
  for (let i = 0; i < 10; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) starShape.moveTo(x, y);
    else starShape.lineTo(x, y);
  }
  starShape.closePath();

  const starGeo = new THREE.ExtrudeGeometry(starShape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.04,
    bevelThickness: 0.04,
  });
  starGeo.center();

  const starGroup = new THREE.Group();
  const starMesh = new THREE.Mesh(starGeo, matGold);
  starGroup.add(starMesh);
  starGroup.position.set(1.48, 2.2, 0.1);
  world.add(starGroup);
  registerToy(starGroup, 'Bintang emas berputar pelan', starGroup.position, starGroup.rotation);

  // Interaction & animation state
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2(99, 99);
  let targetTiltX = 0;
  let targetTiltY = 0;
  let hoveredToy = null;
  let userPaused = prefersReducedMotion.matches;
  let isVisible = true;
  let isTabVisible = !document.hidden;
  let elapsed = 0;
  let lastTime = performance.now();
  let rafId = null;

  function nudgeToy(toy, announce = true) {
    if (!toy) return;
    toy.velocity = 4.6;
    toy.wobbleDir *= -1;
    if (announce && typeof onInteract === 'function') {
      onInteract(toy.label);
    }
    ensureAnimatingOnce();
  }

  function updatePointerFromEvent(event) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const clientX = event.clientX;
    const clientY = event.clientY;
    pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    targetTiltY = pointerNdc.x * 0.16;
    targetTiltX = -pointerNdc.y * 0.07;
  }

  function pickToy() {
    raycaster.setFromCamera(pointerNdc, camera);
    const meshes = [];
    interactiveToys.forEach((toy) => {
      toy.group.traverse((c) => {
        if (c.isMesh) meshes.push(c);
      });
    });
    const hits = raycaster.intersectObjects(meshes, false);
    return hits.length ? hits[0].object.userData.toy : null;
  }

  const onPointerMove = (event) => {
    updatePointerFromEvent(event);
    const picked = pickToy();
    if (picked !== hoveredToy) {
      hoveredToy = picked;
      canvas.style.cursor = picked ? 'pointer' : 'grab';
      if (picked && !prefersReducedMotion.matches) {
        nudgeToy(picked, false);
      }
    }
  };

  const onPointerLeave = () => {
    hoveredToy = null;
    targetTiltX = 0;
    targetTiltY = 0;
    canvas.style.cursor = 'grab';
  };

  const onPointerDown = (event) => {
    updatePointerFromEvent(event);
    const picked = pickToy();
    if (picked) {
      nudgeToy(picked, true);
    } else {
      // Gently nudge all toys in sequence if user taps empty sky area
      triggerAllToys();
    }
  };

  canvas.addEventListener('pointermove', onPointerMove, { passive: true });
  canvas.addEventListener('pointerleave', onPointerLeave, { passive: true });
  canvas.addEventListener('pointerdown', onPointerDown, { passive: true });

  // Resize observer keeps aspect ratio crisp on phone, tablet, and desktop
  function handleResize() {
    const width = container.clientWidth || 320;
    const height = container.clientHeight || 280;
    camera.aspect = width / height;
    // Slightly widen view on narrow portrait containers so full diorama fits comfortably
    camera.fov = width < 420 ? 42 : 36;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    renderFrame(0);
  }

  const resizeObserver = new ResizeObserver(handleResize);
  resizeObserver.observe(container);

  // Auto-pause when hero scrolls offscreen
  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      isVisible = Boolean(entries[0]?.isIntersecting);
      syncLoop();
    },
    { threshold: 0.05 }
  );
  intersectionObserver.observe(container);

  const onVisibilityChange = () => {
    isTabVisible = !document.hidden;
    lastTime = performance.now();
    syncLoop();
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  const onReducedMotionChange = (e) => {
    userPaused = e.matches;
    syncLoop();
    renderFrame(0);
  };
  prefersReducedMotion.addEventListener('change', onReducedMotionChange);

  let oneShotFrames = 0;
  function ensureAnimatingOnce() {
    if (userPaused || prefersReducedMotion.matches) {
      oneShotFrames = 36;
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    }
  }

  function renderFrame(dt) {
    const idleRunning = !userPaused && !prefersReducedMotion.matches;
    if (idleRunning) {
      elapsed += dt;
    }

    // Gentle diorama parallax easing
    world.rotation.y += (targetTiltY - world.rotation.y) * Math.min(1, dt * 5 + 0.08);
    world.rotation.x += (targetTiltX - world.rotation.x) * Math.min(1, dt * 5 + 0.08);

    // Gentle ambient sway for clouds and waving hand when not paused
    if (idleRunning) {
      cloudLeft.position.y = 2.25 + Math.sin(elapsed * 0.9) * 0.07;
      cloudRight.position.y = 2.05 + Math.cos(elapsed * 0.8 + 1) * 0.06;
      waveArmPivot.rotation.z = Math.sin(elapsed * 2.6) * 0.28;
      blossom.rotation.z = Math.sin(elapsed * 1.1) * 0.08;
      starGroup.rotation.y = Math.sin(elapsed * 0.9) * 0.25;
    } else {
      waveArmPivot.rotation.z = 0.2;
    }

    // Spring physics for interactive nudged toys
    interactiveToys.forEach((toy) => {
      if (Math.abs(toy.impulse) > 0.001 || Math.abs(toy.velocity) > 0.001) {
        const springK = 54;
        const damping = 7.5;
        const accel = -springK * toy.impulse - damping * toy.velocity;
        toy.velocity += accel * dt;
        toy.impulse += toy.velocity * dt;
      } else {
        toy.impulse = 0;
        toy.velocity = 0;
      }

      const idleFloat = idleRunning ? Math.sin(elapsed * 1.3 + toy.phase) * 0.03 : 0;
      const bounceY = Math.max(0, toy.impulse * 0.12);
      toy.group.position.y = toy.basePos.y + idleFloat + bounceY;
      toy.group.rotation.z = toy.baseRot.z + toy.impulse * 0.075 * toy.wobbleDir;
    });

    renderer.render(scene, camera);
  }

  function tick(now) {
    const dt = Math.min(Math.max((now - lastTime) / 1000, 0), 0.05);
    lastTime = now;
    renderFrame(dt);

    const idleRunning = !userPaused && !prefersReducedMotion.matches && isVisible && isTabVisible;
    if (idleRunning) {
      rafId = requestAnimationFrame(tick);
    } else if (oneShotFrames > 0) {
      oneShotFrames -= 1;
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  }

  function syncLoop() {
    const shouldRun = !userPaused && !prefersReducedMotion.matches && isVisible && isTabVisible;
    if (shouldRun && !rafId) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    } else if (!shouldRun && rafId && oneShotFrames <= 0) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function triggerAllToys() {
    interactiveToys.forEach((toy, index) => {
      window.setTimeout(() => {
        nudgeToy(toy, false);
      }, index * 65);
    });
    if (typeof onInteract === 'function') {
      onInteract('Balok, bunga anggrek, bintang, dan teman mainan bergoyang lembut bersama');
    }
  }

  function setPaused(paused) {
    userPaused = Boolean(paused);
    syncLoop();
    renderFrame(0);
    return userPaused;
  }

  function isPaused() {
    return userPaused || prefersReducedMotion.matches;
  }

  // Hide static SVG fallback once WebGL renders cleanly
  if (fallbackEl) {
    fallbackEl.hidden = true;
  }
  canvas.hidden = false;
  handleResize();
  syncLoop();

  return {
    setPaused,
    isPaused,
    triggerAllToys,
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      prefersReducedMotion.removeEventListener('change', onReducedMotionChange);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('pointerdown', onPointerDown);
      renderer.dispose();
    },
  };
}

function showFallback(canvas, fallbackEl) {
  if (canvas) canvas.hidden = true;
  if (fallbackEl) fallbackEl.hidden = false;
}
