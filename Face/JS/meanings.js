async function showMeanings(face) {
  lastFace = face;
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