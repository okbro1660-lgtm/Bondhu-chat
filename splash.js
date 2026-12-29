(function(){
  var style = document.createElement('style');
  style.textContent =
    '#splash{position:fixed;inset:0;background:linear-gradient(160deg,#7c3aed,#4c1d95);z-index:5000;display:flex;flex-direction:column;justify-content:center;align-items:center;color:#fff;transition:opacity .6s;overflow:hidden}' +
    '#splash.hide{opacity:0;pointer-events:none}' +
    '#splashLogo{font-size:90px;animation:splashBounce 1s ease infinite alternate}' +
    '#splashName{font-size:42px;font-weight:bold;margin-top:10px;animation:splashFade 1.2s ease both}' +
    '#splashTag{font-size:17px;color:#e9d5ff;margin-top:6px;animation:splashFade 1.2s .3s ease both}' +
    '#splashDots{margin-top:26px;font-size:22px;letter-spacing:8px;animation:splashFade 1.2s .5s ease both}' +
    '.splashCircle{position:absolute;border-radius:50%;background:#ffffff22;animation:splashFloat 4s ease-in-out infinite alternate}' +
    '@keyframes splashBounce{from{transform:translateY(0) scale(1)}to{transform:translateY(-18px) scale(1.08)}}' +
    '@keyframes splashFade{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}' +
    '@keyframes splashFloat{from{transform:translateY(0)}to{transform:translateY(-50px)}}';
  document.head.appendChild(style);

  var splash = document.createElement('div');
  splash.id = 'splash';
  splash.innerHTML =
    '<div class="splashCircle" style="width:130px;height:130px;top:8%;left:-40px"></div>' +
    '<div class="splashCircle" style="width:90px;height:90px;top:20%;right:-25px;animation-delay:.7s"></div>' +
    '<div class="splashCircle" style="width:160px;height:160px;bottom:-60px;right:12%;animation-delay:1.2s"></div>' +
    '<div class="splashCircle" style="width:70px;height:70px;bottom:16%;left:10%;animation-delay:.4s"></div>' +
    '<div id="splashLogo">💬</div>' +
    '<div id="splashName">Bondhu Chat</div>' +
    '<div id="splashTag">Chat with your friends 💜</div>' +
    '<div id="splashDots">●●●</div>';
  document.body.appendChild(splash);

  setTimeout(function(){
    splash.classList.add('hide');
    setTimeout(function(){ splash.remove(); }, 700);
  }, 2200);
})();