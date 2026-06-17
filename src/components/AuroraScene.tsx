import { useEffect, useRef } from "react";
import * as THREE from "three";

type Disposable = { dispose: () => void };

function makeScreenTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const gradient = ctx.createLinearGradient(0, 0, 512, 320);
    gradient.addColorStop(0, "#06191d");
    gradient.addColorStop(0.52, "#0a1118");
    gradient.addColorStop(1, "#22170a");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 320);

    ctx.strokeStyle = "rgba(155, 248, 255, 0.24)";
    ctx.lineWidth = 1;
    for (let x = 24; x < 512; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 320);
      ctx.stroke();
    }
    for (let y = 24; y < 320; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }

    ctx.fillStyle = "#9bf8ff";
    ctx.font = "700 24px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText("~/portfolio", 34, 50);

    const lines = [
      ["const", "profile", "=", "{ frontend, mobile, cloud }"],
      ["await", "build", "(", "'accessible-ui'", ")"],
      ["render", "(", "<ThreeScene />", ")"],
      ["git", "commit", "-m", "'polish interactions'"],
    ];

    ctx.font = "600 20px ui-monospace, SFMono-Regular, Menlo, monospace";
    lines.forEach((parts, index) => {
      const y = 102 + index * 42;
      let x = 34;
      parts.forEach((part, partIndex) => {
        ctx.fillStyle = partIndex === 0 ? "#fff3c4" : partIndex === 1 ? "#9bf8ff" : "#d6d6dc";
        ctx.fillText(part, x, y);
        x += ctx.measureText(part).width + 12;
      });
    });

    ctx.fillStyle = "rgba(155, 248, 255, 0.95)";
    ctx.fillRect(34, 282, 12, 24);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function roundedBox(width: number, height: number, depth: number, radius = 0.08, segments = 5) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;

  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);

  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: segments,
    bevelSize: radius * 0.35,
    bevelThickness: radius * 0.35,
  });
}

