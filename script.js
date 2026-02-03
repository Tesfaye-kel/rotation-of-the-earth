// Three.js setup
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Create Earth sphere
const geometry = new THREE.SphereGeometry(1, 64, 64);
const texture = new THREE.TextureLoader().load('earth.jpg');
const material = new THREE.MeshLambertMaterial({ map: texture });
const earth = new THREE.Mesh(geometry, material);
scene.add(earth);

// Add lighting
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(1, 1, 1).normalize();
scene.add(light);

// Position camera
camera.position.z = 3;

// Animation loop
let rotationSpeed = 0.03; // Default rotation speed (tripled)
function animate() {
    requestAnimationFrame(animate);
    earth.rotation.y += rotationSpeed;
    renderer.render(scene, camera);
}
animate();

// Function to change rotation speed
document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp') {
        rotationSpeed = 0.02; // Faster
    } else if (event.key === 'ArrowDown') {
        rotationSpeed = 0.005; // Slower
    }
});

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
