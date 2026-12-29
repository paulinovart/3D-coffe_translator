import * as THREE from "three";
import * as CANNON from "https://cdn.jsdelivr.net/npm/cannon-es@0.20.0/+esm";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { HDRLoader } from "three/addons/loaders/HDRLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { TextGeometry } from "three/addons/geometries/TextGeometry.js";
import { FontLoader } from "three/addons/loaders/FontLoader.js";
import { Vector3 } from "three";
import { CoffeeBean } from "./CoffeeBean";

let craftBag1, craftBag2, craftBag3, craftBag4, craftBag5, craftBag6;
let coffeBean, coffeeBeanModel, panneau, coffeButton,coffeButtonColor;
let britishTeaClickable,
  indianCoffeClickable,
  frenchChocolateClickable,
  norwegianLatteClickable,
  mexicanExpressoClickable,
  italianRistrettoClickable;
let coffeRecepies = [];
let coffeBeanBodies = [];
let coffeBeanMeshes = [];
let recepieHitboxMeshes = [];
let craftBags = [];
let currentStep = 2;
let selectedCraftBag;
let craftBagNewPos = new Vector3(0, 0, 0);
const testTextLog = document.getElementById("log");
const scene = new THREE.Scene(); // scene : comme le viewport ds blender
const viewport = {
  width: window.innerWidth,
  height: window.innerHeight,
};
/*
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
CAMERA
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
 */

const camera = new THREE.PerspectiveCamera(
  55, // field of view (fov) ==> focale de la camera
  viewport.width / viewport.height, // aspect ratio ()
  0.2, // plan de clip proche (near)  ==> à quel point on voit loin ou proche dans une scene
  1000 // plan de clip loin(far)
);
camera.position.set(1.7, 0.5, 0);
scene.add(camera);

/*
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
LUMIERE
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
 */

const ambLight = new THREE.AmbientLight(0xffffff, 1);
const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(2, 1, 0);
dirLight.target.position.set(0, 0, 0);
//camera.lookAt
dirLight.castShadow = true;
ambLight.castShadow = true;
scene.add(ambLight, dirLight);

/*
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
RENDERER
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
 */

const renderer = new THREE.WebGLRenderer(); // rendre ce que voit la camera
renderer.setSize(viewport.width, viewport.height); // taille du rendu, attention, ça doit etre coherent avec l'aspect ratio
document.body.appendChild(renderer.domElement); // ça crée un Canvas

/*
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
CONTROLS ET HELPERS
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
 */

const controls = new OrbitControls(camera, renderer.domElement);
controls.enablePan;
//controls.cursorStyle = "grab";
//controls.autoRotate = true;
controls.autoRotateSpeed = true;
controls.enableDamping = true;
const axesHelper = new THREE.AxesHelper(5);
scene.add(axesHelper);

/*
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
LOADING MANAGER
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
 */
const manager = new THREE.LoadingManager();

/*
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
RESIZE
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
 */

//camera.position.z = 0.7;
//camera.position.y = 0.5;

window.onresize = () => {
  viewport.width = window.innerWidth;
  viewport.height = window.innerHeight;
  camera.aspect = viewport.width / viewport.height;
  camera.updateProjectionMatrix();
  renderer.setSize(viewport.width, viewport.height);
  renderer.render(scene, camera); //il faut le mettre à chaque fois qu'il y a un nouveau parametre, comm le resize
};

const hdrLoader = new HDRLoader();
hdrLoader.load("/textures/image_envmap.hdr", (texture) => {
  texture.mapping = THREE.EquirectangularReflectionMapping;
  scene.environment = texture; // éclairage + reflets globaux
  scene.environmentIntensity = 1.0; // dispo depuis r163
  scene.background = texture; // optionnel si tu veux le voir en fond
});

/*
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
OBJECTS 3D
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
 */
const planeMaterial = new THREE.MeshBasicMaterial({
  color: 0x654321,
  side: THREE.DoubleSide,
});
const planeGeometry = new THREE.PlaneGeometry(2, 2);

const testPlane = new THREE.Mesh(planeGeometry, planeMaterial);
testPlane.rotateX(Math.PI / 2);
//scene.add(testPlane);

