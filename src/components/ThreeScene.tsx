import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { type Shape2D } from "../types/shapes";

interface Props {
  shape: Shape2D | null;
}

const ThreeScene: React.FC<Props> = ({ shape }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!shape || !mountRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 800 / 500, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer();

    renderer.setSize(800, 500);
    mountRef.current.innerHTML = "";
    mountRef.current.appendChild(renderer.domElement);

    camera.position.z = 200;

    const shape2D = new THREE.Shape();

    if (shape.type === "rectangle") {
      shape2D.moveTo(0, 0);
      shape2D.lineTo(shape.width, 0);
      shape2D.lineTo(shape.width, shape.height);
      shape2D.lineTo(0, shape.height);
      shape2D.lineTo(0, 0);
    }

    if (shape.type === "square") {
      shape2D.moveTo(0, 0);
      shape2D.lineTo(shape.size, 0);
      shape2D.lineTo(shape.size, shape.size);
      shape2D.lineTo(0, shape.size);
      shape2D.lineTo(0, 0);
    }

    if (shape.type === "circle") {
      shape2D.absarc(0, 0, shape.radius, 0, Math.PI * 2, false);
    }

    const geometry = new THREE.ExtrudeGeometry(shape2D, {
      depth: 20,
      bevelEnabled: false,
    });

    const material = new THREE.MeshNormalMaterial();
    const mesh = new THREE.Mesh(geometry, material);

    scene.add(mesh);

    const animate = () => {
      requestAnimationFrame(animate);
      mesh.rotation.x += 0.01;
      mesh.rotation.y += 0.01;
      renderer.render(scene, camera);
    };

    animate();
  }, [shape]);

  return <div ref={mountRef}></div>;
};

export default ThreeScene;