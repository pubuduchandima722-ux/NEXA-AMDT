// signout.js - handles clearing demo auth and redirecting to login
(function(){
  function ready(fn){
    if(document.readyState !== 'loading') return fn();
    document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function(){
    var btn = document.getElementById('signOut');
    if(!btn) return;

    function doSignOut(){
      try{
        localStorage.removeItem('nexa_auth');
      }catch(e){
        // ignore
      }
      // navigate to login page
      window.location.href = 'login.html';
    }

    btn.addEventListener('click', doSignOut);
    btn.addEventListener('keydown', function(e){
      if(e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar'){
        e.preventDefault();
        doSignOut();
      }
    });
  });
})();