function setCurrentBagPos(hovered, craftBag) {
  // console.log(craftBag.children[0].userData.endPos, craftBag.position)
  // console.log("cb", typeof currentBag.userData.endPos, typeof currentBag.position)
  console.log(craftBag);

  if (craftBag === hovered) return craftBag.userData.endPos;
  else return craftBag.userData.initPos;

  // return (craftBag === hovered ? craftBag.userData.endPos : craftBag.userData.initPos);
}

/*
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
CHARGEMENT MODELES SAC CRAFT 3D
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
*/

const dracoloader = new DRACOLoader(manager);
dracoloader.setDecoderPath(
  "https://www.gstatic.com/draco/versioned/decoders/1.5.6/"
);

const loader = new GLTFLoader(manager);
loader.setDRACOLoader(dracoloader);
//sac de café n°1
loader.load("/models/sac_cafe_craft.glb", (gltf) => {
  craftBag1 = gltf.scene;
  craftBag1.name = "craft-bag-1";
  scene.add(craftBag1);
  craftBags.push(craftBag1);
  renderer.render(scene, camera);
});
//sac de café n°2
loader.load("/models/sac_cafe_craft.glb", (gltf) => {
  craftBag2 = gltf.scene;
  craftBag2.name = "craft-bag-2";
  scene.add(craftBag2);
  craftBags.push(craftBag2);
  renderer.render(scene, camera);
});
//sac de café n°3
loader.load("/models/sac_cafe_craft.glb", (gltf) => {
  craftBag3 = gltf.scene;
  craftBag3.name = "craft-bag-3";
  scene.add(craftBag3);
  craftBags.push(craftBag3);
  renderer.render(scene, camera);
});
//sac de café n°4
loader.load("/models/sac_cafe_craft.glb", (gltf) => {
  craftBag4 = gltf.scene;
  craftBag4.name = "craft-bag-4";
  scene.add(craftBag4);
  craftBags.push(craftBag4);
  renderer.render(scene, camera);
});
//sac de café n°5
loader.load("/models/sac_cafe_craft.glb", (gltf) => {
  craftBag5 = gltf.scene;
  craftBag5.name = "craft-bag-5";
  scene.add(craftBag5);
  craftBags.push(craftBag5);
  renderer.render(scene, camera);
});
//sac de café n°6
loader.load("/models/sac_cafe_craft.glb", (gltf) => {
  craftBag6 = gltf.scene;
  craftBag6.name = "craft-bag-6";
  scene.add(craftBag6);
  craftBags.push(craftBag6);
  renderer.render(scene, camera);
});
// pour regler les positions de base apres le load des modeles

manager.onLoad = () => {
  craftBag1.position.set(0.05, 0, 0.5);
  craftBag2.position.set(0.05, 0, 0.8);
  craftBag3.position.set(0.05, 0, 1.1);
  craftBag4.position.set(-0.2, 0.2, 0.5);
  craftBag5.position.set(-0.2, 0.2, 0.8);
  craftBag6.position.set(-0.2, 0.2, 1.1);

  for (const craftBag of craftBags) {
    craftBag.userData.initPos = craftBag.position.clone();

    craftBag.userData.endPos = setCraftBagEndPos(craftBag);
  }
};
/*
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
CHARGEMENT MODELE PANNEAU ET RECUP DES NOMS
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
*/

