(function(){
  var style = document.createElement('style');
  style.textContent =
    '#gameBox{display:none;position:fixed;inset:0;background:#111827;z-index:4000;overflow-y:auto;max-width:520px;margin:0 auto;color:#fff;text-align:center;padding:20px}' +
    '#gameClose{position:absolute;top:16px;right:16px;background:#7c3aed;color:#fff;border:0;border-radius:50%;width:46px;height:46px;font-size:20px;cursor:pointer}' +
    '.gameTab{background:#374151;color:#fff;border:0;border-radius:999px;padding:11px 18px;font-size:16px;margin:4px;cursor:pointer}' +
    '.gameTab.active{background:#7c3aed}' +
    '#tttGrid{display:grid;grid-template-columns:repeat(3,86px);gap:8px;justify-content:center;margin:18px 0}' +
    '.tttCell{width:86px;height:86px;font-size:42px;background:#1f2937;color:#fff;border:2px solid #7c3aed;border-radius:16px;cursor:pointer}' +
    '.gameBtn{background:#7c3aed;color:#fff;border:0;border-radius:12px;padding:13px 26px;font-size:17px;cursor:pointer;margin-top:12px}' +
    '#snakeCanvas{background:#000;border:2px solid #7c3aed;border-radius:12px;max-width:92vw}' +
    '.snakePad{display:grid;grid-template-columns:repeat(3,62px);gap:6px;justify-content:center;margin-top:12px}' +
    '.snakeKey{background:#374151;color:#fff;border:0;border-radius:12px;height:54px;font-size:22px;cursor:pointer}' +
    '#memGrid{display:grid;grid-template-columns:repeat(4,70px);gap:8px;justify-content:center;margin:18px 0}' +
    '.memCard{width:70px;height:70px;font-size:34px;background:#7c3aed;border:0;border-radius:14px;cursor:pointer}';
  document.head.appendChild(style);

  var box = document.createElement('div');
  box.id = 'gameBox';
  box.innerHTML =
    '<button id="gameClose">✕</button>' +
    '<h2 style="margin:6px 0 14px">🎮 Games</h2>' +
    '<button class="gameTab active" id="tabTtt">❌⭕ Tic Tac Toe</button>' +
    '<button class="gameTab" id="tabSnake">🐍 Snake</button>' +
    '<button class="gameTab" id="tabMem">🧠 Memory</button>' +
    '<div id="gameTtt"></div>' +
    '<div id="gameSnake" style="display:none"></div>' +
    '<div id="gameMem" style="display:none"></div>';
  document.body.appendChild(box);
  document.getElementById('gameClose').onclick = function(){
    box.style.display = 'none';
    stopSnake();
  };

  function showGame(name){
    ['Ttt','Snake','Mem'].forEach(function(g){
      document.getElementById('game' + g).style.display = g === name ? 'block' : 'none';
      document.getElementById('tab' + g).classList.toggle('active', g === name);
    });
    if(name !== 'Snake') stopSnake();
  }
  document.getElementById('tabTtt').onclick = function(){ showGame('Ttt'); };
  document.getElementById('tabSnake').onclick = function(){ showGame('Snake'); };
  document.getElementById('tabMem').onclick = function(){ showGame('Mem'); };

  var menuBtn = document.createElement('button');
  menuBtn.textContent = '🎮 Games';
  menuBtn.onclick = function(){
    closeMenu();
    box.style.display = 'block';
  };
  document.getElementById('topMenu').appendChild(menuBtn);

  // Tic Tac Toe
  var tttBox = document.getElementById('gameTtt');
  var board, gameOver;
  var wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  function winner(b){
    for(var i = 0; i < wins.length; i++){
      var w = wins[i];
      if(b[w[0]] && b[w[0]] === b[w[1]] && b[w[1]] === b[w[2]]) return b[w[0]];
    }
    return b.indexOf('') === -1 ? 'draw' : '';
  }
  function drawTtt(msg){
    tttBox.innerHTML = '<h3>' + msg + '</h3>';
    var grid = document.createElement('div');
    grid.id = 'tttGrid';
    board.forEach(function(v, i){
      var c = document.createElement('button');
      c.className = 'tttCell';
      c.textContent = v;
      c.onclick = function(){ playTtt(i); };
      grid.appendChild(c);
    });
    tttBox.appendChild(grid);
    var again = document.createElement('button');
    again.className = 'gameBtn';
    again.textContent = '🔄 Play Again';
    again.onclick = startTtt;
    tttBox.appendChild(again);
  }
  function botMove(){
    var empty = board.map(function(v,i){ return v ? -1 : i; }).filter(function(i){ return i >= 0; });
    for(var s = 0; s < 2; s++){
      var mark = s === 0 ? '⭕' : '❌';
      for(var j = 0; j < empty.length; j++){
        var copy = board.slice();
        copy[empty[j]] = mark;
        if(winner(copy) === mark) return empty[j];
      }
    }
    if(board[4] === '') return 4;
    return empty[Math.floor(Math.random() * empty.length)];
  }
  function playTtt(i){
    if(gameOver || board[i]) return;
    board[i] = '❌';
    var w = winner(board);
    if(w){ gameOver = true; drawTtt(w === 'draw' ? '🤝 Draw!' : '🎉 You Win!'); return; }
    board[botMove()] = '⭕';
    w = winner(board);
    if(w){ gameOver = true; drawTtt(w === 'draw' ? '🤝 Draw!' : '🤖 Computer Wins!'); return; }
    drawTtt('Your turn ❌');
  }
  function startTtt(){
    board = ['','','','','','','','',''];
    gameOver = false;
    drawTtt('Your turn ❌');
  }
  startTtt();

  // Snake
  var snakeBox = document.getElementById('gameSnake');
  snakeBox.innerHTML =
    '<h3 id="snakeScore">Score: 0</h3>' +
    '<canvas id="snakeCanvas" width="300" height="300"></canvas>' +
    '<div class="snakePad">' +
      '<span></span><button class="snakeKey" data-dir="up">⬆️</button><span></span>' +
      '<button class="snakeKey" data-dir="left">⬅️</button>' +
      '<button class="snakeKey" data-dir="down">⬇️</button>' +
      '<button class="snakeKey" data-dir="right">➡️</button>' +
    '</div>' +
    '<button class="gameBtn" id="snakeStart">▶️ Start</button>';
  var snake, food, dir, snakeTimer = null, score;
  function drawSnake(){
    var ctx = document.getElementById('snakeCanvas').getContext('2d');
    ctx.fillStyle = '#000'; ctx.fillRect(0,0,300,300);
    ctx.font = '18px serif';
    ctx.fillText('🍎', food.x * 20, food.y * 20 + 18);
    snake.forEach(function(p, i){
      ctx.fillStyle = i === 0 ? '#a78bfa' : '#7c3aed';
      ctx.fillRect(p.x * 20 + 1, p.y * 20 + 1, 18, 18);
    });
    document.getElementById('snakeScore').textContent = 'Score: ' + score;
  }
  function stepSnake(){
    var head = {x: snake[0].x + dir.x, y: snake[0].y + dir.y};
    if(head.x < 0 || head.y < 0 || head.x > 14 || head.y > 14 ||
       snake.some(function(p){ return p.x === head.x && p.y === head.y; })){
      stopSnake();
      document.getElementById('snakeScore').textContent = '💀 Game Over! Score: ' + score;
      return;
    }
    snake.unshift(head);
    if(head.x === food.x && head.y === food.y){
      score++;
      food = {x: Math.floor(Math.random()*15), y: Math.floor(Math.random()*15)};
    }else{
      snake.pop();
    }
    drawSnake();
  }
  function stopSnake(){
    if(snakeTimer){ clearInterval(snakeTimer); snakeTimer = null; }
  }
  document.getElementById('snakeStart').onclick = function(){
    snake = [{x:7,y:7},{x:6,y:7},{x:5,y:7}];
    food = {x:10,y:7};
    dir = {x:1,y:0};
    score = 0;
    stopSnake();
    drawSnake();
    snakeTimer = setInterval(stepSnake, 220);
  };
  snakeBox.querySelectorAll('.snakeKey').forEach(function(k){
    k.onclick = function(){
      var d = k.dataset.dir;
      if(d === 'up' && dir.y !== 1) dir = {x:0,y:-1};
      if(d === 'down' && dir.y !== -1) dir = {x:0,y:1};
      if(d === 'left' && dir.x !== 1) dir = {x:-1,y:0};
      if(d === 'right' && dir.x !== -1) dir = {x:1,y:0};
    };
  });
  snake = [{x:7,y:7}]; food = {x:10,y:7}; dir = {x:1,y:0}; score = 0;
  drawSnake();

  // Memory
  var memBox = document.getElementById('gameMem');
  var firstCard = null, lockMem = false, matched = 0;
  function startMem(){
    var icons = ['🍎','🍌','🍇','🍓','🐶','🐱','⚽','🚀'];
    var cards = icons.concat(icons).sort(function(){ return Math.random() - 0.5; });
    firstCard = null; lockMem = false; matched = 0;
    memBox.innerHTML = '<h3 id="memMsg">Find the pairs! 🧠</h3>';
    var grid = document.createElement('div');
    grid.id = 'memGrid';
    cards.forEach(function(icon){
      var c = document.createElement('button');
      c.className = 'memCard';
      c.textContent = '❓';
      c.dataset.icon = icon;
      c.onclick = function(){
        if(lockMem || c.dataset.open) return;
        c.textContent = icon;
        c.dataset.open = '1';
        if(!firstCard){ firstCard = c; return; }
        if(firstCard.dataset.icon === icon){
          matched++;
          firstCard = null;
          if(matched === 8) document.getElementById('memMsg').textContent = '🎉 You Win!';
        }else{
          lockMem = true;
          var a = firstCard;
          firstCard = null;
          setTimeout(function(){
            a.textContent = '❓'; delete a.dataset.open;
            c.textContent = '❓'; delete c.dataset.open;
            lockMem = false;
          }, 700);
        }
      };
      grid.appendChild(c);
    });
    memBox.appendChild(grid);
    var again = document.createElement('button');
    again.className = 'gameBtn';
    again.textContent = '🔄 Play Again';
    again.onclick = startMem;
    memBox.appendChild(again);
  }
  startMem();
})();