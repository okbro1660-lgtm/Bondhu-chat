(function(){
  var style = document.createElement('style');
  style.textContent =
    '.helpInput{width:100%;padding:13px;margin:7px 0;border:1px solid #bbb;border-radius:12px;font-size:16px;background:transparent;color:inherit}' +
    '.helpBtn{width:100%;margin-top:10px;padding:14px;border:0;border-radius:12px;background:#7c3aed;color:#fff;font-size:16px;cursor:pointer}' +
    '.ticket{border:1px solid #8884;border-radius:14px;padding:12px;margin:10px 0;text-align:left}';
  document.head.appendChild(style);

  var box = document.createElement('div');
  box.style.cssText = 'display:none;position:fixed;inset:0;background:#000a;z-index:1500;justify-content:center;align-items:center;padding:18px';
  box.onclick = function(e){ if(e.target === box) box.style.display = 'none'; };

  var card = document.createElement('div');
  card.style.cssText = 'background:#fff;color:#222;width:100%;max-width:390px;max-height:90vh;overflow-y:auto;border-radius:24px;padding:24px';
  if(document.body.classList.contains('dark')){
    card.style.background = '#1a1a1a';
    card.style.color = '#fff';
  }

  var title = document.createElement('h2');
  title.textContent = '❓ Help Form';
  title.style.cssText = 'text-align:center;margin:4px 0 12px';
  card.appendChild(title);

  var nameIn = document.createElement('input');
  nameIn.className = 'helpInput';
  nameIn.placeholder = 'Your name';
  card.appendChild(nameIn);

  var typeIn = document.createElement('select');
  typeIn.className = 'helpInput';
  ['Forgot password','Account banned','Login problem','Muted','Other problem'].forEach(function(t){
    var o = document.createElement('option');
    o.textContent = t;
    o.style.color = '#222';
    typeIn.appendChild(o);
  });
  card.appendChild(typeIn);

  var textIn = document.createElement('textarea');
  textIn.className = 'helpInput';
  textIn.placeholder = 'Write your problem...';
  textIn.rows = 4;
  card.appendChild(textIn);

  var sendBtn = document.createElement('button');
  sendBtn.className = 'helpBtn';
  sendBtn.textContent = '📨 Submit';
  sendBtn.onclick = function(){
    var n = nameIn.value.trim();
    var t = textIn.value.trim();
    if(!n || !t){ alert('Fill name and problem'); return; }
    var ref = db.ref('support').push();
    ref.set({name:n, type:typeIn.value, text:t, time:Date.now(), reply:''}).then(function(){
      var ids = JSON.parse(localStorage.getItem('myTickets') || '[]');
      ids.push(ref.key);
      localStorage.setItem('myTickets', JSON.stringify(ids));
      textIn.value = '';
      alert('✅ Sent to Admin. Reply will come here.');
      loadMyTickets();
    });
  };
  card.appendChild(sendBtn);

  var myTitle = document.createElement('h3');
  myTitle.textContent = '📬 My Requests';
  card.appendChild(myTitle);

  var myList = document.createElement('div');
  card.appendChild(myList);

  function loadMyTickets(){
    var ids = JSON.parse(localStorage.getItem('myTickets') || '[]');
    myList.innerHTML = ids.length ? '' : 'No request yet.';
    ids.forEach(function(id){
      db.ref('support/' + id).on('value', function(s){
        var old = document.getElementById('ticket-' + id);
        if(old) old.remove();
        if(!s.exists()) return;
        var v = s.val();
        var div = document.createElement('div');
        div.className = 'ticket';
        div.id = 'ticket-' + id;
        var p1 = document.createElement('div');
        p1.textContent = '📌 ' + v.type + ': ' + v.text;
        var p2 = document.createElement('div');
        p2.style.marginTop = '8px';
        p2.textContent = v.reply ? '👑 Admin: ' + v.reply : '⏳ Waiting for Admin reply...';
        div.appendChild(p1);
        div.appendChild(p2);
        myList.appendChild(div);
      });
    });
  }

  var closeBtn = document.createElement('button');
  closeBtn.className = 'helpBtn';
  closeBtn.style.background = '#555';
  closeBtn.textContent = 'Close';
  closeBtn.onclick = function(){ box.style.display = 'none'; };
  card.appendChild(closeBtn);

  box.appendChild(card);
  document.body.appendChild(box);

  function openHelp(){
    if(typeof me !== 'undefined' && me) nameIn.value = me;
    box.style.display = 'flex';
    loadMyTickets();
  }

  var loginHelp = document.createElement('button');
  loginHelp.className = 'helpBtn';
  loginHelp.textContent = '❓ Help';
  loginHelp.onclick = openHelp;
  document.getElementById('loginPage').appendChild(loginHelp);

  var menuBtn = document.createElement('button');
  menuBtn.textContent = '❓ Help';
  menuBtn.onclick = function(){ closeMenu(); openHelp(); };
  document.getElementById('topMenu').appendChild(menuBtn);

  var adminBox = document.createElement('div');
  adminBox.innerHTML = '<h3>❓ Support Requests</h3>';
  var adminList = document.createElement('div');
  adminBox.appendChild(adminList);
  var adminBody = document.querySelector('.adminBody');
  adminBody.insertBefore(adminBox, adminBody.children[1]);

  db.ref('support').on('value', function(s){
    adminList.innerHTML = '';
    if(typeof me === 'undefined' || me !== ADMIN) return;
    if(!s.exists()){ adminList.textContent = 'No support request.'; return; }
    s.forEach(function(c){
      var v = c.val();
      var div = document.createElement('div');
      div.className = 'ticket';
      var p = document.createElement('div');
      p.textContent = '👤 ' + v.name + ' | 📌 ' + v.type + '\n' + v.text;
      p.style.whiteSpace = 'pre-wrap';
      div.appendChild(p);
      if(v.reply){
        var r = document.createElement('div');
        r.textContent = '👑 You: ' + v.reply;
        r.style.marginTop = '8px';
        div.appendChild(r);
      }
      var input = document.createElement('input');
      input.className = 'helpInput';
      input.placeholder = 'Write reply...';
      div.appendChild(input);
      var replyBtn = document.createElement('button');
      replyBtn.className = 'helpBtn';
      replyBtn.textContent = '↩ Reply';
      replyBtn.onclick = function(){
        if(!input.value.trim()) return;
        db.ref('support/' + c.key + '/reply').set(input.value.trim());
      };
      div.appendChild(replyBtn);
      var delBtn = document.createElement('button');
      delBtn.className = 'helpBtn';
      delBtn.style.background = '#e53935';
      delBtn.textContent = '🗑 Delete Request';
      delBtn.onclick = function(){
        if(confirm('Delete this request?')) db.ref('support/' + c.key).remove();
      };
      div.appendChild(delBtn);
      adminList.appendChild(div);
    });
  });
})();