loader.load("/models/panneau.glb", (gltf) => {
  panneau = gltf.scene;
  scene.add(panneau);
  panneau.position.set(0, 0.3, -0.8);
  panneau.scale.set(0.5, 0.5, 0.5);
  renderer.render(scene, camera);

  //recuperer les elements de la scene
  panneau.traverse((child) => {
    if (child.name === "INDIAN_TEXT") {
      indianCoffeClickable = child;

      const recepieHitboxGeometry = new THREE.BoxGeometry(12, 0.25, 1.5); // Larger bounds
      const recepieHitboxMaterial = new THREE.MeshBasicMaterial({
        visible: false,
        color: new THREE.Color(0xff0000),
      });
      const recepieHitboxMesh = new THREE.Mesh(
        recepieHitboxGeometry,
        recepieHitboxMaterial
      );
      recepieHitboxMesh.userData.targetMesh = child;
      recepieHitboxMesh.position.set(5, 1, 0); // Shift origin to the left of the plane
      child.add(recepieHitboxMesh);

      recepieHitboxMeshes.push(recepieHitboxMesh);

      coffeRecepies.push(indianCoffeClickable);
    }

    if (child.name === "BRITISH_TEXT") {
      britishTeaClickable = child;

      const recepieHitboxGeometry = new THREE.BoxGeometry(12, 0.25, 2); // Larger bounds
      const recepieHitboxMaterial = new THREE.MeshBasicMaterial({
        visible: false,
      });
      const recepieHitboxMesh = new THREE.Mesh(
        recepieHitboxGeometry,
        recepieHitboxMaterial
      );
      recepieHitboxMesh.userData.targetMesh = child;
      recepieHitboxMesh.position.set(5, 0, 0); // Shift origin to the left of the plane
      // child.add(recepieHitboxMesh);

      // recepieHitboxMeshes.push(recepieHitboxMesh);

      // coffeRecepies.push(britishTeaClickable);
    }

    if (child.name === "FRENCH_TEXT") {
      frenchChocolateClickable = child;

      const recepieHitboxGeometry = new THREE.BoxGeometry(12, 0.25, 2); // Larger bounds
      const recepieHitboxMaterial = new THREE.MeshBasicMaterial({
        visible: false,
      });
      const recepieHitboxMesh = new THREE.Mesh(
        recepieHitboxGeometry,
        recepieHitboxMaterial
      );
      recepieHitboxMesh.userData.targetMesh = child;
      recepieHitboxMesh.position.set(5, 0, 0); // Shift origin to the left of the plane
      // child.add(recepieHitboxMesh);

      // recepieHitboxMeshes.push(recepieHitboxMesh);

      // coffeRecepies.push(frenchChocolateClickable);
    }

    if (child.name === "MEXICAN_TEXT") {
      mexicanExpressoClickable = child;

      const recepieHitboxGeometry = new THREE.BoxGeometry(12, 0.25, 2); // Larger bounds
      const recepieHitboxMaterial = new THREE.MeshBasicMaterial({
        visible: false,
      });
      const recepieHitboxMesh = new THREE.Mesh(
        recepieHitboxGeometry,
        recepieHitboxMaterial
      );
      recepieHitboxMesh.userData.targetMesh = child;
      recepieHitboxMesh.position.set(5, 0, 0); // Shift origin to the left of the plane
      // child.add(recepieHitboxMesh);

      // recepieHitboxMeshes.push(recepieHitboxMesh);

      // coffeRecepies.push(mexicanExpressoClickable);
    }

    if (child.name === "ITALIAN_TEXT") {
      italianRistrettoClickable = child;

      const recepieHitboxGeometry = new THREE.BoxGeometry(12, 0.25, 2); // Larger bounds
      const recepieHitboxMaterial = new THREE.MeshBasicMaterial({
        visible: false,
      });
      const recepieHitboxMesh = new THREE.Mesh(
        recepieHitboxGeometry,
        recepieHitboxMaterial
      );
      recepieHitboxMesh.userData.targetMesh = child;
      recepieHitboxMesh.position.set(5, 0, 0); // Shift origin to the left of the plane
      // child.add(recepieHitboxMesh);

      // recepieHitboxMeshes.push(recepieHitboxMesh);

      // coffeRecepies.push(italianRistrettoClickable);
    }

    if (child.name === "NORWEGIAN_TEXT") {
      norwegianLatteClickable = child;

      const recepieHitboxGeometry = new THREE.BoxGeometry(12, 0.25, 2); // Larger bounds
      const recepieHitboxMaterial = new THREE.MeshBasicMaterial({
        visible: false,
      });
      const recepieHitboxMesh = new THREE.Mesh(
        recepieHitboxGeometry,
        recepieHitboxMaterial
      );
      recepieHitboxMesh.userData.targetMesh = child;
      recepieHitboxMesh.position.set(5, 0, 0); // Shift origin to the left of the plane
      child.add(recepieHitboxMesh);
      recepieHitboxMeshes.push(recepieHitboxMesh);

      coffeRecepies.push(norwegianLatteClickable);
    }
  });
  //console.log(coffeRecepies,"coffe recepies ");
});

/*
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
CHARGEMENT MODELES GRAIN CAFE
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
*/

loader.load("/models/coffee_bean.glb", (gltf) => {
  coffeeBeanModel = gltf.scene;
});

/*
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
CHARGEMENT MODELE MACHINE A CAFE
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
*/

