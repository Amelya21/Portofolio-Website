document.addEventListener('DOMContentLoaded',()=>{
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if(!form) return;
  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    // Simulasikan kirim
    status.textContent = 'Mengirim…';
    await new Promise(r=>setTimeout(r,800));
    status.textContent = `Terima kasih, ${data.name}. Pesan Anda telah diterima!`;
    form.reset();
  });
});
