document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value;
    const tanggal = document.getElementById("tanggal").value;
    const pesan = document.getElementById("pesan").value;
    const jk = document.querySelector('input[name="jk"]:checked').value;
    const time = new Date().toString();
    document.getElementById("userName").textContent = nama;


    document.getElementById("result").innerHTML = `
        <p><b>Current time :</b> ${time}</p>
        <p><b>Nama :</b> ${nama}</p>
        <p><b>Tanggal Lahir :</b> ${tanggal}</p>
        <p><b>Jenis Kelamin :</b> ${jk}</p>
        <p><b>Pesan :</b> ${pesan}</p>
    `;
});
