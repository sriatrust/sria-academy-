function toggleNav(){
  const navLinks = document.getElementById('navLinks');
  if(navLinks){
    navLinks.classList.toggle('open');
  }
}

function showTab(tab, btn){
  document.querySelectorAll('.tab-pane').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
  document.getElementById('tab-'+tab).classList.add('active');
  btn.classList.add('active');
}

document.querySelectorAll('.gallery-grid img').forEach(img=>{
  img.addEventListener('click',()=>{
    document.getElementById('lightboxImg').src = img.src;
    document.getElementById('lightbox').classList.add('open');
  });
});

function closeLightbox(){
  document.getElementById('lightbox').classList.remove('open');
}

function selectAmount(btn, val){
  document.querySelectorAll('.amount-btn').forEach(b=>b.classList.remove('selected'));
  btn.classList.add('selected');
  if(val) document.getElementById('donationAmount').value = val;
}


function submitForm(){
  const name = document.getElementById('f_name').value;
  const phone = document.getElementById('f_phone').value;
  const batch = document.getElementById('f_batch').value;

  if(!name || !phone || !batch){
    alert('Please fill all required fields (*)');
    return;
  }

  document.getElementById('regForm').style.display = 'none';
  document.getElementById('formSuccess').style.display = 'block';
}

// Smooth nav highlight on scroll
window.addEventListener('scroll',()=>{
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  let current = '';

  sections.forEach(s=>{
    if(window.scrollY >= s.offsetTop - 100){
      current = s.getAttribute('id');
    }
  });

  navLinks.forEach(a=>{
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--gold-light)' : '';
  });
});
const counters = document.querySelectorAll('.stat-num');

let counterStarted = false;

function startCounters(){
  counters.forEach(counter=>{
    const target = +counter.getAttribute('data-target');
    let count = 0;
    const speed = 40;

    const updateCounter = ()=>{
      const increment = Math.ceil(target / speed);
      count += increment;

      if(count < target){
        counter.innerText = count;
        requestAnimationFrame(updateCounter);
      }else{
        counter.innerText = target + '+';
      }
    };

    updateCounter();
  });
}

window.addEventListener('scroll',()=>{
  const statsSection = document.querySelector('.stats');

  if(!statsSection) return;

  const sectionTop = statsSection.getBoundingClientRect().top;

  if(sectionTop < window.innerHeight - 100 && !counterStarted){
    counterStarted = true;
    startCounters();
  }
});
const reveals = document.querySelectorAll('.reveal');

window.addEventListener('scroll', () => {
  reveals.forEach(reveal => {
    const windowHeight = window.innerHeight;
    const revealTop = reveal.getBoundingClientRect().top;

    if(revealTop < windowHeight - 100){
      reveal.classList.add('active');
    }
  });
});
function scrollToTop(){
  window.scrollTo({
    top:0,
    behavior:'smooth'
  });
}
function toggleFaq(btn){
  const answer = btn.nextElementSibling;
  answer.classList.toggle('show');
}
const topBtn = document.querySelector('.top-btn');

window.addEventListener('scroll', () => {

  if(window.scrollY > 500){
    topBtn.classList.add('show');
  }else{
    topBtn.classList.remove('show');
  }

});
const revealItems = document.querySelectorAll('.reveal-left, .reveal-right');

window.addEventListener('scroll', () => {
  revealItems.forEach(item => {
    const itemTop = item.getBoundingClientRect().top;

    if(itemTop < window.innerHeight - 100){
      item.classList.add('active');
    }
  });
});


/* FINAL MOBILE MENU CLICK FIX */
document.addEventListener('DOMContentLoaded', function(){
  const hamburgerBtn = document.getElementById('hamburgerBtn') || document.querySelector('.hamburger');
  const navLinks = document.getElementById('navLinks');

  if(hamburgerBtn && navLinks){
    hamburgerBtn.addEventListener('click', function(e){
      e.preventDefault();
      e.stopPropagation();
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(function(link){
      link.addEventListener('click', function(){
        navLinks.classList.remove('open');
      });
    });
  }
});
