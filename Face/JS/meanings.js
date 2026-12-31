async function showMeanings(face) {

  lastFace = face;

  showCharacteristics();

  const list = document.getElementById("featureNames");

  

  const items = Object.values(face);

  list.textContent = items.map(f => f.name).join(" · ");

  try {

    const response = await fetch("translations/en.json");

    if (!response.ok) {
      throw new Error("Missing en.json");
    }

    const { features } = await response.json();


    // Generate individual entries

    const rows = items.map(f => {

      const id = f.category + f.imageNumber;

      const original = features[id];
      const local = lang.features?.[id];

      const entry = {
        ...original,

        name: local?.name ?? original.name,

        description:
          local?.description ?? original.description
      };

      const row = document.createElement("details");

      row.innerHTML = `
        <summary></summary>

        <a class="source-page"
           target="_blank"
           rel="noopener">

          <img loading="lazy" alt="">

        </a>

        <p></p>
      `;


      // Feature name

      row.querySelector("summary").textContent =
        entry.name;


      // Historical description

      row.querySelector("p").textContent =
        entry.description;


      // Original book illustration

      const link = row.querySelector("a");

      link.href =
        `../images/Face/originalbook/${entry.scan}.png`;

      link.setAttribute(
        "aria-label",
        (lang.open ?? "Open original page") + " — " + entry.name
      );

      link.style.setProperty("--column", entry.column);

      row.querySelector("img").src = link.href;

      return row;

    });

    list.replaceChildren(...rows);

    // Automatically open the first entry

    rows[0].open = true;

  } catch (error) {

    console.error(error);

  }
}

// Display dominant characteristics

function showCharacteristics() {

  const scores = calculateScores(answers);

  const top = getTopCharacteristics(scores);

  const labels = lang.traits ?? englishTraits;

  const names = top.map(trait => {

    const pair =
      labels[trait.name] ?? englishTraits[trait.name];

    return trait.value < 0.5
      ? pair[0]
      : pair[1];

  });

  const panel =
    document.getElementById("characteristics");

  panel.replaceChildren();

names.forEach(name => {

  const capsule = document.createElement("span");

  capsule.className = "trait-capsule";
  capsule.textContent = name;

  panel.append(capsule);

});

  panel.hidden = names.length === 0;

}