(function(){
  var scores = {};
  try{ scores = JSON.parse(localStorage.getItem('lastChatTimes') || '{}'); }catch(e){}

  function saveScores(){
    try{ localStorage.setItem('lastChatTimes', JSON.stringify(scores)); }catch(e){}
  }
  function touch(name, time){
    if(!name || name === me) return;
    time = time || Date.now();
    if(!scores[name] || time > scores[name]){
      scores[name] = time;
      saveScores();
    }
  }

  var oldOpenChat = window.openChat;
  if(typeof oldOpenChat === 'function'){
    window.openChat = function(name){
      touch(name);
      return oldOpenChat.apply(this, arguments);
    };
  }

  function scanMessages(node, participants){
    if(!node || typeof node !== 'object') return;
    if(node.time && (node.from || node.sender)){
      var otherName = participants.filter(function(p){ return p !== me; })[0];
      if(!otherName) otherName = node.from === me ? node.to : node.from;
      touch(otherName, node.time);
      return;
    }
    Object.keys(node).forEach(function(k){
      scanMessages(node[k], participants);
    });
  }

  db.ref('chats').on('value', function(s){
    var all = s.val() || {};
    Object.keys(all).forEach(function(chatId){
      var participants = chatId.split('_');
      if(participants.indexOf(me) === -1 && participants.length > 1) return;
      scanMessages(all[chatId], participants);
    });
  });

  var lastCounts = {};
  setInterval(function(){
    var rows = Array.prototype.slice.call(document.querySelectorAll('.userRow'));
    if(!rows.length) return;

    rows.forEach(function(row, i){
      if(row.dataset.origIndex === undefined) row.dataset.origIndex = i;
      var badge = row.querySelector('.badge');
      var count = badge ? parseInt(badge.textContent) || 0 : 0;
      if(lastCounts[row.dataset.name] !== undefined && count > lastCounts[row.dataset.name]){
        touch(row.dataset.name);
      }
      lastCounts[row.dataset.name] = count;
    });

    var sorted = rows.slice().sort(function(a, b){
      var diff = (scores[b.dataset.name] || 0) - (scores[a.dataset.name] || 0);
      if(diff !== 0) return diff;
      return a.dataset.origIndex - b.dataset.origIndex;
    });

    var changed = sorted.some(function(row, i){ return row !== rows[i]; });
    if(changed){
      var parent = rows[0].parentNode;
      sorted.forEach(function(row){ parent.appendChild(row); });
    }
  }, 1000);
})();