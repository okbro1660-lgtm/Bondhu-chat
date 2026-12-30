(function(){
  var style = document.createElement('style');
  style.textContent =
    '#blockBox{display:none;position:fixed;inset:0;background:#000a;z-index:1700;justify-content:center;align-items:center;padding:18px}' +
    '#blockCard{background:#fff;color:#222;width:100%;max-width:360px;max-height:85vh;overflow-y:auto;border-radius:24px;padding:24px;text-align:center}' +
    'body.dark #blockCard{background:#1a1a1a;color:#fff}' +
    '.blockedRow{display:flex;justify-content:space-between;align-items:center;padding:12px 4px;border-bottom:1px solid #8884;font-size:17px}' +
    '.unblockBtn{background:#7c3aed;color:#fff;border:0;border-radius:10px;padding:9px 16px;cursor:pointer}';
  document.head.appendChild(style);

  var blocked = {};
  function listenBlocked(){
    if(typeof me === 'undefined' || !me){ setTimeout(listenBlocked, 800); return; }
    db.ref('users/' + me + '/blocked').on('value', function(s){
      blocked = s.val() || {};
    });
  }
  listenBlocked();
  window.isBlocked = function(name){ return !!blocked[name]; };

  var box = document.createElement('div');
  box.id = 'blockBox';
  box.onclick = function(e){ if(e.target === box) box.style.display = 'none'; };
  box.innerHTML =
    '<div id="blockCard">' +
      '<h3>🚫 Blocked Users</h3>' +
      '<div id="blockedList"></div>' +
      '<button class="visitBtn" id="blockClose" style="background:#555">Close</button>' +
    '</div>';
  document.body.appendChild(box);
  document.getElementById('blockClose').onclick = function(){ box.style.display = 'none'; };

  function openBlockedList(){
    var list = document.getElementById('blockedList');
    list.innerHTML = '';
    var names = Object.keys(blocked);
    if(!names.length){
      list.innerHTML = '<p style="color:#888">No blocked users</p>';
    }
    names.forEach(function(name){
      var row = document.createElement('div');
      row.className = 'blockedRow';
      var label = document.createElement('span');
      label.textContent = '🚫 ' + name;
      var btn = document.createElement('button');
      btn.className = 'unblockBtn';
      btn.textContent = 'Unblock';
      btn.onclick = function(){
        db.ref('users/' + me + '/blocked/' + name).remove();
        setTimeout(openBlockedList, 400);
      };
      row.appendChild(label);
      row.appendChild(btn);
      list.appendChild(row);
    });
    box.style.display = 'flex';
  }

  var menuBtn = document.createElement('button');
  menuBtn.textContent = '🚫 Blocked Users';
  menuBtn.onclick = function(){
    closeMenu();
    openBlockedList();
  };
  document.getElementById('topMenu').appendChild(menuBtn);

  function visitingName(){
    var el = document.getElementById('visitName');
    if(!el) return '';
    return el.textContent.replace('👑','').replace('✔','').trim();
  }
  function cannotBlock(name){
    return name === me || name === ADMIN || name === 'BondhuBot';
  }

  setInterval(function(){
    var card = document.getElementById('visitCard');
    var name = visitingName();
    if(card && name && !cannotBlock(name) && !document.getElementById('visitBlock')){
      var btn = document.createElement('button');
      btn.id = 'visitBlock';
      btn.className = 'visitBtn';
      btn.style.background = '#e53935';
      btn.onclick = function(){
        var n = visitingName();
        if(cannotBlock(n)) return;
        if(blocked[n]){
          db.ref('users/' + me + '/blocked/' + n).remove();
          alert('✅ ' + n + ' unblocked');
        }else{
          if(!confirm('🚫 Block ' + n + '?')) return;
          db.ref('users/' + me + '/blocked/' + n).set(true);
          alert('🚫 ' + n + ' blocked');
        }
        document.getElementById('visitBox').style.display = 'none';
      };
      card.insertBefore(btn, document.getElementById('visitClose'));
    }
    var blockBtn = document.getElementById('visitBlock');
    if(blockBtn){
      blockBtn.textContent = blocked[name] ? '✅ Unblock' : '🚫 Block';
      blockBtn.style.display = cannotBlock(name) ? 'none' : 'block';
    }

    document.querySelectorAll('.userRow').forEach(function(row){
      row.style.display = blocked[row.dataset.name] ? 'none' : '';
    });
  }, 700);

  document.addEventListener('click', function(e){
    if(e.target.id === 'sendBtn' && typeof other !== 'undefined' && blocked[other]){
      e.stopPropagation();
      e.preventDefault();
      alert('🚫 You blocked ' + other + '. Unblock first.');
    }
  }, true);
})();