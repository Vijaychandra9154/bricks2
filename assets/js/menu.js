// mobile menu toggle
document.addEventListener('DOMContentLoaded', function(){
  const btn = document.querySelector('.hamburger');
  const nav = document.getElementById('navLinks');
  if(!btn || !nav) return;
  btn.addEventListener('click', ()=>{
    if(nav.style.display === 'flex'){ nav.style.display=''; } else { nav.style.display='flex'; nav.style.flexDirection='column'; }
  });
});