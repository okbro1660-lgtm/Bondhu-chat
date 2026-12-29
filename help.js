(function(){
  var btn = document.createElement('button');
  btn.textContent = '❓ Help';
  btn.onclick = function(){
    closeMenu();
    box.style.display = 'flex';
  };
  document.getElementById('topMenu').appendChild(btn);

  var box = document.createElement('div');
  box.style.cssText = 'display:none;position:fixed;inset:0;background:#000a;z-index:1500;justify-content:center;align-items:center;padding:18px';
  box.onclick = function(e){ if(e.target === box) box.style.display = 'none'; };

  var card = document.createElement('div');
  card.style.cssText = 'background:#fff;color:#222;width:100%;max-width:390px;max-height:88vh;overflow-y:auto;border-radius:24px;padding:24px';
  if(document.body.classList.contains('dark')){
    card.style.background = '#1a1a1a';
    card.style.color = '#fff';
  }
  card.innerHTML =
    '<h2 style="text-align:center;margin:4px 0 14px">❓ Help</h2>' +
    '<div style="line-height:1.9;font-size:16px">' +
    '💬 <b>Chat:</b> Tap a name to start chatting<br>' +
    '📞 <b>Call:</b> Open a chat, tap 📞 or 📹<br>' +
    '📲 <b>Install:</b> Open in Chrome, tap ⋮ then Install App<br>' +
    '🌙 <b>Dark Mode:</b> Tap 🌙 at the top<br>' +
    '🔍 <b>Search:</b> Tap 🔍 and type a name<br>' +
    '🔑 <b>Forgot password?</b> Ask Admin 👑 MR_JUNAET<br>' +
    '🔇 <b>Muted?</b> Admin muted you, you cannot send messages<br>' +
    '🚫 <b>Banned?</b> You cannot enter the app<br>' +
    '🛠 <b>Maintenance?</b> App is closed for some time, come back later' +
    '</div>';

  var chatBtn = document.createElement('button');
  chatBtn.textContent = '💬 Chat with Admin';
  chatBtn.style.cssText = 'width:100%;margin-top:16px;padding:14px;border:0;border-radius:12px;background:#7c3aed;color:#fff;font-size:16px;cursor:pointer';
  chatBtn.onclick = function(){
    box.style.display = 'none';
    if(me === ADMIN){ alert('You are the Admin 👑'); return; }
    openChat(ADMIN);
  };

  var closeBtn = document.createElement('button');
  closeBtn.textContent = 'Close';
  closeBtn.style.cssText = 'width:100%;margin-top:10px;padding:14px;border:0;border-radius:12px;background:#555;color:#fff;font-size:16px;cursor:pointer';
  closeBtn.onclick = function(){ box.style.display = 'none'; };

  card.appendChild(chatBtn);
  card.appendChild(closeBtn);
  box.appendChild(card);
  document.body.appendChild(box);
})();