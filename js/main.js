// Inject header, navbar, and footer from /layouts into each page
(async function initLayout(){
  const headerMount = document.getElementById('layout-header');
  const footerMount = document.getElementById('layout-footer');
  try{
    if(headerMount){
      const headerHtml = await fetch('../layouts/header.html').then(r=>r.text());
      headerMount.innerHTML = headerHtml;
      // after header inserted, insert navbar into #navbar-slot
      const navHtml = await fetch('../layouts/navbar.html').then(r=>r.text());
      const navSlot = document.getElementById('navbar-slot');
      if(navSlot) navSlot.outerHTML = navHtml; // replace slot with actual nav
      setupNavbarInteractions();
    }
    if(footerMount){
      const footerHtml = await fetch('../layouts/footer.html').then(r=>r.text());
      footerMount.innerHTML = footerHtml;
      const yearEl = document.getElementById('year');
      if(yearEl) yearEl.textContent = new Date().getFullYear();
    }
  }catch(err){
    console.warn('Gagal memuat layout:', err);
  }
})();

function setupNavbarInteractions(){
  const toggle = document.querySelector('.nav-toggle');
  const list = document.querySelector('.nav-list');
  if(toggle && list){
    toggle.addEventListener('click',()=>{
      const open = list.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }
  // Active link by pathname
  const path = location.pathname.split('/').pop();
  document.querySelectorAll('.nav-list a').forEach(a=>{
    const href = a.getAttribute('href')||'';
    if(href.endsWith(path) || (path==='' && href.endsWith('beranda.html'))){
      a.classList.add('is-active');
    }
  });
}

// Smooth scroll for same-page anchors
document.addEventListener('click', (e)=>{
  const a = e.target.closest('a[href^="#"]');
  if(!a) return;
  const id = a.getAttribute('href');
  if(id && id.startsWith('#')){
    const el = document.querySelector(id);
    if(el){
      e.preventDefault();
      el.scrollIntoView({behavior:'smooth',block:'start'});
    }
  }
});
