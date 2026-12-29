(function(){
  var style = document.createElement('style');
  style.textContent =
    '#notifyBanner{display:none;position:fixed;top:14px;left:50%;transform:translateX(-50%);background:#7c3aed;color:#fff;padding:14px 20px;border-radius:16px;z-index:3000;font-size:16px;box-shadow:0 4px 18px #0006;cursor:pointer;max-width:90%;text-align:center}';
  document.head.appendChild(style);

  var banner = document.createElement('div');
  banner.id = 'notifyBanner';
  document.body.appendChild(banner);

  var bannerTimer = null;
  function showBanner(text, name){
    banner.textContent = text;
    banner.style.display = 'block';
    banner.onclick = function(){
      banner.style.display = 'none';
      if(name) openChat(name);
    };
    clearTimeout(bannerTimer);
    bannerTimer = setTimeout(function(){ banner.style.display = 'none'; }, 5000);
    if(navigator.vibrate) navigator.vibrate([200,100,200]);
    try{
      var ctx = new (window.AudioContext || window.webkitAudioContext)();
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.frequency.value = 880;
      gain.gain.value = 0.15;
      osc.start();
      osc.stop(ctx.currentTime + 0.35);
    }catch(e){}
    if(window.Notification && Notification.permission === 'granted' && document.hidden){
      new Notification('💬 Bondhu Chat', {body: text});
    }
  }
  window.showNotify = showBanner;

  var bellBtn = document.createElement('button');
  bellBtn.textContent = '🔔 Notifications On';
  bellBtn.onclick = function(){
    closeMenu();
    if(!window.Notification){
      alert('This browser does not support notifications');
      return;
    }
    Notification.requestPermission().then(function(p){
      alert(p === 'granted' ? '✅ Notifications ON' : '❌ Notifications blocked. Browser settings থেকে Allow করো');
    });
  };
  document.getElementById('topMenu').appendChild(bellBtn);

  var lastCounts = {};
  var firstScan = true;
  setInterval(function(){
    document.querySelectorAll('.userRow').forEach(function(row){
      var name = row.dataset.name;
      var badge = row.querySelector('.badge');
      var count = badge ? parseInt(badge.textContent) || 0 : 0;
      if(!firstScan && lastCounts[name] !== undefined && count > lastCounts[name]){
        var chatOpen = document.getElementById('chatPage').style.display !== 'none' &&
                       typeof other !== 'undefined' && other === name;
        if(!chatOpen){
          showBanner('💬 ' + name + ' sent you a message', name);
        }
      }
      lastCounts[name] = count;
    });
    firstScan = false;
  }, 1000);
})();