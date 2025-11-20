// Mobile menu toggle and simple contact form validation
document.addEventListener('DOMContentLoaded', ()=>{
  // Menu buttons (there are several pages so multiple IDs)
  ['menuBtn','menuBtn2','menuBtn3','menuBtn4'].forEach(id=>{
    const btn = document.getElementById(id);
    if(btn){
      btn.addEventListener('click', ()=>{
        const nav = document.querySelector('.nav');
        nav.classList.toggle('open');
      });
    }
  });

  // Contact form validation
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit',(e)=>{
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const msg = document.getElementById('message').value.trim();
      const formMsg = document.getElementById('formMsg');

      if(!name || !email || !msg){
        formMsg.style.color = 'crimson';
        formMsg.textContent = 'Please fill all fields.';
        return;
      }
      // Basic email pattern
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if(!emailPattern.test(email)){
        formMsg.style.color = 'crimson';
        formMsg.textContent = 'Please enter a valid email.';
        return;
      }

      // Simulate success
      formMsg.style.color = 'green';
      formMsg.textContent = 'Thanks — message sent (demo).';
      form.reset();
    });
  }
});