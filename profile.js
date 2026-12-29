(function(){
  var style = document.createElement('style');
  style.textContent =
    '#visitBox{display:none;position:fixed;inset:0;background:#000a;z-index:1500;justify-content:center;align-items:center;padding:18px}' +
    '#visitCard{background:#fff;color:#222;width:100%;max-width:360px;border-radius:24px;padding:28px;text-align:center}' +
    'body.dark #visitCard{background:#1a1a1a;color:#fff}' +
    '#visitCircle{width:110px;height:110px;border-radius:50%;background:#7c3aed;color:#fff;display:flex;justify-content:center;align-items:center;font-weight:bold;font-size:48px;margin:0 auto}' +
    '#visitName{font-size:26px;font-weight:bold;margin-top:12px}' +
    '#visitBio{margin:14px 0;line-height:1.6;color:#666;white-space:pre-wrap;word-wrap:break-word}' +
    'body.dark #visitBio{color:#bbb}' +
    '.visitBtn{width:100%;margin-top:10px;padding:14px;border:0;border-radius:12px;background:#7c3aed;color:#fff;font-size:16px;cursor:pointer}' +
    '#myBio{width:100%;max-width:320px;padding:13px;border:1px solid #bbb;border-radius:12px;font-size:16px;background:transparent;color:inherit}';
  document.head.appendChild(style);

  var box = document.createElement('div');
  box.id = 'visitBox';
  box.onclick = function(e){ if(e.target === box) box.style.display = 'none'; };
  box.innerHTML =
    '<div id="visitCard">' +
      '<div id="visitCircle">?</div>' +
      '<div id="visitName"></div>' +
      '<div id="visitTag"></div>' +
      '<div id="visitStatus"></div>' +
      '<div id="visitBio"></div>' +
      '<button class="visitBtn" id="visitMsg">💬 Message</button>' +
      '<button class="visitBtn" id="visitClose" style="background:#555">Close</button>' +
    '</div>';
  document.body.appendChild(box);

  var visiting = '';
  function openVisit(name){
    visiting = name;
    db.ref('users/' + name).once('value').then(function(s){
      var u = s.val() || {};
      document.getElementById('visitCircle').textContent = u.bot ? '🤖' : name.charAt(0).toUpperCase();
      var nm = document.getElementById('visitName');
      nm.textContent = (name === ADMIN ? '👑 ' : '') + name + (u.verified ? ' ✔' : '');
      nm.className = name === ADMIN ? 'adminGlow' : (u.glow ? 'glowName' : '');
      var tag = name === ADMIN ? '👑 Admin' : (u.role === 'mod' ? '🛡 Moderator' : (u.title || ''));
      var tagEl = document.getElementById('visitTag');
      tagEl.textContent = tag;
      tagEl.className = name === ADMIN ? 'adminTag' : 'titleTag';
      tagEl.style.fontSize = '15px';
      document.getElementById('visitStatus').textContent = u.online ? '🟢 Online' : '⚪ Offline';
      document.getElementById('visitBio').textContent = u.bio || 'No bio yet.';
      document.getElementById('visitMsg').style.display = name === me ? 'none' : 'block';
      box.style.display = 'flex';
    });
  }
  document.getElementById('visitClose').onclick = function(){ box.style.display = 'none'; };
  document.getElementById('visitMsg').onclick = function(){
    box.style.display = 'none';
    openChat(visiting);
  };

  setInterval(function(){
    document.querySelectorAll('.userRow').forEach(function(row){
      if(row.dataset.pf) return;
      row.dataset.pf = '1';
      var circle = row.querySelector('.circle');
      if(circle){
        circle.style.cursor = 'pointer';
        circle.onclick = function(e){
          e.stopPropagation();
          openVisit(row.dataset.name);
        };
      }
    });
  }, 800);

  var chatWith = document.getElementById('chatWith');
  chatWith.style.cursor = 'pointer';
  chatWith.onclick = function(){ if(other) openVisit(other); };

  var bioBox = document.createElement('textarea');
  bioBox.id = 'myBio';
  bioBox.rows = 3;
  bioBox.maxLength = 150;
  bioBox.placeholder = 'Write your bio...';
  var saveBtn = document.createElement('button');
  saveBtn.className = 'profileBtn';
  saveBtn.textContent = '💾 Save Bio';
  saveBtn.onclick = function(){
    db.ref('users/' + me + '/bio').set(bioBox.value.trim()).then(function(){
      alert('✅ Bio saved');
    });
  };
  var body = document.querySelector('.profileBody');
  var themeBtn = document.getElementById('themeBtn2');
  body.insertBefore(bioBox, themeBtn);
  body.insertBefore(saveBtn, themeBtn);

  setInterval(function(){
    if(document.activeElement !== bioBox && typeof myData !== 'undefined'){
      bioBox.value = myData.bio || '';
    }
  }, 1500);
})();