(function(){
  var style = document.createElement('style');
  style.textContent =
    '#sparkleLayer{display:none;position:fixed;inset:0;z-index:1;pointer-events:none;overflow:hidden}' +
    'body.adminChat #sparkleLayer{display:block}' +
    'body.adminChat #messages{background:linear-gradient(160deg,#2e1065,#7c3aed,#b45309,#7c3aed);background-size:300% 300%;animation:adminBgMove 8s ease infinite}' +
    'body.adminChat .bubble{box-shadow:0 0 14px #fbbf24aa}' +
    '.sparkle{position:absolute;color:#fde68a;animation:sparkleTwinkle 1.6s ease-in-out infinite}' +
    '@keyframes adminBgMove{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}' +
    '@keyframes sparkleTwinkle{0%,100%{opacity:.15;transform:scale(.6) rotate(0deg)}50%{opacity:1;transform:scale(1.3) rotate(40deg)}}';
  document.head.appendChild(style);

  var layer = document.createElement('div');
  layer.id = 'sparkleLayer';
  var icons = ['✨','⭐','✦','💫','🌟'];
  for(var i = 0; i < 45; i++){
    var s = document.createElement('span');
    s.className = 'sparkle';
    s.textContent = icons[Math.floor(Math.random() * icons.length)];
    s.style.left = Math.random() * 96 + '%';
    s.style.top = (18 + Math.random() * 72) + '%';
    s.style.fontSize = (12 + Math.random() * 20) + 'px';
    s.style.animationDelay = (Math.random() * 1.6) + 's';
    layer.appendChild(s);
  }
  document.body.appendChild(layer);

  setInterval(function(){
    var chatPage = document.getElementById('chatPage');
    var open = chatPage && chatPage.style.display !== 'none';
    var adminChat = open && typeof other !== 'undefined' &&
      (other === ADMIN || (typeof me !== 'undefined' && me === ADMIN));
    document.body.classList.toggle('adminChat', !!adminChat);
  }, 600);
})();