export function AuroraScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const disposables: Disposable[] = [];
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x050608, 7.5, 18);

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 1.65, 8.2);
    camera.lookAt(0, 0.05, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.appendChild(renderer.domElement);

    const workstation = new THREE.Group();
    workstation.rotation.set(-0.06, -0.38, 0);
    scene.add(workstation);

    const metal = new THREE.MeshStandardMaterial({
      color: 0x101820,
      roughness: 0.42,
      metalness: 0.44,
      emissive: 0x071216,
      emissiveIntensity: 0.24,
    });
    const glass = new THREE.MeshPhysicalMaterial({
      color: 0x0b1a20,
      roughness: 0.14,
      metalness: 0.08,
      transmission: 0.12,
      thickness: 0.8,
      clearcoat: 0.85,
      emissive: 0x10353d,
      emissiveIntensity: 0.58,
      transparent: true,
      opacity: 0.9,
    });
    const cyan = new THREE.MeshStandardMaterial({
      color: 0x9bf8ff,
      roughness: 0.32,
      metalness: 0.28,
      emissive: 0x15535c,
      emissiveIntensity: 0.75,
    });
    const amber = new THREE.MeshStandardMaterial({
      color: 0xffd36d,
      roughness: 0.3,
      metalness: 0.34,
      emissive: 0x5a3104,
      emissiveIntensity: 0.48,
    });
    const keyMaterial = new THREE.MeshStandardMaterial({
      color: 0x11151b,
      roughness: 0.58,
      metalness: 0.12,
      emissive: 0x071015,
      emissiveIntensity: 0.18,
    });
    disposables.push(metal, glass, cyan, amber, keyMaterial);

    const monitorFrameGeometry = roundedBox(3.35, 2.1, 0.16, 0.12, 6);
    const screenGeometry = new THREE.PlaneGeometry(2.92, 1.66);
    const standGeometry = new THREE.BoxGeometry(0.28, 0.78, 0.18);
    const footGeometry = roundedBox(1.54, 0.18, 0.86, 0.08, 5);
    const keyboardGeometry = roundedBox(3.25, 0.24, 1.02, 0.08, 5);
    const keyGeometry = roundedBox(0.2, 0.055, 0.16, 0.025, 3);
    const trackpadGeometry = roundedBox(0.88, 0.04, 0.32, 0.035, 3);
    const nodeGeometry = new THREE.SphereGeometry(0.09, 18, 14);
    const cableGeometry = new THREE.TorusGeometry(2.2, 0.01, 16, 160);
    const tokenGeometry = new THREE.CapsuleGeometry(0.04, 0.36, 8, 16);
    disposables.push(
      monitorFrameGeometry,
      screenGeometry,
      standGeometry,
      footGeometry,
      keyboardGeometry,
      keyGeometry,
      trackpadGeometry,
      nodeGeometry,
      cableGeometry,
      tokenGeometry,
    );

    const screenTexture = makeScreenTexture();
    const screenMaterial = new THREE.MeshBasicMaterial({
      map: screenTexture,
      transparent: true,
      opacity: 0.96,
    });
    disposables.push(screenTexture, screenMaterial);

    const monitor = new THREE.Group();
    const frame = new THREE.Mesh(monitorFrameGeometry, metal);
    frame.position.z = -0.08;
    frame.castShadow = true;
    frame.receiveShadow = true;
    const screen = new THREE.Mesh(screenGeometry, screenMaterial);
    screen.position.set(0, 0.02, 0.03);
    const glassLayer = new THREE.Mesh(screenGeometry, glass);
    glassLayer.position.set(0, 0.02, 0.045);
    glassLayer.scale.set(1.01, 1.01, 1);
    monitor.add(frame, screen, glassLayer);
    monitor.position.set(0, 0.72, 0);
    workstation.add(monitor);

    const stand = new THREE.Mesh(standGeometry, metal);
    stand.position.set(0, -0.52, -0.04);
    stand.castShadow = true;
    workstation.add(stand);

    const foot = new THREE.Mesh(footGeometry, metal);
    foot.position.set(0, -1.0, 0.04);
    foot.rotation.x = Math.PI / 2;
    foot.castShadow = true;
    foot.receiveShadow = true;
    workstation.add(foot);

    const keyboard = new THREE.Mesh(keyboardGeometry, metal);
    keyboard.position.set(0, -1.48, 0.92);
    keyboard.rotation.x = -0.32;
    keyboard.castShadow = true;
    keyboard.receiveShadow = true;
    workstation.add(keyboard);

    const keys: THREE.Mesh[] = [];
    for (let row = 0; row < 4; row += 1) {
      for (let col = 0; col < 10; col += 1) {
        const key = new THREE.Mesh(keyGeometry, keyMaterial);
        key.position.set(-1.28 + col * 0.28 + (row % 2) * 0.04, -1.39 + row * 0.075, 1.08 - row * 0.18);
        key.rotation.x = -0.32;
        key.castShadow = true;
        keys.push(key);
        workstation.add(key);
      }
    }

    const trackpad = new THREE.Mesh(trackpadGeometry, glass);
    trackpad.position.set(0.9, -1.12, 0.36);
    trackpad.rotation.x = -0.32;
    workstation.add(trackpad);

    const orbit = new THREE.Mesh(cableGeometry, cyan);
    orbit.position.set(0, 0.03, 0.05);
    orbit.rotation.set(1.12, 0.18, 0.18);
    workstation.add(orbit);

    const nodes: THREE.Mesh[] = [];
    const nodePositions = [
      [-1.75, 1.74, 0.08],
      [1.75, 1.42, 0.08],
      [-1.96, -0.25, 0.12],
      [1.92, -0.44, 0.12],
      [0.52, 2.0, -0.18],
    ] as const;
    nodePositions.forEach(([x, y, z], index) => {
      const node = new THREE.Mesh(nodeGeometry, index % 2 ? amber : cyan);
      node.position.set(x, y, z);
      node.castShadow = true;
      nodes.push(node);
      workstation.add(node);
    });

    const lineGeometry = new THREE.BufferGeometry().setFromPoints([
      nodes[0].position,
      nodes[4].position,
      nodes[4].position,
      nodes[1].position,
      nodes[0].position,
      nodes[2].position,
      nodes[1].position,
      nodes[3].position,
      nodes[2].position,
      nodes[3].position,
    ]);
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x9bf8ff,
      transparent: true,
      opacity: 0.36,
    });
    const graph = new THREE.LineSegments(lineGeometry, lineMaterial);
    workstation.add(graph);
    disposables.push(lineGeometry, lineMaterial);

    const tokens: THREE.Mesh[] = [];
    [-1.1, -0.55, 0, 0.55, 1.1].forEach((x, index) => {
      const token = new THREE.Mesh(tokenGeometry, index % 2 ? amber : cyan);
      token.position.set(x, 1.86 + Math.sin(index) * 0.08, 0.22);
      token.rotation.z = Math.PI / 2;
      token.castShadow = true;
      tokens.push(token);
      workstation.add(token);
    });

    const cyanLight = new THREE.PointLight(0x76f6ff, 4.1, 14);
    cyanLight.position.set(-3.2, 2.7, 4.3);
    const amberLight = new THREE.PointLight(0xffd08a, 2.1, 12);
    amberLight.position.set(3, 1.6, 3.8);
    const white = new THREE.DirectionalLight(0xffffff, 1.25);
    white.position.set(-2, 5.2, 4.8);
    white.castShadow = true;
    white.shadow.mapSize.set(1024, 1024);
    scene.add(cyanLight, amberLight, white, new THREE.AmbientLight(0x9bc8ff, 0.36));

    const resize = () => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      workstation.scale.setScalar(width < 760 ? 0.72 : 1);
      workstation.position.x = width < 760 ? 1.15 : width < 900 ? 0.55 : 1.0;
      workstation.position.y = width < 760 ? -0.35 : -0.04;
    };

    let frameTime = 0;
    let raf = 0;
    const animate = () => {
      frameTime += 0.014;
      workstation.rotation.y = -0.38 + Math.sin(frameTime * 0.32) * 0.07;
      workstation.rotation.x = -0.06 + Math.sin(frameTime * 0.22) * 0.025;
      orbit.rotation.z += 0.004;
      graph.rotation.z = Math.sin(frameTime * 0.7) * 0.025;
      nodes.forEach((node, index) => {
        node.scale.setScalar(1 + Math.sin(frameTime * 2.1 + index) * 0.18);
      });
      tokens.forEach((token, index) => {
        token.position.y = 1.86 + Math.sin(frameTime * 1.9 + index * 0.65) * 0.11;
        token.rotation.y += 0.018;
      });
      keys.forEach((key, index) => {
        key.position.y += Math.sin(frameTime * 2.4 + index * 0.42) * 0.0008;
      });
      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };

    resize();
    animate();
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      mount.removeChild(renderer.domElement);
      disposables.forEach((item) => item.dispose());
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="aurora-scene workstation-scene" aria-hidden="true" />;
}
