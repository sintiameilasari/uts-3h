function reset() {
    document.getElementById('nama').innerText ='Selamat Datang, Nama Mahasiswa';
    document.getElementById('Kelas').innerText = 'Kelas ';
}

function GantiNama() {
   document.getElementById('nama').innerText = 'Selamat Datang, Sintia Meila Sari';
}

function GantiKelas() {
     document.getElementById('Kelas').innerText = 'Kelas SI - 3H';
}

function infoKlik() {}

function bukaStatistik() {
  document.getElementById("progresBox").classList.remove("active-box");
  document.getElementById("aktivitasBox").classList.remove("active-box");
  document.getElementById("lampiranBox").classList.remove("active-box");
  document.getElementById("statistikBox").classList.add("active-box");
}

function aktifkanProgresAktivitas() {
  document.getElementById("statistikBox").classList.remove("active-box");
  document.getElementById("lampiranBox").classList.remove("active-box");
  document.getElementById("progresBox").classList.add("active-box");
  document.getElementById("aktivitasBox").classList.add("active-box");
}

function bukaLampiran() {
  document.getElementById("statistikBox").classList.remove("active-box");
  document.getElementById("progresBox").classList.remove("active-box");
  document.getElementById("aktivitasBox").classList.remove("active-box");
  document.getElementById("lampiranBox").classList.add("active-box");
}