loader.load("/models/coffeemachine_onofff.glb", (gltf) => {
  //console.log(gltf.scene)
  let coffeMachine = gltf.scene;

  console.log(coffeMachine);
  coffeMachine.traverse((child) => {
    //Cylinder011
    if (child.name === "Cylinder013") {
      coffeButton = child;
    } //rempklacer plus tard avec le nom du boutton on/off

    if (child.name === "OnOff"){
      coffeButtonColor = child;
    }

    //const redButtonMaterial = new THREE.MeshStandardMaterial({ color: 0xff0000 });
  });

  scene.add(coffeMachine);
  coffeMachine.position.set(-0.9, 0, 0);
  coffeMachine.scale.set(0.9, 0.9, 0.9);
  renderer.render(scene, camera);
});

/*
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
CHARGEMENT MODELE COMPTOIR
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
*/

loader.load("/models/counter1.glb", (gltf) => {
  let counter1 = gltf.scene;
  scene.add(counter1);
  renderer.render(scene, camera);
  counter1.position.set(-1, -0.63, 0);
});


/*
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
CHARGEMENT MODELE POSTIT
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
*/
loader.load("/models/postit.glb", (gltf) => {
  let postit_holder = gltf.scene;
  scene.add(postit_holder);
  renderer.render(scene, camera);
  postit_holder.position.set(-1, -0.63, 0);
});




/*
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
CHARGEMENT MODELE BACKGROUND
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
*/

loader.load("/models/background.glb", (gltf) => {
  let background = gltf.scene;
  scene.add(background);
  renderer.render(scene, camera);
  background.position.set(-1, -0.65, 0);
});

/*
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
TEXTE SUR LE POSTIT
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
*/

//

//texte
const postitTextCanvas = document.createElement("canvas");
postitTextCanvas.width = 300;
postitTextCanvas.height = 300;

const ctx = postitTextCanvas.getContext("2d");

const textTexture = new THREE.CanvasTexture(postitTextCanvas);

const textPlane = new THREE.Mesh(
  new THREE.PlaneGeometry(0.30, 0.30),
  new THREE.MeshBasicMaterial({
    color: 0x000000,
    map: textTexture,
    transparent: true,
    side: THREE.DoubleSide,
  })
);

scene.add(textPlane);
textPlane.position.set(0.42, 0.158, 0.5);//( profondeur ; hauteur ; gauche droite)
textPlane.rotateY(THREE.MathUtils.degToRad(109));
textPlane.rotateX(THREE.MathUtils.degToRad(-15));
let typedText = "";

function updateText() {
  ctx.clearRect(0, 0, postitTextCanvas.width, postitTextCanvas.height);
  ctx.fillStyle = "white";
  ctx.font = "20px Arial";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";

  const formattedText = typedText.replace(/(.{10})/g, "$1\n");
  const lines = formattedText.split("\n");
  const lineHeight = 24;
  lines.forEach((line, index) => {
    ctx.fillText(
      line,
      postitTextCanvas.width / 2,
      postitTextCanvas.height / 2 + index * lineHeight
    );
  });

  textTexture.needsUpdate = true;
}

window.addEventListener("keydown", (e) => {
  if (currentStep !== 2) return;
  console.log(coffeeBeanModel);
  const coffeBeanMesh = new CoffeeBean(coffeeBeanModel, scene);
  console.log(coffeBeanMeshes);

  coffeBeanMeshes.push(coffeBeanMesh);
  //testTextLog.textContent += ` ${e.key}`;
  //console.log(e.key);
  typedText += e.key;
  updateText();

});


// const fontLoader = new FontLoader();
// const font = await fontLoader.loadAsync( 'fonts/helvetiker_regular.typeface.json' );
// const fontGeometry = new TextGeometry( 'Hello three.js!', {
// 	font: 'sans-serif',
// 	size: 80,
// 	depth: 5,
// 	curveSegments: 12
// } );

// scene.add(fontGeometry)

/*
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
AJOUT DE LA PHYSIQUE AVEC CANNON-ES
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
*/

const world = new CANNON.World({
  gravity: new CANNON.Vec3(0, -9.81, 0),
});

const groundPhysMat = new CANNON.Material();
const groundBody = new CANNON.Body({
  shape: new CANNON.Box(new CANNON.Vec3(10, 0.1, 10)),
  //shape: new CANNON.Box (new CANNON.Vec3(10,10,.1)),
  type: CANNON.Body.STATIC,
  material: groundPhysMat,
});

world.addBody(groundBody);
//groundBody.quaternion.setFromEuler(-Math.PI/2,0,0)

