(function(){
  var style = document.createElement('style');
  style.textContent =
    '#adBox{display:none;position:fixed;inset:0;background:linear-gradient(160deg,#7c3aed,#312e81);z-index:4000;overflow:hidden;max-width:520px;margin:0 auto;color:#fff;text-align:center}' +
    '#adClose{position:absolute;top:16px;right:16px;background:#fff;color:#7c3aed;border:0;border-radius:50%;width:46px;height:46px;font-size:20px;cursor:pointer;z-index:5}' +
    '#adBadge{position:absolute;top:22px;left:18px;background:#f59e0b;color:#fff;padding:6px 14px;border-radius:999px;font-weight:bold;font-size:14px}' +
    '.adSlide{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:30px;opacity:0;animation:adSlideShow 12s ease infinite}' +
    '.adIcon{font-size:110px;animation:adBounce 1s ease infinite alternate}' +
    '.adHead{font-size:42px;font-weight:bold;margin-top:16px;line-height:1.2}' +
    '.adSub{font-size:20px;color:#e9d5ff;margin-top:12px;line-height:1.5}' +
    '#adJoin{position:absolute;left:50%;transform:translateX(-50%);bottom:15%;background:#f59e0b;color:#fff;border:0;border-radius:999px;padding:16px 42px;font-size:22px;font-weight:bold;cursor:pointer;animation:adJoinPulse 1s ease infinite alternate;z-index:5}' +
    '.adFriend{position:absolute;bottom:4%;font-size:52px;animation:adWalk 8s linear infinite}' +
    '.adHeart{position:absolute;font-size:26px;opacity:0;animation:adHeartFloat 4s ease infinite}' +
    '@keyframes adSlideShow{0%{opacity:0;transform:scale(.85)}4%,21%{opacity:1;transform:scale(1)}25%,100%{opacity:0;transform:scale(1.08)}}' +
    '@keyframes adBounce{from{transform:translateY(0) rotate(-4deg)}to{transform:translateY(-18px) rotate(4deg)}}' +
    '@keyframes adJoinPulse{from{transform:translateX(-50%) scale(1)}to{transform:translateX(-50%) scale(1.1)}}' +
    '@keyframes adWalk{from{left:-70px}to{left:110%}}' +
    '@keyframes adHeartFloat{0%{opacity:0;transform:translateY(0)}30%{opacity:1}100%{opacity:0;transform:translateY(-140px)}}';
  document.head.appendChild(style);

  var box = document.createElement('div');
  box.id = 'adBox';
  box.innerHTML =
    '<div id="adBadge">📣 AD</div>' +
    '<button id="adClose">✕</button>' +
    '<div class="adSlide" style="animation-delay:0s">' +
      '<div class="adIcon">💬</div>' +
      '<div class="adHead">Bondhu Chat</div>' +
      '<div class="adSub">Chat with your friends<br>anytime, anywhere! 💜</div>' +
    '</div>' +
    '<div class="adSlide" style="animation-delay:3s">' +
      '<div class="adIcon">👥</div>' +
      '<div class="adHead">Group Chat</div>' +
      '<div class="adSub">All your friends<br>in one group! 🎉</div>' +
    '</div>' +
    '<div class="adSlide" style="animation-delay:6s">' +
      '<div class="adIcon">📹</div>' +
      '<div class="adHead">Video Call</div>' +
      '<div class="adSub">See your friends<br>face to face! 😀</div>' +
    '</div>' +
    '<div class="adSlide" style="animation-delay:9s">' +
      '<div class="adIcon">🎮</div>' +
      '<div class="adHead">Games & Fun</div>' +
      '<div class="adSub">Play, laugh and<br>enjoy together! 🏆</div>' +
    '</div>' +
    '<div class="adHeart" style="left:22%;bottom:30%">💜</div>' +
    '<div class="adHeart" style="left:68%;bottom:28%;animation-delay:1.3s">❤️</div>' +
    '<div class="adHeart" style="left:45%;bottom:26%;animation-delay:2.4s">⭐</div>' +
    '<button id="adJoin">Join Now! 🚀</button>' +
    '<div class="adFriend" style="animation-delay:0s">🚶</div>' +
    '<div class="adFriend" style="animation-delay:2.6s;font-size:46px">🚶‍♀️</div>' +
    '<div class="adFriend" style="animation-delay:5.2s;font-size:44px">🧒</div>';
  document.body.appendChild(box);

  function closeAd(){ box.style.display = 'none'; }
  document.getElementById('adClose').onclick = closeAd;
  document.getElementById('adJoin').onclick = closeAd;

  document.addEventListener('click', function(e){
    var el = e.target;
    for(var i = 0; i < 4 && el; i++){
      var text = (el.textContent || '').trim();
      var rect = el.getBoundingClientRect ? el.getBoundingClientRect() : {top:999};
      if(text.indexOf('Bondhu') !== -1 && text.indexOf('Chat') !== -1 && rect.top < 170){
        box.style.display = 'block';
        return;
      }
      el = el.parentNode;
    }
  }, true);
})();