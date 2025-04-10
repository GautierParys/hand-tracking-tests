"use strict"

let handPose;
let video;
let hands = [];

const modelOption = {
  maxHands: 1,
  flipped: true,
  runtime: "mediapipe",
  modelType: "full",
  detectorModelUrl: undefined, //default to use the tf.hub model
  landmarkModelUrl: undefined, //default to use the tf.hub model
};


function preload() {
  handPose = ml5.handPose(modelOption);
  img = loadImage(imgProperty.link);
  trashCan = loadImage("images/trash.png");
}

function setup() {
  const height = windowHeight;
  const width = height * (16 / 9);

  const heightRatio = height / 480;
  const widthRatio = width / 640;
  createCanvas(width, height);

  video = createCapture(VIDEO, { flipped: true });
  video.size(width, height);
  video.hide();

  handPose.detectStart(video, gotHands);
}

function draw() {
  const height = windowHeight;
  const width = height * (16 / 9);

  const heightRatio = height / 480;
  const widthRatio = width / 640;
  background(220);
  noStroke();
  fill(0, 255, 0);

  image(video, 0, 0, width, height); // Affiche la vidéo de la camera

  if (hands.length > 0) {
    // Met les informations de l'index et du pouce dans deux objets (finger = index, thumb = pouce)
    let finger = hands[0].index_finger_tip;
    let thumb = hands[0].thumb_tip;

    // Calcule la distance entre l'index et le pouce
    let distance = dist(finger.x * widthRatio, finger.y * heightRatio, thumb.x * widthRatio, thumb.y * heightRatio);

    // Regarde si la distance entre l'index et le pouce est inférieure à 35
    if (distance <= 35) {
      // Place un cercle sur le bout de l'index lorsque la condition est vraie
      circle(finger.x * widthRatio, finger.y * heightRatio, 60);
    }


    // Met des points vert sur chaque partie de la main trackée par ml5js
    let hand = hands[0];  // Place les informations de la première main détectée par le model dans l'objet hand
    if (hand.confidence > 0.1) {  //Si le model a une confiance supréieure à 0.1 / 1 par rapport à la détection de la main
      for (let i = 0; i < hand.keypoints.length; i++) { // Boucle à travers tout les keypoint (points détectés de la main)
        let keypoint = hand.keypoints[i]; // Place le keypoint actuel de la boucle dans un objet nommé "keypoint"
        circle(keypoint.x * widthRatio, keypoint.y * heightRatio, 10); // Place un cercle vert à la position x, y de ce keypoint afin de le visualiser
      }
    }



  }
}

// Permet de retourner les résultats du tracking de la main dans l'objet hands pour pouvoir les réutiliser
function gotHands(results) {
  hands = results;
  console.log(hands);
}