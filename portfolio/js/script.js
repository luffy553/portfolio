// Smooth scroll and active nav highlighting
document.querySelectorAll('.main-nav a').forEach(link=>{
  link.addEventListener('click', (e)=>{
    e.preventDefault();
    const targetId = link.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if(target){
      // close mobile nav if open
      closeNavIfOpen();
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - 32,
        behavior: 'smooth'
      });
    }
  });
});

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.main-nav .nav-link');

function onScroll(){
  const offset = window.scrollY + (window.innerHeight * 0.25);
  let current = sections[0].id;
  sections.forEach(sec=>{
    const top = sec.offsetTop;
    const bottom = top + sec.offsetHeight;
    if(offset >= top && offset < bottom){
      current = sec.id;
    }
  });
  navLinks.forEach(a=>{
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}

window.addEventListener('scroll', onScroll);
window.addEventListener('resize', onScroll);
onScroll();

/* Mobile nav toggle */
const navToggle = document.getElementById('nav-toggle');
const primaryNav = document.getElementById('primary-nav');

function closeNavIfOpen(){
  if(navToggle.getAttribute('aria-expanded') === 'true'){
    navToggle.setAttribute('aria-expanded','false');
    primaryNav.classList.remove('show');
  }
}

navToggle.addEventListener('click', ()=>{
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  primaryNav.classList.toggle('show', !expanded);
});

/* -- Skill touch support for mobile & keyboard -- */
const skills = document.querySelectorAll('.skill');

skills.forEach(skill=>{
  let touchTimeout = null;

  skill.addEventListener('touchstart', (e)=>{
    e.stopPropagation();
    if(skill.classList.contains('active')){
      skill.classList.remove('active');
    } else {
      skills.forEach(s=>s.classList.remove('active'));
      skill.classList.add('active');
    }
    if(touchTimeout) clearTimeout(touchTimeout);
    touchTimeout = setTimeout(()=> skill.classList.remove('active'), 3500);
  });

  skill.addEventListener('keydown', (e)=>{
    if(e.key === 'Enter' || e.key === ' '){
      e.preventDefault();
      skill.classList.toggle('active');
    }
  });
});

document.addEventListener('touchstart', (e)=>{
  if(!e.target.closest('.skill')){
    skills.forEach(s=>s.classList.remove('active'));
  }
});