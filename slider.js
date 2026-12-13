document.addEventListener("DOMContentLoaded", () => {
  const slajdet = document.querySelectorAll(".slajdi");
  const kontejneriPikave = document.getElementById("pikatSlajderit");
  const butoniParaprak = document.getElementById("slajdiParaprak");
  const butoniTjeter = document.getElementById("slajdiTjeter");

  if (!slajdet.length || !kontejneriPikave || !butoniParaprak || !butoniTjeter) return;

  let slajdiAktual = 0;

  slajdet.forEach((slajdi, indeksi) => {
    const pika = document.createElement("button");
    pika.type = "button";
    pika.className = "pika-slajderit";
    pika.setAttribute("aria-label", `Shfaq slajdin ${indeksi + 1}`);
    pika.addEventListener("click", () => shfaqSlajdin(indeksi));
    kontejneriPikave.appendChild(pika);
  });

  function shfaqSlajdin(indeksi) {
    slajdiAktual = (indeksi + slajdet.length) % slajdet.length;
    slajdet.forEach((slajdi, i) => slajdi.classList.toggle("aktiv", i === slajdiAktual));
    kontejneriPikave.querySelectorAll(".pika-slajderit").forEach((pika, i) => {
      pika.classList.toggle("aktiv", i === slajdiAktual);
    });
  }

  butoniParaprak.addEventListener("click", () => shfaqSlajdin(slajdiAktual - 1));
  butoniTjeter.addEventListener("click", () => shfaqSlajdin(slajdiAktual + 1));
  shfaqSlajdin(0);
});