const timeStep = 1 / 60;
const coffeBeanPhysMat = new CANNON.Material();
const coffeBeanBody = new CANNON.Body({
  mass: 10,
  shape: new CANNON.Cylinder(1, 1, 1, 16),

  position: new CANNON.Vec3(0, 4, 0),
  material: coffeBeanPhysMat,
});

world.addBody(coffeBeanBody);
coffeBeanBodies.push(coffeBeanBody);

/*
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
RAYCASTER AU HOVER
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
 */
const mouse = new THREE.Vector2(10, 10);
const raycaster = new THREE.Raycaster(undefined, undefined);
let hovered = null;
window.addEventListener("pointermove", (event) => {
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
});
/*
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
ETAPE 1 ==> selection sac
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
 */

window.addEventListener("click", () => {
  if (currentStep !== 0) return; // ==> si l'etape n'est pas 1, arrete la fonction
  raycaster.setFromCamera(mouse, camera);
  const hits = raycaster.intersectObjects(craftBags, true);
  if (hits.length > 0) {
    selectedCraftBag = getCraftBag(hits[0].object);
    console.log("sac selectionné :", selectedCraftBag);
    console.log(currentStep);
    changeStep();
  }
});

/*
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
ETAPE 2 ==> selection recette
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
 */

window.addEventListener("click", () => {
  if (currentStep !== 1) return;
  raycaster.setFromCamera(mouse, camera);
  const recepieHits = raycaster.intersectObjects(recepieHitboxMeshes, true);

  if (recepieHits.length > 0) {
    // console.log("children ", recepieHits);
    console.log(recepieHitboxMeshes, "coffe recepies ");
    const selectedRecepie = recepieHits[0].object.parent;

    console.log("recette sélectionnée : ", selectedRecepie);
    console.log(currentStep);

    selectedRecepie.position.x -= 0.01;
    changeStep();
  }
});

/*
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
ETAPE 3 ==> appui dur le boutton on/off
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
 */
window.addEventListener("click", () => {
  if (currentStep !== 2) return; // ==> si l'etape n'est pas 2, arrete la fonction
  raycaster.setFromCamera(mouse, camera);
  const buttonHits = raycaster.intersectObjects(scene.children);

  if (buttonHits.length > 0) {
    const buttonClicked = buttonHits[0].object;
    if (buttonClicked.name === "Cylinder013") {
      console.log("clic bouton", coffeButton);
      coffeButton.position.x = coffeButton.position.x - 0.005;
      coffeButtonColor.material = new THREE.MeshStandardMaterial({ color: 0xff2c2c });
      changeStep();
    }
    console.log("typedText", typedText);
    console.log(currentStep);
  }
});

coffeButton;

/*
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
FONCTION CHANGEMENT ETAPES
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
 */

function changeStep() {
  currentStep += 1;

  // switch (newStep) {

  //   case 2:
  //     afficherFenetre();
  //     break;

  //   case 3:
  //     lancerAnimation();
  //     break;

  //   case 4:
  //     console.log("Fin du jeu !");
  //     break;
  // }
}

/*
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
ANIMATE
-------------------------------------------------------------------------------------------------------------------------
-------------------------------------------------------------------------------------------------------------------------
 */



function setCraftBagEndPos(craftBag) {
  return new Vector3(
    craftBag.position.x,
    craftBag.position.y + 0.1,
    craftBag.position.z
  );
}

function getCraftBag(object) {
  while (object && !craftBags.includes(object)) {
    object = object.parent;
  }

  return object;
}

function animate(time) {
  world.step(timeStep);

  raycaster.setFromCamera(mouse, camera);
  const hits = raycaster.intersectObjects(craftBags, true);
  hovered = hits.length > 0 ? getCraftBag(hits[0].object) : null;

  for (const craftBag of craftBags) {
    if (!craftBag.userData.initPos || !craftBag.userData.endPos) {
      continue;
    }
    const target =
      hovered === craftBag
        ? craftBag.userData.endPos
        : craftBag.userData.initPos;

    craftBag.position.lerp(target, 0.25);
  }

  // ------- LES GRAINS DE CAFÉ QUI TOMBENT À LEUR APPARITION ------------- Attzention, si je peux, changer avec de la physique

  controls.update();
  renderer.render(scene, camera);
}

//RENDERER

renderer.setAnimationLoop(animate);
renderer.render(scene, camera);
