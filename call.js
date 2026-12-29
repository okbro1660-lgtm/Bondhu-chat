(function(){
  var style = document.createElement('style');
  style.textContent =
    '#chatWith{flex:1;text-align:left;white-space:nowrap}' +
    '.bubble.mine .msgAvatar{float:right}' +
    '#callControls{display:flex;gap:10px;justify-content:center;margin-top:12px;flex-wrap:wrap}' +
    '.callCtrl{background:#fff;color:#7c3aed;border:0;border-radius:50%;width:56px;height:56px;font-size:24px;cursor:pointer}' +
    '.callCtrl.off{background:#e53935;color:#fff}';
  document.head.appendChild(style);

  function fixHeader(){
    var avatar = document.getElementById('chatAvatar');
    var chatWith = document.getElementById('chatWith');
    if(!avatar || !chatWith) return;
    var backBtn = null;
    document.querySelectorAll('button').forEach(function(b){
      if(b.textContent.trim() === '←' && b.offsetParent !== null) backBtn = b;
    });
    if(!backBtn) return;
    var header = backBtn.parentNode;
    if(avatar.parentNode !== header || chatWith.parentNode !== header){
      header.insertBefore(avatar, backBtn.nextSibling);
      header.insertBefore(chatWith, avatar.nextSibling);
    }
    header.style.display = 'flex';
    header.style.alignItems = 'center';
    header.style.gap = '10px';
    header.style.flexWrap = 'nowrap';
  }

  function getGlobal(name){
    try{ return eval(name); }catch(e){ return null; }
  }
  function localTracks(kind){
    var tracks = [];
    var ls = getGlobal('localStream');
    if(ls) tracks = tracks.concat(kind === 'audio' ? ls.getAudioTracks() : ls.getVideoTracks());
    document.querySelectorAll('video').forEach(function(v){
      if(v.srcObject && v.muted){
        tracks = tracks.concat(kind === 'audio' ? v.srcObject.getAudioTracks() : v.srcObject.getVideoTracks());
      }
    });
    return tracks;
  }
  function remoteMedia(){
    var list = [];
    document.querySelectorAll('video,audio').forEach(function(v){
      if(v.srcObject && !v.muted) list.push(v);
    });
    return list;
  }

  var muted = false, speaker = true, camOn = true, facing = 'user';

  function makeControls(bar){
    if(document.getElementById('callControls')) return;
    var row = document.createElement('div');
    row.id = 'callControls';

    var muteBtn = document.createElement('button');
    muteBtn.className = 'callCtrl';
    muteBtn.textContent = '🎤';
    muteBtn.onclick = function(){
      muted = !muted;
      localTracks('audio').forEach(function(t){ t.enabled = !muted; });
      muteBtn.textContent = muted ? '🔇' : '🎤';
      muteBtn.classList.toggle('off', muted);
    };

    var speakerBtn = document.createElement('button');
    speakerBtn.className = 'callCtrl';
    speakerBtn.textContent = '🔊';
    speakerBtn.onclick = function(){
      speaker = !speaker;
      speakerBtn.textContent = speaker ? '🔊' : '🔈';
      speakerBtn.classList.toggle('off', !speaker);
      remoteMedia().forEach(function(v){
        v.volume = speaker ? 1 : 0.25;
        if(v.setSinkId && navigator.mediaDevices && navigator.mediaDevices.enumerateDevices){
          navigator.mediaDevices.enumerateDevices().then(function(devices){
            var outs = devices.filter(function(d){ return d.kind === 'audiooutput'; });
            var target = speaker
              ? outs.find(function(d){ return /speaker/i.test(d.label); }) || outs[0]
              : outs.find(function(d){ return /earpiece|receiver/i.test(d.label); }) || outs[0];
            if(target) v.setSinkId(target.deviceId).catch(function(){});
          }).catch(function(){});
        }
      });
    };

    var videoBtn = document.createElement('button');
    videoBtn.className = 'callCtrl';
    videoBtn.textContent = '📹';
    videoBtn.onclick = function(){
      camOn = !camOn;
      localTracks('video').forEach(function(t){ t.enabled = camOn; });
      videoBtn.textContent = camOn ? '📹' : '🚫';
      videoBtn.classList.toggle('off', !camOn);
    };

    var flipBtn = document.createElement('button');
    flipBtn.className = 'callCtrl';
    flipBtn.textContent = '🔄';
    flipBtn.onclick = function(){
      facing = facing === 'user' ? 'environment' : 'user';
      navigator.mediaDevices.getUserMedia({video:{facingMode:{exact:facing}}})
      .catch(function(){
        return navigator.mediaDevices.getUserMedia({video:{facingMode:facing}});
      })
      .then(function(stream){
        var newTrack = stream.getVideoTracks()[0];
        var pc = getGlobal('pc') || getGlobal('peerConnection') || getGlobal('peer') || getGlobal('callPc');
        if(pc && pc.getSenders){
          pc.getSenders().forEach(function(s){
            if(s.track && s.track.kind === 'video') s.replaceTrack(newTrack);
          });
        }
        var ls = getGlobal('localStream');
        if(ls){
          ls.getVideoTracks().forEach(function(t){ ls.removeTrack(t); t.stop(); });
          ls.addTrack(newTrack);
        }
        document.querySelectorAll('video').forEach(function(v){
          if(v.srcObject && v.muted){
            v.srcObject.getVideoTracks().forEach(function(t){ v.srcObject.removeTrack(t); });
            v.srcObject.addTrack(newTrack);
          }
        });
      })
      .catch(function(){
        alert('📷 এই ফোনে ক্যামেরা ঘোরানো যাচ্ছে না');
      });
    };

    row.appendChild(muteBtn);
    row.appendChild(speakerBtn);
    row.appendChild(videoBtn);
    row.appendChild(flipBtn);
    bar.appendChild(row);
  }

  var ringing = false;
  setInterval(function(){
    fixHeader();
    document.querySelectorAll('button').forEach(function(b){
      if(b.textContent.indexOf('Hang Up') !== -1 && b.offsetParent !== null){
        makeControls(b.parentNode);
      }
    });
    var text = document.body.innerText || '';
    var incoming = /incoming|is calling|calling you/i.test(text);
    if(incoming && !ringing){
      ringing = true;
      if(window.showNotify) showNotify('📞 Incoming call...', null);
      if(navigator.vibrate) navigator.vibrate([400,200,400,200,400]);
    }
    if(!incoming) ringing = false;
  }, 800);
})();