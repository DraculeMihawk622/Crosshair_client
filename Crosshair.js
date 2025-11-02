/* Crosshair Client with Autosave + FPS/Ping Panel */
(function(){
  // === UI PANEL ===
  var ui=document.createElement('div');
  ui.style="position:fixed;top:10px;left:10px;background:#111;color:#fff;padding:12px;border-radius:10px;z-index:999999;font-family:sans-serif;font-size:13px;box-shadow:0 0 12px #0f0;";
  ui.innerHTML='<div style="font-weight:bold;margin-bottom:8px;">🎯 Crosshair Client</div>'
  +'<label>Style:</label><br><select id="chStyle">'
  +'<option value="circleDot">Circle + Dot</option>'
  +'<option value="circlePlus">Circle + Plus</option>'
  +'<option value="crossX">Cross (X)</option>'
  +'<option value="dotOnly">Dot Only</option>'
  +'<option value="square">Square</option>'
  +'<option value="chevron">Chevron</option>'
  +'<option value="targetRing">Target Ring</option>'
  +'</select><br><br>'
  +'<label>Color:</label><br><input type="color" id="chColor"><br><br>'
  +'<label>Size:</label><br><input type="range" id="chSize" min="10" max="300"><br><br>'
  +'<label>Glow:</label><br><input type="range" id="chGlow" min="0" max="60"><br><br>'
  +'<button id="chToggle">Crosshair: ON</button>';
  document.body.appendChild(ui);

  var cross=document.createElement('div');
  document.body.appendChild(cross);

  var styleSel=document.getElementById('chStyle'),
      color=document.getElementById('chColor'),
      size=document.getElementById('chSize'),
      glow=document.getElementById('chGlow'),
      toggle=document.getElementById('chToggle');

  // === AUTOSAVE ===
  function save(){
    try{
      localStorage.setItem("chSettings",JSON.stringify({
        style:styleSel.value,
        color:color.value,
        size:size.value,
        glow:glow.value
      }));
    }catch(e){}
  }
  function load(){
    try{
      var d=localStorage.getItem("chSettings");
      if(d){
        var s=JSON.parse(d);
        if(s.style)styleSel.value=s.style;
        if(s.color)color.value=s.color;
        if(s.size)size.value=s.size;
        if(s.glow)glow.value=s.glow;
      }
    }catch(e){}
  }

  // === RENDER CROSSHAIR ===
  function render(){
    var style=styleSel.value,c=color.value,s=parseInt(size.value),g=parseInt(glow.value);
    cross.innerHTML="";
    cross.style="position:fixed;top:50%;left:50%;pointer-events:none;z-index:999998;width:"+s+"px;height:"+s+"px;margin-left:-"+(s/2)+"px;margin-top:-"+(s/2)+"px;";
    if(style==="circleDot"){cross.style.border="2px solid "+c;cross.style.borderRadius="50%";cross.style.boxShadow="0 0 "+g+"px "+c;var dot=document.createElement("div");dot.style="position:absolute;top:50%;left:50%;width:"+Math.max(8,s/10)+"px;height:"+Math.max(8,s/10)+"px;background:"+c+";border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 0 "+g+"px "+c;";cross.appendChild(dot);}
    else if(style==="circlePlus"){cross.style.border="2px solid "+c;cross.style.borderRadius="50%";cross.style.boxShadow="0 0 "+g+"px "+c;var h=document.createElement("div");h.style="position:absolute;top:50%;left:50%;width:"+(s/2)+"px;height:2px;background:"+c+";transform:translate(-50%,-50%);box-shadow:0 0 "+g+"px "+c;";var v=document.createElement("div");v.style="position:absolute;top:50%;left:50%;width:2px;height:"+(s/2)+"px;background:"+c+";transform:translate(-50%,-50%);box-shadow:0 0 "+g+"px "+c;";cross.appendChild(h);cross.appendChild(v);}
    else if(style==="crossX"){var l1=document.createElement("div"),l2=document.createElement("div");l1.style="position:absolute;top:50%;left:50%;width:"+s+"px;height:2px;background:"+c+";transform:translate(-50%,-50%) rotate(45deg);box-shadow:0 0 "+g+"px "+c;";l2.style="position:absolute;top:50%;left:50%;width:"+s+"px;height:2px;background:"+c+";transform:translate(-50%,-50%) rotate(-45deg);box-shadow:0 0 "+g+"px "+c;";cross.appendChild(l1);cross.appendChild(l2);}
    else if(style==="dotOnly"){var dot=document.createElement("div");dot.style="position:absolute;top:50%;left:50%;width:"+(s/8)+"px;height:"+(s/8)+"px;background:"+c+";border-radius:50%;box-shadow:0 0 "+g+"px "+c+";transform:translate(-50%,-50%);";cross.appendChild(dot);}
    else if(style==="square"){cross.style.border="2px solid "+c;cross.style.borderRadius="3px";cross.style.boxShadow="0 0 "+g+"px "+c;}
    else if(style==="chevron"){var ch=document.createElement("div");ch.style="position:absolute;top:50%;left:50%;width:0;height:0;border-left:"+(s/4)+"px solid transparent;border-right:"+(s/4)+"px solid transparent;border-top:"+(s/4)+"px solid "+c+";transform:translate(-50%,-20%) rotate(180deg);filter:drop-shadow(0 0 "+g+"px "+c+");";cross.appendChild(ch);}
    else if(style==="targetRing"){cross.style.border="2px solid "+c;cross.style.borderRadius="50%";cross.style.boxShadow="0 0 "+g+"px "+c;var inner=document.createElement("div");inner.style="position:absolute;top:50%;left:50%;width:"+(s/3)+"px;height:"+(s/3)+"px;border:2px solid "+c+";border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 0 "+(g/2)+"px "+c+";";var dot=document.createElement("div");dot.style="position:absolute;top:50%;left:50%;width:"+Math.max(8,s/12)+"px;height:"+Math.max(8,s/12)+"px;background:"+c+";border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 0 "+g+"px "+c+";";cross.appendChild(inner);cross.appendChild(dot);}}
  styleSel.oninput=color.oninput=size.oninput=glow.oninput=function(){render();save();};
  toggle.onclick=function(){var on=cross.style.display!=="none";cross.style.display=on?"none":"block";toggle.textContent="Crosshair: "+(on?"OFF":"ON");};
  load();render();

  // === FPS + PING PANEL ===
  var stats=document.createElement('div');
  stats.style="position:fixed;top:10px;right:10px;background:#111;color:#0f0;padding:8px 12px;border-radius:10px;z-index:999999;font-family:monospace;font-size:13px;box-shadow:0 0 12px #0f0;";
  stats.innerHTML="FPS: <span id='fpsVal'>0</span><br>Ping: <span id='pingVal'>--</span> ms";
  document.body.appendChild(stats);

  var fpsSpan=document.getElementById('fpsVal'),pingSpan=document.getElementById('pingVal');
  // FPS calculation
  var last=performance.now(),frames=0,fps=0;
  function fpsLoop(){
    frames++;
    var now=performance.now();
    if(now-last>=1000){fps=frames;frames=0;last=now;fpsSpan.textContent=fps;}
    requestAnimationFrame(fpsLoop);
  }
  fpsLoop();

  // Ping estimation (simple fetch HEAD request)
  function measurePing(){
    var start=Date.now();
    fetch(window.location.href,{method:'HEAD',cache:'no-store'}).then(()=>{pingSpan.textContent=(Date.now()-start);}).catch(()=>{pingSpan.textContent="--";});
  }
  setInterval(measurePing,3000);
})();
