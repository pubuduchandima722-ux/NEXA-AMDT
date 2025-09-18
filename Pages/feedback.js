// feedback.js - controls feedback popup interactions
(function(){
  'use strict';
  function ready(fn){
    if(document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn);
  }
  ready(function(){
    const triggers = document.querySelectorAll('.feedback-trigger');
    const popup = document.getElementById('feedbackPopup');
    const closeBtn = document.getElementById('feedbackClose');
    const ratingButtons = popup ? popup.querySelectorAll('.feedback-rating') : [];
    const comments = popup ? document.getElementById('feedbackComments') : null;
    const submit = document.getElementById('feedbackSubmit');

    function openPopup(){
      if(!popup) return;
      popup.style.display = 'flex';
      popup.setAttribute('aria-hidden','false');
      // focus first rating for keyboard users
      const first = popup.querySelector('.feedback-rating');
      if(first) first.focus();
    }
    function closePopup(){
      if(!popup) return;
      popup.style.display = 'none';
      popup.setAttribute('aria-hidden','true');
      // return focus to first trigger for accessibility
      const firstTrigger = triggers && triggers[0];
      if(firstTrigger) firstTrigger.focus();
    }

    triggers.forEach(t => {
      t.addEventListener('click', openPopup);
      t.addEventListener('keydown', e => { if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPopup(); } });
    });
    if(closeBtn) closeBtn.addEventListener('click', closePopup);

    // single-select ratings
    ratingButtons.forEach(btn => {
      btn.setAttribute('role','radio');
      btn.addEventListener('click', ()=>{
        ratingButtons.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        // set aria-checked
        ratingButtons.forEach(b => b.setAttribute('aria-checked','false'));
        btn.setAttribute('aria-checked','true');
      });

      // keyboard support
      btn.addEventListener('keydown', e => {
        if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); btn.click(); }
      });
    });

    // submit handler: validate selection, show small confirmation then close
    if(submit){
      submit.addEventListener('click', ()=>{
        const selected = popup.querySelector('.feedback-rating.selected');
        if(!selected){
          // briefly indicate need to select
          selectedFlash('Please select a rating');
          return;
        }
        // simulate submission
        showTempConfirmation('Thanks for your feedback!');
        // optionally gather data
        const value = selected.dataset.value;
        const comment = comments ? comments.value.trim() : '';
        console.log('Feedback submitted:', { value, comment });
        setTimeout(()=>{ closePopup(); }, 2500);
      });
    }

    function selectedFlash(msg){
      const el = document.createElement('div');
      el.textContent = msg;
      el.style.position = 'fixed';
      el.style.left = '50%';
      el.style.top = '20%';
      el.style.transform = 'translateX(-50%)';
      el.style.background = '#000';
      el.style.color = '#fff';
      el.style.padding = '10px 16px';
      el.style.borderRadius = '6px';
      el.style.zIndex = 12000;
      document.body.appendChild(el);
      setTimeout(()=> el.remove(), 1800);
    }

    function showTempConfirmation(text){
      const el = document.createElement('div');
      el.textContent = text;
      el.style.position = 'fixed';
      el.style.left = '50%';
      el.style.top = '40%';
      el.style.transform = 'translateX(-50%)';
      el.style.background = '#fff';
      el.style.color = '#000';
      el.style.padding = '18px 24px';
      el.style.borderRadius = '8px';
      el.style.boxShadow = '0 6px 16px rgba(0,0,0,0.12)';
      el.style.zIndex = 12000;
      document.body.appendChild(el);
      setTimeout(()=> el.remove(), 2200);
    }
  });
})();
