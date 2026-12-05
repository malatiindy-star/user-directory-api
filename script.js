
const daftar = document.querySelector("#daftar");
const pesan = document.querySelector("#pesan");

// Mengambil data pengguna dari API
async function muatUser() {
    try {
        pesan.textContent = "Sedang memuat data...";

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        // Memeriksa status respons
        if (!response.ok) {
            throw new Error("Gagal mengambil data");
        }

        // Mengubah respons menjadi JSON
        const data = await response.json();

        // Menghapus pesan loading
        pesan.textContent = "";

        // Membuat kartu pengguna secara dinamis
        data.forEach((user) => {
            const kartu = document.createElement("div");
            kartu.classList.add("kartu");

            const avatar = document.createElement("div");
            avatar.classList.add("avatar");
            avatar.textContent = user.name.charAt(0);

            const nama = document.createElement("h3");
            nama.textContent = user.name;

            const email = document.createElement("p");
            email.classList.add("info");

            const labelEmail = document.createElement("strong");
            labelEmail.textContent = "EMAIL";

            email.appendChild(labelEmail);
            email.append(user.email);

            const perusahaan = document.createElement("p");
            perusahaan.classList.add("info");

            const labelPerusahaan = document.createElement("strong");
            labelPerusahaan.textContent = "PERUSAHAAN";

            perusahaan.appendChild(labelPerusahaan);
            perusahaan.append(user.company.name);

            // Menggabungkan elemen ke dalam kartu
            kartu.appendChild(avatar);
            kartu.appendChild(nama);
            kartu.appendChild(email);
            kartu.appendChild(perusahaan);

            // Menampilkan kartu pada halaman
            daftar.appendChild(kartu);
        });

    } catch (error) {
        pesan.textContent = "Maaf, data gagal dimuat";
        console.error(error);
    }
}

// Menjalankan fungsi
muatUser();
