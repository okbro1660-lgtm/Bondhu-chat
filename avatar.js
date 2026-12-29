(function(){
  var style = document.createElement('style');
  style.textContent =
    '#chatAvatar{width:42px;height:42px;border-radius:50%;background:#fff;color:#7c3aed;display:flex;justify-content:center;align-items:center;font-weight:bold;font-size:20px;flex-shrink:0;cursor:pointer}' +
    '.msgAvatar{width:30px;height:30px;border-radius:50%;background:#7c3aed;color:#fff;display:inline-flex;justify-content:center;align-items:center;font-weight:bold;font-size:15px;margin-right:7px;vertical-align:middle;flex-shrink:0}' +
    '.bubble.mine .msgAvatar{margin-right:0;margin-left:7px;background:#fff;color:#7c3aed}';
  document.head.appendChild(style);

  var emojiMap = {};
  db.ref('users').on('value', function(s){
    emojiMap = {};
    s.forEach(function(c){
      if(c.val().emoji) emojiMap[c.key] = c.val().emoji;
    });
  });

  function avatarFor(name){
    return emojiMap[name] || (name ? name.charAt(0).toUpperCase() : '?');
  }

  var headAvatar = document.createElement('div');
  headAvatar.id = 'chatAvatar';
  headAvatar.textContent = '?';
  headAvatar.onclick = function(){
    document.getElementById('chatWith').click();
  };
  var chatWith = document.getElementById('chatWith');
  chatWith.parentNode.insertBefore(headAvatar, chatWith);

  setInterval(function(){
    if(typeof other !== 'undefined' && other){
      headAvatar.textContent = avatarFor(other);
    }
    document.querySelectorAll('#messages .bubble').forEach(function(b){
      if(b.dataset.av){
        var existing = b.querySelector('.msgAvatar');
        if(existing){
          existing.textContent = avatarFor(b.classList.contains('mine') ? me : other);
        }
        return;
      }
      b.dataset.av = '1';
      var av = document.createElement('span');
      av.className = 'msgAvatar';
      av.textContent = avatarFor(b.classList.contains('mine') ? me : other);
      if(b.classList.contains('mine')){
        b.appendChild(av);
      }else{
        b.insertBefore(av, b.firstChild);
      }
    });
  }, 700);
})();