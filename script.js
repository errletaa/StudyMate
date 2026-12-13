function merrDetyrat() {
  return JSON.parse(localStorage.getItem("studyMateDetyrat") || "[]");
}
function ruajDetyrat(detyrat) {
  localStorage.setItem("studyMateDetyrat", JSON.stringify(detyrat));
}
function aplikoTemen() {
  const tema = localStorage.getItem("studyMateTema") || "celet";
  document.documentElement.setAttribute("data-tema", tema);
}
aplikoTemen();
document.addEventListener("DOMContentLoaded", () => {
  const perfunduara = merrDetyrat().filter(detyra => detyra.perfunduar).length;
  const nePritje = merrDetyrat().length - perfunduara;
  const ballinaPerfunduar = document.getElementById("ballinaPerfunduar");
  const ballinaNePritje = document.getElementById("ballinaNePritje");
  if (ballinaPerfunduar) ballinaPerfunduar.textContent = perfunduara;
  if (ballinaNePritje) ballinaNePritje.textContent = nePritje;

  const mireseErdhe = document.getElementById("mesazhiMireseErdhe");
  const perdoruesiAktual = JSON.parse(localStorage.getItem("studyMatePerdoruesiAktual") || "null");
  if (mireseErdhe && perdoruesiAktual) mireseErdhe.textContent = `Mirë se erdhe, ${perdoruesiAktual.emri}!`;

  document.querySelectorAll(".shfaq-fjalekalimin").forEach(butoni => {
    butoni.addEventListener("click", () => {
      const fusha = document.getElementById(butoni.dataset.objektivi);
      const eshteFshehur = fusha.type === "password";
      fusha.type = eshteFshehur ? "text" : "password";
      butoni.textContent = eshteFshehur ? "Fshih" : "Shfaq";
    });
  });

  const butoniDrites = document.getElementById("temaECelet");
  const butoniErret = document.getElementById("temaEErret");
  [butoniDrites, butoniErret].forEach(butoni => {
    if (butoni) butoni.addEventListener("click", () => {
      localStorage.setItem("studyMateTema", butoni.dataset.tema);
      aplikoTemen();
      perditesoButonatETemes();
    });
  });
  function perditesoButonatETemes() {
    const aktivi = localStorage.getItem("studyMateTema") || "celet";
    if (butoniDrites) butoniDrites.classList.toggle("zgjedhur", aktivi === "celet");
    if (butoniErret) butoniErret.classList.toggle("zgjedhur", aktivi === "erret");
  }
  perditesoButonatETemes();
});
