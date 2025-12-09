// main.js — interaksi sederhana
document.addEventListener('DOMContentLoaded', function(){
  // Nav toggle for mobile
  const btn = document.querySelector('.nav-toggle');
  if(btn){
    btn.addEventListener('click', () => {
      const nav = document.querySelector('.main-nav');
      if(nav) nav.style.display = nav.style.display === 'block' ? '' : 'block';
    });
  }

  // Sample form submit handlers (prevent default for demo if action is placeholder)
  const applyForm = document.getElementById('applyForm');
  if(applyForm){
    applyForm.addEventListener('submit', function(e){
      const action = applyForm.getAttribute('action') || '';
      if(action.includes('formspree.io') || action.includes('http')){
        // allow real submission
        return;
      }
      e.preventDefault();
      alert('Formulir pendaftaran (demo) — hubungkan action ke Formspree atau backend untuk mengirim data.');
    });
  }

  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', function(e){
      const action = contactForm.getAttribute('action') || '';
      if(action.includes('formspree.io') || action.includes('http')){
        return;
      }
      e.preventDefault();
      alert('Form kontak (demo) — hubungkan action ke Formspree atau backend untuk menerima pesan.');
    });
  }

  // Brochure button analytics hook (example)
  const brochureBtn = document.getElementById('brochureBtn');
  if(brochureBtn){
    brochureBtn.addEventListener('click', () => {
      console.log('Brosur diunduh (demo)'); // pasang analytics di sini
    });
  }
});