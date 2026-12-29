(function(){
  var style = document.createElement('style');
  style.textContent =
    '#groupBtn{margin-left:10px;background:#fff;color:#7c3aed;border:2px solid #7c3aed;border-radius:999px;padding:9px 20px;font-weight:bold;font-size:16px;cursor:pointer}' +
    'body.dark #groupBtn{background:#121212}' +
    '#groupPage{display:none;position:fixed;inset:0;background:#ece5dd;z-index:1400;flex-direction:column;max-width:520px;margin:0 auto}' +
    'body.dark #groupPage{background:#0b141a}' +
    '#groupHead{background:#7c3aed;color:#fff;padding:12px 14px;display:flex;align-items:center;gap:10px;font-size:18px}' +
    '#groupHead button{background:#fff;color:#7c3aed;border:0;border-radius:12px;padding:8px 12px;font-size:16px;cursor:pointer}' +
    '#groupOnline{font-size:13px;color:#e9d5ff;display:block}' +
    '#groupMsgs{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:8px}' +
    '.gBubble{background:#fff;padding:10px 14px;border-radius:14px;word-wrap:break-word;align-self:flex-start;max-width:85%;flex-shrink:0}' +
    '.gBubble.mine{background:#ede9fe;align-self:flex-end}' +
    'body.dark .gBubble{background:#1f2c34;color:#fff}' +
    'body.dark .gBubble.mine{background:#4c1d95}' +
    '.gName{font-size:13px;font-weight:bold;color:#7c3aed;display:block;margin-bottom:3px}' +
    '.gTime{display:block;text-align:right;font-size:11px;color:#888;margin-top:4px}' +
    '.gDel{background:none;border:0;color:#e53935;cursor:pointer;font-size:14px;padding:2px}' +
    '#groupSend{display:flex;gap:8px;padding:12px;background:#f0f0f0}' +
    'body.dark #groupSend{background:#1a1a1a}' +
    '#groupSend input{flex:1;margin:0}' +
    '#groupSend button{background:#7c3aed;color:#fff;border:0;border-radius:12px;padding:14px 20px;font-size:16px;cursor:pointer}';
  document.head.appendChild(style);

  var btn = document.createElement('button');
  btn.id = 'groupBtn';
  btn.textContent = '👥 Group';
  document.querySelector('.pillRow').appendChild(btn);

  document.getElementById('infoBtn').style.display = 'none';
  showInfoBtn = function(){
    document.getElementById('infoBtn').style.display = 'none';
  };
  var aboutBtn = document.createElement('button');
  aboutBtn.textContent = 'ℹ️ About';
  aboutBtn.onclick = function(){ closeMenu(); openInfo(); };
  document.getElementById('topMenu').appendChild(aboutBtn);

  var page = document.createElement('div');
  page.id = 'groupPage';
  page.innerHTML =
    '<div id="groupHead">' +
      '<button id="groupBack">⬅</button>' +
      '<span>👥 Bondhu Group<span id="groupOnline"></span></span>' +
    '</div>' +
    '<div id="groupMsgs"></div>' +
    '<div id="groupSend">' +
      '<input id="groupText" placeholder="Type a message...">' +
      '<button id="groupSendBtn">Send</button>' +
    '</div>';
  document.body.appendChild(page);

  var msgsBox = document.getElementById('groupMsgs');
  var textIn = document.getElementById('groupText');
  var listening = false;

  function fmt(t){
    var d = new Date(t), h = d.getHours();
    var m = String(d.getMinutes()).padStart(2,'0');
    var ap = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return h + ':' + m + ' ' + ap;
  }

  function listen(){
    if(listening) return;
    listening = true;
    db.ref('group/messages').limitToLast(100).on('value', function(s){
      msgsBox.innerHTML = '';
      s.forEach(function(c){
        var v = c.val();
        if(!v) return;
        var bubble = document.createElement('div');
        bubble.className = 'gBubble' + (v.from === me ? ' mine' : '');
        if(v.from !== me){
          var nm = document.createElement('span');
          nm.className = 'gName' + (v.from === ADMIN ? ' adminGlow' : '');
          nm.textContent = (v.from === ADMIN ? '👑 ' : '') + v.from;
          bubble.appendChild(nm);
        }
        var txt = document.createElement('span');
        txt.textContent = v.text || '';
        bubble.appendChild(txt);
        var time = document.createElement('span');
        time.className = 'gTime';
        time.textContent = fmt(v.time) + ' ';
        if(v.from === me || me === ADMIN){
          var del = document.createElement('button');
          del.className = 'gDel';
          del.textContent = '🗑';
          del.onclick = function(){
            if(confirm('Delete this message?')) db.ref('group/messages/' + c.key).remove();
          };
          time.appendChild(del);
        }
        bubble.appendChild(time);
        msgsBox.appendChild(bubble);
      });
      msgsBox.scrollTop = msgsBox.scrollHeight;
    });
    db.ref('users').on('value', function(s){
      var online = 0, total = 0;
      s.forEach(function(c){ total++; if(c.val().online) online++; });
      document.getElementById('groupOnline').textContent = online + ' online • ' + total + ' members';
    });
  }

  btn.onclick = function(){
    page.style.display = 'flex';
    listen();
    setTimeout(function(){ msgsBox.scrollTop = msgsBox.scrollHeight; }, 300);
  };
  document.getElementById('groupBack').onclick = function(){
    page.style.display = 'none';
  };

  function sendGroup(){
    var t = textIn.value.trim();
    if(!t) return;
    if(typeof myData !== 'undefined' && myData.muted && me !== ADMIN){
      alert('🔇 You are muted by Admin');
      return;
    }
    textIn.value = '';
    db.ref('group/messages').push({from: me, text: t, time: Date.now()});
  }
  document.getElementById('groupSendBtn').onclick = sendGroup;
  textIn.onkeydown = function(e){ if(e.key === 'Enter') sendGroup(); };
})();