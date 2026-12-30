(function(){
  var style = document.createElement('style');
  style.textContent =
    'body.adminChat #messages{background:linear-gradient(160deg,#7c3aed,#db2777,#f59e0b,#059669,#2563eb,#7c3aed);background-size:400% 400%;animation:adminBgMove 12s ease infinite}' +
    'body.adminChat .bubble{box-shadow:0 0 14px #fbbf24aa}' +
    '@keyframes adminBgMove{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}';
  document.head.appendChild(style);

  setInterval(function(){
    var chatPage = document.getElementById('chatPage');
    var open = chatPage && chatPage.style.display !== 'none';
    var adminChat = open && typeof other !== 'undefined' &&
      (other === ADMIN || (typeof me !== 'undefined' && me === ADMIN));
    document.body.classList.toggle('adminChat', !!adminChat);
  }, 600);
})();