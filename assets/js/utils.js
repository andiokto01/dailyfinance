function formatRupiah(number){
  const n = Number(number) || 0;
  return n.toLocaleString('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });
}

function formatDate(iso){
  try{
    const d = new Date(iso);
    return d.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
  }catch(e){ return iso }
}

function parseQuery(){
  return new URLSearchParams(location.search);
}
