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
    '#myBio{width:100%;max-width:320px;padding:13px;border:1px solid #bbb;border-radius:12px;font-size:16px;background:transparent;color:inherit}' +
    '#emojiBox{display:none;position:fixed;inset:0;background:#000a;z-index:1600;justify-content:center;align-items:center;padding:18px}' +
    '#emojiCard{background:#fff;color:#222;width:100%;max-width:360px;max-height:90vh;overflow-y:auto;border-radius:24px;padding:22px;text-align:center}' +
    'body.dark #emojiCard{background:#1a1a1a;color:#fff}' +
    '.emojiGrid{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:12px 0}' +
    '.emojiPick{font-size:28px;background:#f3efff;border:2px solid transparent;border-radius:14px;padding:7px 9px;cursor:pointer}' +
    'body.dark .emojiPick{background:#2a1a4a}' +
    '.emojiPick.selected{border-color:#7c3aed}' +
    '.adminPick{background:#fff7e0;border:2px solid #f59e0b}' +
    'body.dark .adminPick{background:#3a2a00}' +
    '#profileCircle{cursor:pointer}';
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
      document.getElementById('visitCircle').textContent = u.emoji || (u.bot ? '🤖' : name.charAt(0).toUpperCase());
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

  var emojiBox = document.createElement('div');
  emojiBox.id = 'emojiBox';
  emojiBox.onclick = function(e){ if(e.target === emojiBox) emojiBox.style.display = 'none'; };
  var emojiCard = document.createElement('div');
  emojiCard.id = 'emojiCard';
  emojiCard.innerHTML = '<h3 style="margin:4px 0">😎 Choose your emoji</h3>';
  var grid = document.createElement('div');
  grid.className = 'emojiGrid';
  ['😎','😀','😂','🥰','😍','🤩','😜','🤔','😴','🥳','😇','🤠','👑','🔥','⭐','❤️','🌸','🦁','🐯','🐼','🦊','🐸','⚽','🎮','🎧','🚀','💎','🌙'].forEach(function(e){
    var b = document.createElement('button');
    b.className = 'emojiPick';
    b.textContent = e;
    b.onclick = function(){
      db.ref('users/' + me + '/emoji').set(e);
      emojiBox.style.display = 'none';
    };
    grid.appendChild(b);
  });
  emojiCard.appendChild(grid);

  var adminTitle = document.createElement('h3');
  adminTitle.textContent = '👑 Admin Special';
  adminTitle.style.color = '#f59e0b';
  adminTitle.style.display = 'none';
  emojiCard.appendChild(adminTitle);
  var adminGrid = document.createElement('div');
  adminGrid.className = 'emojiGrid';
  adminGrid.style.display = 'none';
  emojiCard.appendChild(adminGrid);

  function buildAdminGrid(){
    var show = me === ADMIN;
    adminTitle.style.display = show ? 'block' : 'none';
    adminGrid.style.display = show ? 'flex' : 'none';
    adminGrid.innerHTML = '';
    if(!show) return;
    ['⚡','🐉','🦅','🛡️','🔱','♛','🏆','🌟','🪽','🔮'].forEach(function(e){
      var b = document.createElement('button');
      b.className = 'emojiPick adminPick';
      b.textContent = e;
      b.onclick = function(){
        db.ref('users/' + me + '/emoji').set(e);
        emojiBox.style.display = 'none';
      };
      adminGrid.appendChild(b);
    });
  }

  var emojiClose = document.createElement('button');
  emojiClose.className = 'visitBtn';
  emojiClose.style.background = '#555';
  emojiClose.textContent = 'Close';
  emojiClose.onclick = function(){ emojiBox.style.display = 'none'; };
  emojiCard.appendChild(emojiClose);
  emojiBox.appendChild(emojiCard);
  document.body.appendChild(emojiBox);

  document.getElementById('profileCircle').onclick = function(){
    buildAdminGrid();
    emojiBox.style.display = 'flex';
  };

  var emojiMap = {};
  db.ref('users').on('value', function(s){
    emojiMap = {};
    s.forEach(function(c){
      if(c.val().emoji) emojiMap[c.key] = c.val().emoji;
    });
  });

  setInterval(function(){
    document.querySelectorAll('.userRow').forEach(function(row){
      var circle = row.querySelector('.circle');
      if(circle && emojiMap[row.dataset.name]){
        var dot = circle.querySelector('.dot');
        if(circle.firstChild && circle.firstChild.nodeValue !== emojiMap[row.dataset.name]){
          circle.textContent = emojiMap[row.dataset.name];
          if(dot) circle.appendChild(dot);
        }
      }
      if(row.dataset.pf) return;
      row.dataset.pf = '1';
      if(circle){
        circle.style.cursor = 'pointer';
        circle.onclick = function(e){
          e.stopPropagation();
          openVisit(row.dataset.name);
        };
      }
    });
    if(typeof myData !== 'undefined' && myData.emoji){
      document.getElementById('myLetter').textContent = myData.emoji;
      document.getElementById('profileLetter').textContent = myData.emoji;
    }
    document.querySelectorAll('.emojiPick').forEach(function(b){
      b.classList.toggle('selected', typeof myData !== 'undefined' && myData.emoji === b.textContent);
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