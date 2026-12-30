(function(){
  var style = document.createElement('style');
  style.textContent =
    '#storyBox{display:none;position:fixed;inset:0;background:linear-gradient(180deg,#a5d8ff 0%,#e0f2fe 55%,#bbf7d0 55%,#86efac 100%);z-index:4000;overflow:hidden;max-width:520px;margin:0 auto}' +
    '#storyClose{position:absolute;top:16px;right:16px;background:#7c3aed;color:#fff;border:0;border-radius:50%;width:46px;height:46px;font-size:20px;cursor:pointer;z-index:5}' +
    '#storyTitle{position:absolute;top:26px;left:0;right:0;text-align:center;font-size:34px;font-weight:bold;color:#4c1d95;animation:storyTitlePop 1s ease both}' +
    '.storySun{position:absolute;top:80px;right:34px;font-size:56px;animation:storySpin 9s linear infinite}' +
    '.storyCloud{position:absolute;font-size:52px;animation:storyCloudMove 14s linear infinite}' +
    '.storyFriend{position:absolute;bottom:19%;font-size:64px;animation:storyWalk 7s linear infinite}' +
    '.storyBubble{position:absolute;background:#fff;color:#333;padding:9px 14px;border-radius:16px;font-size:16px;font-weight:bold;opacity:0;animation:storyBubblePop 7s ease infinite;box-shadow:0 3px 10px #0003;white-space:nowrap}' +
    '.storyHeart{position:absolute;font-size:28px;opacity:0;animation:storyHeartFloat 4s ease infinite}' +
    '#storyPhone{position:absolute;left:50%;bottom:38%;transform:translateX(-50%);font-size:74px;animation:storyPhoneBounce 1s ease infinite alternate}' +
    '.storyTree{position:absolute;bottom:16%;font-size:70px}' +
    '@keyframes storyTitlePop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:scale(1)}}' +
    '@keyframes storySpin{from{transform:rotate(0)}to{transform:rotate(360deg)}}' +
    '@keyframes storyCloudMove{from{left:-90px}to{left:110%}}' +
    '@keyframes storyWalk{0%{left:-80px;transform:translateY(0)}25%{transform:translateY(-12px)}50%{transform:translateY(0)}75%{transform:translateY(-12px)}100%{left:110%;transform:translateY(0)}}' +
    '@keyframes storyBubblePop{0%,100%{opacity:0;transform:scale(.6)}12%,42%{opacity:1;transform:scale(1)}55%{opacity:0}}' +
    '@keyframes storyHeartFloat{0%{opacity:0;transform:translateY(0) scale(.7)}30%{opacity:1}100%{opacity:0;transform:translateY(-130px) scale(1.2)}}' +
    '@keyframes storyPhoneBounce{from{transform:translateX(-50%) translateY(0) rotate(-5deg)}to{transform:translateX(-50%) translateY(-16px) rotate(5deg)}}';
  document.head.appendChild(style);

  var box = document.createElement('div');
  box.id = 'storyBox';
  box.innerHTML =
    '<button id="storyClose">✕</button>' +
    '<div id="storyTitle">💬 Bondhu Chat</div>' +
    '<div class="storySun">☀️</div>' +
    '<div class="storyCloud" style="top:110px">☁️</div>' +
    '<div class="storyCloud" style="top:170px;animation-delay:5s;font-size:40px">☁️</div>' +
    '<div class="storyCloud" style="top:90px;animation-delay:9s;font-size:44px">☁️</div>' +
    '<div class="storyTree" style="left:4%">🌳</div>' +
    '<div class="storyTree" style="right:4%">🌳</div>' +
    '<div id="storyPhone">📱</div>' +
    '<div class="storyBubble" style="left:12%;bottom:56%">Hi friend! 👋</div>' +
    '<div class="storyBubble" style="right:10%;bottom:62%;animation-delay:1.6s">Hello! 😀</div>' +
    '<div class="storyBubble" style="left:16%;bottom:68%;animation-delay:3.2s">Let\'s chat! 💬</div>' +
    '<div class="storyBubble" style="right:14%;bottom:52%;animation-delay:4.8s">Okay! 🎉</div>' +
    '<div class="storyHeart" style="left:30%;bottom:42%">💜</div>' +
    '<div class="storyHeart" style="left:55%;bottom:40%;animation-delay:1.2s">❤️</div>' +
    '<div class="storyHeart" style="left:70%;bottom:44%;animation-delay:2.2s">💜</div>' +
    '<div class="storyFriend" style="animation-delay:0s">🚶</div>' +
    '<div class="storyFriend" style="animation-delay:2.2s;font-size:58px">🚶‍♀️</div>' +
    '<div class="storyFriend" style="animation-delay:4.4s;font-size:54px">🧒</div>' +
    '<div class="storyFriend" style="animation-delay:1.1s;font-size:50px;bottom:12%">🐶</div>';
  document.body.appendChild(box);

  document.getElementById('storyClose').onclick = function(){
    box.style.display = 'none';
  };

  setInterval(function(){
    document.querySelectorAll('h1,h2,div,span').forEach(function(el){
      if(el.dataset.story) return;
      if(el.children.length === 0 && el.textContent.indexOf('Bondhu') !== -1 && el.textContent.indexOf('Chat') !== -1){
        el.dataset.story = '1';
        el.style.cursor = 'pointer';
        el.onclick = function(){ box.style.display = 'block'; };
      }
    });
  }, 1000);
})();