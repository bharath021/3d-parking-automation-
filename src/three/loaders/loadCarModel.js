// src/three/loaders/loadCarModel.js
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

let _loader;
export function loadCarModel(url) {
  if (!_loader) _loader = new GLTFLoader();
  return new Promise((resolve, reject) => {
    _loader.load(
      url,
      (gltf) => resolve(gltf),
      undefined,
      (err) => reject(err)
    );
  });
}