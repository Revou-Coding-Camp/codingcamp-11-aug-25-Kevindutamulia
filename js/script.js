// script.js

document.addEventListener("DOMContentLoaded", function () {
  // Greeting with Name
  let userName = prompt("Masukkan nama Anda:");
  if (userName && userName.trim() !== "") {
    document.getElementById("greeting").textContent = `Hi ${userName}, Welcome To My Website`;
  }

  // Show current time (formatted)
  const waktu = new Date().toLocaleString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  document.getElementById("currentTime").textContent = `Waktu saat ini: ${waktu}`;

  // Form validation and preview
  document.getElementById("messageForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const dob = document.getElementById("dob").value;
    const genderInput = document.querySelector('input[name="gender"]:checked');
    const pesan = document.getElementById("pesan").value.trim();

    if (!nama || !dob || !genderInput || !pesan) {
      alert("Mohon lengkapi semua data sebelum submit.");
      return;
    }

    const gender = genderInput.value;

    const outputHTML = `
      <strong>Preview Pesan:</strong><br>
      Nama: ${nama}<br>
      Tanggal Lahir: ${dob}<br>
      Jenis Kelamin: ${gender}<br>
      Pesan: ${pesan}
    `;

    document.getElementById("output").innerHTML = outputHTML;
  });
});
