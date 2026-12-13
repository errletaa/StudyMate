document.addEventListener("DOMContentLoaded", () => {
  const forma = document.getElementById("formaDetyrave");
  const fushaEmrit = document.getElementById("emriDetyres");
  const fushaLendes = document.getElementById("lendaDetyres");
  const fushaDates = document.getElementById("dataDetyres");
  const lista = document.getElementById("listaDetyrave");
  const boshe = document.getElementById("detyratBosh");
  const totali = document.getElementById("totaliDetyrave");
  const filtrat = document.querySelectorAll(".butoni-filtrit");
  let filtriAktiv = "te-gjitha";

  function shfaq() {
    const detyrat = merrDetyrat();
    const teParaqitura = detyrat.filter(detyra => {
      if (filtriAktiv === "ne-pritje") return !detyra.perfunduar;
      if (filtriAktiv === "perfunduar") return detyra.perfunduar;
      return true;
    });

    lista.innerHTML = "";
    teParaqitura.forEach(detyra => {
      const elementi = document.createElement("li");
      elementi.className = `elementi-detyres ${detyra.perfunduar ? "perfunduar" : ""}`;

      const kutiaZgjedhjes = document.createElement("input");
      kutiaZgjedhjes.type = "checkbox";
      kutiaZgjedhjes.checked = detyra.perfunduar;
      kutiaZgjedhjes.setAttribute("aria-label", "Shëno detyrën si të përfunduar");
      kutiaZgjedhjes.addEventListener("change", () => {
        const teNdryshuara = merrDetyrat().map(hyrja => hyrja.id === detyra.id ? { ...hyrja, perfunduar: kutiaZgjedhjes.checked } : hyrja);
        ruajDetyrat(teNdryshuara);
        shfaq();
      });

      const detajet = document.createElement("div");
      detajet.className = "detajet-detyres";
      detajet.append(document.createTextNode(detyra.emri));
      const teksti = document.createElement("small");
      teksti.textContent = `${detyra.lenda}${detyra.afati ? " · Afati: " + detyra.afati : ""}`;
      detajet.appendChild(teksti);

      const fshij = document.createElement("button");
      fshij.type = "button";
      fshij.className = "fshij-detyren";
      fshij.textContent = "×";
      fshij.setAttribute("aria-label", "Fshij detyrën");
      fshij.addEventListener("click", () => {
        ruajDetyrat(merrDetyrat().filter(hyrja => hyrja.id !== detyra.id));
        shfaq();
      });

      elementi.append(kutiaZgjedhjes, detajet, fshij);
      lista.appendChild(elementi);
    });

    totali.textContent = `${detyrat.length} detyra`;
    boshe.style.display = teParaqitura.length ? "none" : "block";
  }

  forma.addEventListener("submit", ngjarja => {
    ngjarja.preventDefault();
    const emri = fushaEmrit.value.trim();
    if (!emri) return;

    const detyrat = merrDetyrat();
    detyrat.unshift({
      id: Date.now(),
      emri,
      lenda: fushaLendes.value,
      afati: fushaDates.value,
      perfunduar: false
    });
    ruajDetyrat(detyrat);
    forma.reset();
    filtriAktiv = "te-gjitha";
    filtrat.forEach(butoni => butoni.classList.toggle("aktiv", butoni.dataset.filtri === "te-gjitha"));
    shfaq();
  });

  filtrat.forEach(butoni => {
    butoni.addEventListener("click", () => {
      filtriAktiv = butoni.dataset.filtri;
      filtrat.forEach(elementi => elementi.classList.remove("aktiv"));
      butoni.classList.add("aktiv");
      shfaq();
    });
  });

  shfaq();
});
