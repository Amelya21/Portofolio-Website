document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('.project-card').forEach(card=>{
    card.addEventListener('mouseenter',()=>{ card.style.transform='translateY(-3px)'; card.style.transition='transform .2s ease'; });
    card.addEventListener('mouseleave',()=>{ card.style.transform=''; });
  });
  // Placeholder for future filter/search implementation
});
