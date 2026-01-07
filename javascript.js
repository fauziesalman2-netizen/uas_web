// Fungsi Validasi & Simpan Transaksi
function simpanTransaksi() {
    let nama = document.getElementById("namaBarang").value;
    let jumlah = document.getElementById("jumlah").value;
    let kategori = document.getElementById("kategori").value;

    // Validasi JavaScript (Poin B.9)
    if (nama === "" || jumlah === "" || kategori === "") {
        alert("Peringatan: Semua kolom input transaksi harus diisi!");
    } else {
        // Jika valid, masukkan ke tabel
        let tabel = document.getElementById("tabelTransaksi").getElementsByTagName('tbody')[0];
        let barisBaru = tabel.insertRow();
        
        barisBaru.insertCell(0).innerHTML = nama;
        barisBaru.insertCell(1).innerHTML = jumlah;
        barisBaru.insertCell(2).innerHTML = kategori;

        alert("Data Transaksi Berhasil Ditambahkan!");
        document.getElementById("formTransaksi").reset();
    }
}

// Fungsi Validasi Login
function validasiLogin() {
    let u = document.getElementById("user").value;
    let p = document.getElementById("pass").value;

    if (u === "" || p === "") {
        alert("Username dan Password tidak boleh kosong!");
    } else {
        alert("Login Berhasil! Selamat datang Admin.");
        window.location.href = "index.html";
    }
}