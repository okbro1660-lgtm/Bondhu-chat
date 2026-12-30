(function(){
  var style = document.createElement('style');
  style.textContent =
    '#chatBgBtn{background:#fff;color:#7c3aed;border:0;border-radius:14px;width:52px;height:52px;font-size:26px;cursor:pointer;margin-left:8px}' +
    '#chatBgMenu{display:none;position:fixed;top:86px;right:14px;background:#fff;color:#222;border-radius:20px;padding:16px;z-index:1800;box-shadow:0 8px 30px #0004;width:238px}' +
    'body.dark #chatBgMenu{background:#1f2937;color:#fff}' +
    '#chatBgColors{display:grid;grid-template-columns:repeat(4,48px);gap:10px;justify-content:center;margin-top:10px}' +
    '.bgColor{width:48px;height:48px;border-radius:50%;border:3px solid #0002;cursor:pointer}' +
    '.chatBgRainbow{background:linear-gradient(160deg,#7c3aed,#db2777,#f59e0b,#059669,#2563eb,#7c3aed) !important;background-size:400% 400% !important;animation:chatBgMove 12s ease infinite}' +
    '@keyframes chatBgMove{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}';
  document.head.appendChild(style);

  var colors = [
    {name:'Default', value:''},
    {name:'Purple', value:'linear-gradient(160deg,#ede9fe,#ddd6fe)'},
    {name:'Pink', value:'linear-gradient(160deg,#fdf2f8,#fbcfe8)'},
    {name:'Blue', value:'linear-gradient(160deg,#eff6ff,#bfdbfe)'},
    {name:'Green', value:'linear-gradient(160deg,#f0fdf4,#bbf7d0)'},
    {name:'Yellow', value:'linear-gradient(160deg,#fefce8,#fde68a)'},
    {name:'Orange', value:'linear-gradient(160deg,#fff7ed,#fed7aa)'},
    {name:'Dark', value:'linear-gradient(160deg,#111827,#374151)'},
    {name:'Night', value:'linear-gradient(160deg,#1e1b4b,#312e81)'},
    {name:'Sunset', value:'linear-gradient(160deg,#f59e0b,#db2777,#7c3aed)'},
    {name:'Ocean', value:'linear-gradient(160deg,#06b6d4,#2563eb)'},
    {name:'Rainbow', value:'rainbow'}
  ];

  var menu = document.createElement('div');
  menu.id = 'chatBgMenu';
  menu.innerHTML = '<b>🎨 Chat Background</b><div id="chatBgColors"></div>';
  document.body.appendChild(menu);

  var grid = document.getElementById('chatBgColors');
  colors.forEach(function(c){
    var btn = document.createElement('button');
    btn.className = 'bgColor';
    btn.title = c.name;
    btn.style.background = c.value === 'rainbow'
      ? 'linear-gradient(45deg,#7c3aed,#db2777,#f59e0b,#059669,#2563eb)'
      : (c.value || '#f3e8d8');
    if(!c.value) btn.textContent = '↩️';
    btn.onclick = function(){
      if(typeof other !== 'undefined' && other){
        localStorage.setItem('chatBg_' + other, c.value);
      }
      menu.style.display = 'none';
      applyBg();
    };
    grid.appendChild(btn);
  });

  document.addEventListener('click', function(e){
    if(menu.style.display === 'block' && !menu.contains(e.target) && e.target.id !== 'chatBgBtn'){
      menu.style.display = 'none';
    }
  });

  function applyBg(){
    var messages = document.getElementById('messages');
    if(!messages || typeof other === 'undefined' || !other) return;
    var saved = localStorage.getItem('chatBg_' + other) || '';
    if(saved === 'rainbow'){
      messages.classList.add('chatBgRainbow');
      messages.style.background = '';
    }else{
      messages.classList.remove('chatBgRainbow');
      messages.style.background = saved;
    }
  }

  setInterval(function(){
    applyBg();
    if(document.getElementById('chatBgBtn')) return;
    var callBtns = document.querySelectorAll('#chatPage button');
    var last = null;
    callBtns.forEach(function(b){
      if(b.textContent.indexOf('📞') !== -1 || b.textContent.indexOf('📹') !== -1) last = b;
    });
    if(!last) return;
    var btn = document.createElement('button');
    btn.id = 'chatBgBtn';
    btn.textContent = '⋮';
    btn.onclick = function(){
      menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
    };
    last.parentNode.insertBefore(btn, last.nextSibling);
  }, 700);
})();