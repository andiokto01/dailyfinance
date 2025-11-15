document.getElementById('formInput').addEventListener('submit', function(e){
  e.preventDefault();

  const data = {
    jenis: document.getElementById('jenis').value,
    kategori: document.getElementById('kategori').value,
    jumlah: Number(document.getElementById('jumlah').value),
    catatan: document.getElementById('catatan').value,
    tanggal: new Date().toISOString()
  };

  const riwayat = JSON.parse(localStorage.getItem('riwayat_keuangan')) || [];
  riwayat.push(data);

  localStorage.setItem('riwayat_keuangan', JSON.stringify(riwayat));

  alert('Data berhasil disimpan');
  window.location.href = 'history.html';
});
