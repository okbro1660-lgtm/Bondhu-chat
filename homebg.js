(function(){
  var style = document.createElement('style');
  style.textContent =
    'body{background:linear-gradient(160deg,#f5f3ff,#fdf2f8,#eff6ff,#f0fdf4,#f5f3ff);background-size:300% 300%;animation:homeBgMove 14s ease infinite}' +
    '#homePage{background:transparent}' +
    '.userRow{background:rgba(255,255,255,.55);border-radius:18px;margin:4px 8px;padding-left:10px;padding-right:10px;backdrop-filter:blur(4px)}' +
    'body.dark{background:linear-gradient(160deg,#111827,#1e1b4b,#111827);background-size:300% 300%;animation:homeBgMove 14s ease infinite}' +
    'body.dark .userRow{background:rgba(255,255,255,.06)}' +
    '@keyframes homeBgMove{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}';
  document.head.appendChild(style);
})();