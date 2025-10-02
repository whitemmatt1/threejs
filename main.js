import * as THREE from 'three';
// Color Palette
// 0x1B3C53
// 0x234C6A
// 0x456882
// 0xD2C1B6

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );

const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
renderer.setClearColor( 0x1B3C53 ); // background color
document.body.appendChild( renderer.domElement );

// cube
const geometry = new THREE.BoxGeometry( 1, 1, 1 );
function makeInstance(geometry, color, x) {
  const material = new THREE.MeshPhongMaterial({color});
 
  const cube = new THREE.Mesh(geometry, material);
  scene.add(cube);
 
  cube.position.y = -x;
 
  return cube;
}
const cubes = [
    makeInstance(geometry, 0x234C6A, -2),
    makeInstance(geometry, 0x456882,  0),
    makeInstance(geometry, 0xD2C1B6,  2),
];

// light
const color = 0xFFFFFF;
const intensity = 3;
const light = new THREE.DirectionalLight(color, intensity);
light.position.set(-1, 2, 4);
scene.add(light);

camera.position.z = 5;

function render(time) {
    time *= 0.001;

    cubes.forEach((cube, ndx) => {
        const speed = 1 + ndx * .1;
        const rot = time * speed;
        cube.rotation.x = rot;
        cube.rotation.y = rot;
    });
    renderer.render( scene, camera );
}
renderer.setAnimationLoop( render );
