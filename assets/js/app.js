// App-wide behaviors: FAB and dark mode
(function(){
  function initFAB(){
    const btn = document.createElement('a');
    btn.className = 'fab bg-blue-600 p-4 rounded-full shadow-lg text-white';
    btn.href = 'pages/input.html';
    btn.setAttribute('aria-label','Tambah Transaksi');
    btn.innerHTML = '+';
    document.body.appendChild(btn);
  }

  function initDarkMode(){
    const stored = localStorage.getItem('app_dark');
    if(stored === '1') document.documentElement.classList.add('dark');
    // simple toggle via double-click on header for demo
    document.addEventListener('dblclick', function(e){
      document.documentElement.classList.toggle('dark');
      const on = document.documentElement.classList.contains('dark') ? '1' : '0';
      localStorage.setItem('app_dark', on);
      alert('Toggle Dark Mode ('+ (on==='1'? 'on':'off') +')');
    });
  }

  document.addEventListener('DOMContentLoaded', function(){
    initFAB();
    initDarkMode();
  });
})();
