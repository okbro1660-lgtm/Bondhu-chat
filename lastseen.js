(function(){
  var lastSeenMap = {};
  var onlineMap = {};

  db.ref('users').on('value', function(s){
    lastSeenMap = {};
    onlineMap = {};
    s.forEach(function(c){
      var u = c.val() || {};
      if(u.lastSeen) lastSeenMap[c.key] = u.lastSeen;
      onlineMap[c.key] = !!u.online;
    });
  });

  function saveMyTime(){
    if(typeof me !== 'undefined' && me){
      db.ref('users/' + me + '/lastSeen').set(Date.now());
    }
  }
  setInterval(saveMyTime, 30000);
  setTimeout(saveMyTime, 2000);
  window.addEventListener('beforeunload', saveMyTime);
  document.addEventListener('visibilitychange', function(){
    if(document.hidden) saveMyTime();
  });

  function formatLastSeen(time){
    if(!time) return '⚪ Offline';
    var diff = Date.now() - time;
    var min = Math.floor(diff / 60000);
    if(min < 1) return '⚪ Last seen just now';
    if(min < 60) return '⚪ Last seen ' + min + ' min ago';
    var d = new Date(time);
    var today = new Date();
    var yesterday = new Date(Date.now() - 86400000);
    var clock = d.toLocaleTimeString([], {hour:'numeric', minute:'2-digit'});
    if(d.toDateString() === today.toDateString()) return '⚪ Last seen today at ' + clock;
    if(d.toDateString() === yesterday.toDateString()) return '⚪ Last seen yesterday at ' + clock;
    return '⚪ Last seen ' + d.toLocaleDateString() + ' at ' + clock;
  }
  window.formatLastSeen = formatLastSeen;

  setInterval(function(){
    var nameEl = document.getElementById('visitName');
    var statusEl = document.getElementById('visitStatus');
    var box = document.getElementById('visitBox');
    if(!nameEl || !statusEl || !box || box.style.display === 'none') return;
    var name = nameEl.textContent.replace('👑','').replace('✔','').trim();
    if(!name) return;
    statusEl.textContent = onlineMap[name] ? '🟢 Online' : formatLastSeen(lastSeenMap[name]);
  }, 800);
})();