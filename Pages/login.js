// login.js - simple client-side login for demo
(function(){
  'use strict';
  function ready(fn){ if(document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }
  ready(function(){
    const form = document.getElementById('loginForm');
    const emailInput = document.getElementById('emailInput');
    const passwordInput = document.getElementById('passwordInput');
    const toggle = document.getElementById('togglePassword');
  const info = document.getElementById('infoLine');
  const infoText = document.getElementById('infoText');

    // toggle password visibility
    if(toggle){
      toggle.addEventListener('click', ()=>{
        if(passwordInput.type === 'password') { passwordInput.type = 'text'; toggle.textContent = '🙈'; }
        else { passwordInput.type = 'password'; toggle.textContent = '👁️'; }
      });
    }

    // submit handler
    if(form){
      form.addEventListener('submit', function(e){
        e.preventDefault();
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        if(!email || !password){
          showInfo('Please enter both email and password');
          return;
        }
        // simple validation: email contains @ and password length >=4
        if(!email.includes('@') || password.length < 4){
          showInfo('Invalid credentials');
          return;
        }
        // success: set auth flag and redirect
        localStorage.setItem('nexa_auth', '1');
        // redirect to landing
        window.location.href = 'landing.html';
      });
    }

    function showInfo(msg){
      if(!info) return;
      // set only the text node to preserve the icon
      if(infoText) infoText.textContent = msg;
      info.style.visibility = 'visible';
      setTimeout(()=>{ info.style.visibility = 'hidden'; }, 2800);
    }
  });
})();
