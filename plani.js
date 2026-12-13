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

    const planet = merrPlanet();
    planet.push({
      id: Date.now(),
      titulli: document.getElementById("titulliPlanit").value.trim(),
      lenda: document.getElementById("lendaPlanit").value,
      data: fushaDates.value,
      fillimi,
      fundi
    });
    localStorage.setItem("studyMatePlanet", JSON.stringify(planet));
    forma.reset();
    fushaDates.value = dataESotme();
    shfaqPlanet();
  });

  const ekrani = document.getElementById("ekraniKohemates");
  const butoniFillo = document.getElementById("fillimiKohemates");
  const butoniRivendos = document.getElementById("rivendosKohemates");
  const mesazhi = document.getElementById("mesazhiKohemates");
  let sekondat = 25 * 60;
  let intervali = null;

  function perditesoKohemates() {
    ekrani.textContent = `${String(Math.floor(sekondat / 60)).padStart(2, "0")}:${String(sekondat % 60).padStart(2, "0")}`;
  }

  butoniFillo.addEventListener("click", () => {
    if (intervali) {
      clearInterval(intervali);
      intervali = null;
      butoniFillo.textContent = "Vazhdo";
      mesazhi.textContent = "Kohëmatësi u ndal.";
      return;
    }
    butoniFillo.textContent = "Pauzë";
    mesazhi.textContent = "Përqendrohu!";
    intervali = setInterval(() => {
      sekondat--;
      perditesoKohemates();
      if (sekondat <= 0) {
        clearInterval(intervali);
        intervali = null;
        sekondat = 0;
        butoniFillo.textContent = "Përfundoi";
        mesazhi.textContent = "Shkëlqyeshëm! Bëj një pushim.";
      }
    }, 1000);
  });

  butoniRivendos.addEventListener("click", () => {
    clearInterval(intervali);
    intervali = null;
    sekondat = 25 * 60;
    butoniFillo.textContent = "Fillo";
    mesazhi.textContent = "Gati për të filluar?";
    perditesoKohemates();
  });

  shfaqPlanet();
  perditesoKohemates();
});