function drawPortrait(face, portrait = document.getElementById("matches")) {

  portrait.replaceChildren();


  // Place individual facial features

  function add(feature, x, y, width, height, flip = false) {
    if (!feature) return;
    const img = new Image();

    img.src = feature.image;
    img.alt = "";

    Object.assign(img.style, {
      left: x + "%",
      top: y + "%",
      width: width + "%",
      height: height + "%",
      transform:
        "translate(-50%, -50%)" +
        (flip ? " scaleX(-1)" : "")
    });

    portrait.append(img);
  }


  // Ears

  const flipEar = [1, 2, 3, 4, 7, 8]
    .includes(face.ears?.imageNumber);

  add(face.ears, 9, 51, 12, 30, flipEar);
  add(face.ears, 91, 51, 12, 30, !flipEar);


  // Eyebrows

  add(face.eyebrows, 32, 33, 29, 12);
  add(face.eyebrows, 68, 33, 29, 12, true);


  // Eyes

  add(face.eyes, 32, 45, 25, 11);
  add(face.eyes, 68, 45, 25, 11, true);


  // Nose

   if (face.noses?.imageNumber === 24) {

  // Water Deer Nose
  add(face.noses, 50, 50, 30, 41);

    } else if (face.noses?.imageNumber === 23) {

    // Orangutan Nose
    add(face.noses, 52.7, 52, 42, 42);

    } else {

    // Default nose
    add(face.noses, 50, 54, 21, 29);

    }


  // Mouth

  add(face.mouths, 50, 72, 22, 9);


  portrait.setAttribute(
    "aria-label",
    Object.values(face).map(f => f.name).join(", ")
  );

}