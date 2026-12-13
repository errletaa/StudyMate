document.addEventListener("DOMContentLoaded", () => {
  const forma = document.getElementById("formaPlanit");
  const lista = document.getElementById("listaPlanit");
  const boshe = document.getElementById("planiBosh");
  const fushaDates = document.getElementById("dataPlanit");
  const sot = new Date();
  const dataESotme = () => `${sot.getFullYear()}-${String(sot.getMonth() + 1).padStart(2, "0")}-${String(sot.getDate()).padStart(2, "0")}`;
  fushaDates.value = dataESotme();

  function merrPlanet() {
    return JSON.parse(localStorage.getItem("studyMatePlanet") || "[]");
  }

  function shfaqPlanet() {
    const planet = merrPlanet().sort((a, b) => `${a.data} ${a.fillimi}`.localeCompare(`${b.data} ${b.fillimi}`));
    lista.innerHTML = "";

    planet.forEach(plani => {
      const hyrja = document.createElement("article");
      hyrja.className = "elementi-planit";
      const koha = document.createElement("time");
      koha.textContent = `${plani.fillimi} – ${plani.fundi}`;
      const detajet = document.createElement("div");
      const titulli = document.createElement("strong");
      titulli.textContent = plani.titulli;
      const teksti = document.createElement("small");
      teksti.textContent = `${plani.lenda} · ${plani.data}`;
      detajet.append(titulli, teksti);
      const fshij = document.createElement("button");
      fshij.type = "button";
      fshij.className = "fshij-planin";
      fshij.textContent = "×";
      fshij.setAttribute("aria-label", "Fshij aktivitetin");
      fshij.addEventListener("click", () => {
        localStorage.setItem("studyMatePlanet", JSON.stringify(merrPlanet().filter(elementi => elementi.id !== plani.id)));
        shfaqPlanet();
      });
      hyrja.append(koha, detajet, fshij);
      lista.appendChild(hyrja);
    });

    boshe.style.display = planet.length ? "none" : "block";
  }

  forma.addEventListener("submit", ngjarja => {
    ngjarja.preventDefault();
    const fillimi = document.getElementById("fillimiPlanit").value;
    const fundi = document.getElementById("perfundimiPlanit").value;
    if (fundi <= fillimi) {
      alert("Ora e përfundimit duhet të jetë pas orës së fillimit.");
      return;
    }
