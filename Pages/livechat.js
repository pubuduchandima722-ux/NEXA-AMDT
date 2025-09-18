// livechat.js - simple client-side live chat widget (no backend)
(function(){
  function ready(fn){ if(document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }

  ready(function(){
    var floating = document.getElementById('floatingSupport');
    var widget = document.getElementById('liveChatWidget');
    var closeBtn = document.getElementById('liveChatClose');
    var messages = document.getElementById('liveChatMessages');
    var input = document.getElementById('liveChatInput');
    var sendBtn = document.getElementById('liveChatSend');

    if(!floating || !widget) return;

    function openWidget(){
      // Prefer setting class/display to make CSS handle layout; ensure flex so children layout correctly
      try { widget.style.display = 'flex'; } catch(e){ console.warn('Could not set widget display', e); }
      widget.setAttribute('aria-hidden','false');
      if(input) input.focus();
      // add welcome message if empty
      if(messages.children.length === 0){
        appendAgent('Hi — I\'m Nexa. How can I help you today?');
      }
    }

    function closeWidget(){
      try { widget.style.display = 'none'; } catch(e){ console.warn('Could not hide widget', e); }
      widget.setAttribute('aria-hidden','true');
      if(floating) floating.focus();
    }

    function appendUser(text){
      var el = document.createElement('div');
      el.className = 'message user';
      el.textContent = text;
      messages.appendChild(el);
      messages.scrollTop = messages.scrollHeight;
    }

    function appendAgent(text){
      var el = document.createElement('div');
      el.className = 'message agent';
      el.textContent = text;
      messages.appendChild(el);
      messages.scrollTop = messages.scrollHeight;
    }

    function sendMessage(){
      var val = input.value.trim();
      if(!val) return;
      appendUser(val);
      input.value = '';
      // Simulate agent reply
      setTimeout(function(){
        appendAgent('Thanks — We received your message: "' + val + '". We will get back to you shortly.');
      }, 800);
    }

    floating.addEventListener('click', function(){
      openWidget();
    });
    floating.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' ') openWidget(); });

  if(closeBtn) closeBtn.addEventListener('click', closeWidget);
  else console.warn('livechat: close button not found');

  if(sendBtn) sendBtn.addEventListener('click', sendMessage);
  else console.warn('livechat: send button not found');

    if(input){
      input.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); sendMessage(); } });
    } else console.warn('livechat: input element not found');

    // Ensure widget is not trapped behind other elements by forcing a high z-index if not set
    try {
      var z = window.getComputedStyle(widget).zIndex;
      if(!z || parseInt(z) < 10000) widget.style.zIndex = '10010';
    } catch(e) { /* ignore */ }

  });
})();
