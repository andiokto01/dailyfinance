// Render history list, provide search/filter and totals
(function(){
  function getData(){
    return JSON.parse(localStorage.getItem('riwayat_keuangan')) || [];
  }

  function renderSummary(items){
    let pemasukan = 0, pengeluaran = 0;
    items.forEach(r => {
      if(r.jenis === 'pemasukan') pemasukan += Number(r.jumlah || 0);
      else pengeluaran += Number(r.jumlah || 0);
    });
    const saldo = pemasukan - pengeluaran;
    const el = document.getElementById('summary');
    el.innerHTML = `
      <div class="bg-white p-3 rounded-xl shadow text-center">
        <div class="text-sm text-gray-500">Pemasukan</div>
        <div class="text-lg font-semibold text-green-600">${formatRupiah(pemasukan)}</div>
      </div>
      <div class="bg-white p-3 rounded-xl shadow text-center">
        <div class="text-sm text-gray-500">Pengeluaran</div>
        <div class="text-lg font-semibold text-red-600">${formatRupiah(pengeluaran)}</div>
      </div>
      <div class="bg-white p-3 rounded-xl shadow text-center">
        <div class="text-sm text-gray-500">Saldo</div>
        <div class="text-lg font-semibold">${formatRupiah(saldo)}</div>
      </div>
    `;
  }

  function filterItems(items, q, range){
    q = (q||'').toLowerCase();
    const now = new Date();
    return items.filter((it, idx) => {
      if(q){
        const hay = (it.kategori + ' ' + (it.catatan||'')).toLowerCase();
        if(!hay.includes(q)) return false;
      }
      if(range === 'today'){
        const d = new Date(it.tanggal);
        return d.toDateString() === now.toDateString();
      }
      if(range === 'week'){
        const d = new Date(it.tanggal);
        const diff = Math.floor((now - d)/(1000*60*60*24));
        return diff < 7;
      }
      if(range === 'month'){
        const d = new Date(it.tanggal);
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
      }
      return true;
    });
  }

  function renderList(items){
    const list = document.getElementById('listRiwayat');
    list.innerHTML = '';
    if(items.length === 0){
      list.innerHTML = '<li class="bg-white p-3 rounded-xl shadow text-center text-gray-600">Belum ada transaksi</li>';
      return;
    }
    items.forEach((it, idx) => {
      const li = document.createElement('li');
      li.className = 'bg-white p-3 rounded-xl shadow flex justify-between items-center';
      li.innerHTML = `
        <div>
          <div class="font-semibold">${it.kategori} <span class="text-sm text-gray-500">· ${formatDate(it.tanggal)}</span></div>
          <div class="text-sm text-gray-600">${it.catatan || ''}</div>
        </div>
        <div class="text-right">
          <div class="font-semibold ${it.jenis==='pemasukan'?'text-green-600':'text-red-600'}">${formatRupiah(it.jumlah)}</div>
          <div class="mt-2 flex gap-2 justify-end">
            <a href="detail.html?id=${idx}" class="text-sm text-blue-600">Detail</a>
            <button data-idx="${idx}" class="text-sm text-red-600 btnDel">Hapus</button>
          </div>
        </div>
      `;
      list.appendChild(li);
    });

    // attach delete handlers
    document.querySelectorAll('.btnDel').forEach(btn => {
      btn.addEventListener('click', function(){
        const i = Number(this.dataset.idx);
        if(!confirm('Hapus transaksi?')) return;
        const arr = getData();
        arr.splice(i,1);
        localStorage.setItem('riwayat_keuangan', JSON.stringify(arr));
        refresh();
      });
    });
  }

  function refresh(){
    const all = getData();
    const q = document.getElementById('search').value;
    const range = document.getElementById('filterRange').value;
    const filtered = filterItems(all, q, range);
    renderSummary(filtered);
    renderList(filtered);
  }

  document.addEventListener('DOMContentLoaded', function(){
    document.getElementById('search').addEventListener('input', refresh);
    document.getElementById('filterRange').addEventListener('change', refresh);
    refresh();
  });
})();
