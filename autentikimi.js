document.addEventListener("DOMContentLoaded", () => {
  const formaRegjistrimit = document.getElementById("formaRegjistrimit");
  const formaKycjes = document.getElementById("formaKycjes");
  const merrPerdoruesit = () => JSON.parse(localStorage.getItem("studyMatePerdoruesit") || "[]");

  if (formaRegjistrimit) {
    formaRegjistrimit.addEventListener("submit", ngjarja => {
      ngjarja.preventDefault();
      const mesazhi = document.getElementById("mesazhiRegjistrimit");
      const perdoruesi = {
        emri: document.getElementById("emri").value.trim(),
        mbiemri: document.getElementById("mbiemri").value.trim(),
        email: document.getElementById("emailiRegjistrimit").value.trim().toLowerCase(),
        fjalekalimi: document.getElementById("fjalekalimiRegjistrimit").value,
        drejtimi: document.getElementById("drejtimiStudimit").value,
        preferenca: document.querySelector('input[name="preferencaStudimit"]:checked').value
      };
      const perdoruesit = merrPerdoruesit();
      if (perdoruesit.some(elementi => elementi.email === perdoruesi.email)) {
        mesazhi.textContent = "Ky email është regjistruar më parë.";
        mesazhi.className = "mesazhi-formes gabim";
        return;
      }
      perdoruesit.push(perdoruesi);
      localStorage.setItem("studyMatePerdoruesit", JSON.stringify(perdoruesit));
      localStorage.setItem("studyMatePerdoruesiAktual", JSON.stringify({ emri: perdoruesi.emri, mbiemri: perdoruesi.mbiemri, email: perdoruesi.email }));
      window.location.href = "index.html";
    });
  }

  if (formaKycjes) {
    formaKycjes.addEventListener("submit", ngjarja => {
      ngjarja.preventDefault();
      const mesazhi = document.getElementById("mesazhiKycjes");
      const email = document.getElementById("emailiKycjes").value.trim().toLowerCase();
      const fjalekalimi = document.getElementById("fjalekalimiKycjes").value;
      const perdoruesi = merrPerdoruesit().find(elementi => elementi.email === email && elementi.fjalekalimi === fjalekalimi);
      if (!perdoruesi) {
        mesazhi.textContent = "Email ose fjalëkalim i pasaktë. Kontrollo të dhënat.";
        mesazhi.className = "mesazhi-formes gabim";
        return;
      }
      localStorage.setItem("studyMatePerdoruesiAktual", JSON.stringify({ emri: perdoruesi.emri, mbiemri: perdoruesi.mbiemri, email: perdoruesi.email }));
      window.location.href = "index.html";
    });
  }
});
