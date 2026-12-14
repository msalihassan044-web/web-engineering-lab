const root = document.documentElement;
const themeButton = document.querySelector('#theme-toggle');
const savedTheme = localStorage.getItem('ali-portfolio-theme');
if (savedTheme === 'dark') root.dataset.theme = 'dark';
updateThemeButton();
function updateThemeButton(){
  const dark = root.dataset.theme === 'dark';
  themeButton.textContent = dark ? '☀' : '☾';
  themeButton.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
}
themeButton.addEventListener('click',()=>{
  const dark = root.dataset.theme === 'dark';
  if(dark) delete root.dataset.theme; else root.dataset.theme='dark';
  localStorage.setItem('ali-portfolio-theme',dark?'light':'dark');
  updateThemeButton();
});
const menuButton=document.querySelector('#menu-toggle');
const nav=document.querySelector('#nav-links');
menuButton.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded',String(open));
  menuButton.setAttribute('aria-label',open?'Close menu':'Open menu');
  menuButton.textContent=open?'✕':'☰';
});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='☰';
}));
const cards=[...document.querySelectorAll('.project-card')];
const filterButtons=[...document.querySelectorAll('.filter-btn')];
const search=document.querySelector('#project-search');
const count=document.querySelector('#project-count');
const empty=document.querySelector('#empty-state');
let activeFilter='all';
function filterProjects(){
  const term=search.value.trim().toLowerCase();
  let visible=0;
  cards.forEach(card=>{
    const categoryMatch=activeFilter==='all'||card.dataset.category===activeFilter;
    const textMatch=(card.dataset.search+' '+card.innerText).toLowerCase().includes(term);
    const show=categoryMatch&&textMatch;
    card.hidden=!show;if(show)visible++;
  });
  count.textContent=`Showing ${visible} of ${cards.length} projects`;
  empty.hidden=visible!==0;
}
filterButtons.forEach(button=>button.addEventListener('click',()=>{
  activeFilter=button.dataset.filter;
  filterButtons.forEach(item=>{const selected=item===button;item.classList.toggle('active',selected);item.setAttribute('aria-pressed',String(selected));});
  filterProjects();
}));
search.addEventListener('input',filterProjects);
filterProjects();
const progress=document.querySelector('#progress-bar');
window.addEventListener('scroll',()=>{
  const max=document.documentElement.scrollHeight-window.innerHeight;
  progress.style.width=(max>0?(window.scrollY/max)*100:0)+'%';
},{passive:true});
const sections=[...document.querySelectorAll('main section[id]')];
const links=[...document.querySelectorAll('.nav-link')];
if('IntersectionObserver'in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting)links.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+entry.target.id));
    });
  },{rootMargin:'-35% 0px -55% 0px'});
  sections.forEach(section=>observer.observe(section));
}
