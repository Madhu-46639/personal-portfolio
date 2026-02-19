
function showMessage() {
    alert('Thanks — your message was received (demo).');
}

const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');
if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
        siteNav.classList.toggle('open');
        navToggle.classList.toggle('open');
    });
}

document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
        const targetId = a.getAttribute('href').slice(1);
        const target = document.getElementById(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({behavior: 'smooth', block: 'start'});
            if (siteNav && siteNav.classList.contains('open')) siteNav.classList.remove('open');
        }
    });
});

function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    const offset = window.innerHeight * 0.85;
    reveals.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top <= offset) el.classList.add('visible');
    });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);


revealOnScroll();


const contactForm = document.getElementById('contactForm');
const msgCount = document.getElementById('msgCount');
const submitBtn = document.querySelector('.submit-btn');
const contactSuccess = document.getElementById('contactSuccess');

function updateFilled(el){
    if(!el) return;
    if(el.value && el.value.trim().length) el.classList.add('filled'); else el.classList.remove('filled');
}

document.querySelectorAll('#contactForm input, #contactForm textarea').forEach(inp=>{
   
    inp.addEventListener('input', (e)=>{
        updateFilled(e.target);
        if(e.target.id === 'cf-message' && msgCount){
            msgCount.textContent = `${e.target.value.length}/800`;
        }
    });
    
    updateFilled(inp);
});

if(contactForm){
    contactForm.addEventListener('submit', (e)=>{
        e.preventDefault();
  
        const name = contactForm.querySelector('[name="name"]').value.trim();
        const email = contactForm.querySelector('[name="email"]').value.trim();
        const message = contactForm.querySelector('[name="message"]').value.trim();
        if(!name || !email || !message){
            const card = document.querySelector('.contact-card');
            if(card){
                card.animate([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(0)'}],{duration:300});
            }
            return;
        }

        
        if(submitBtn){
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;
        }

        setTimeout(()=>{
           
            if(submitBtn){
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
            }
            if(contactSuccess){
                contactSuccess.classList.add('visible');
                contactSuccess.setAttribute('aria-hidden','false');
            }
            contactForm.reset();
           
            if(msgCount) msgCount.textContent = '0/800';
            setTimeout(()=>{
                if(contactSuccess){
                    contactSuccess.classList.remove('visible');
                    contactSuccess.setAttribute('aria-hidden','true');
                }
            },4000);
        },1200);
    });
}
