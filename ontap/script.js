(function(){
  "use strict";

  /* ---------------- Data (trang 1 của đề) ---------------- */
  var MCQ = [
    { text:'Số cần điền vào chỗ chấm là: <span class="math">5 − .......... = 2</span>',
      opts:['7','2','3','4'], answer:2 },
    { text:'Cho dãy số <span class="math">1; 3; .......; 7; 9</span>. Số thích hợp điền vào chỗ chấm là:',
      opts:['4','5','6','8'], answer:1 },
    { text:'Dấu thích hợp vào chỗ chấm là: <span class="math">10 − 5 ........ 3 + 4</span>',
      opts:['&gt;','&lt;','=','+'], answer:1 },
    { text:'Các số <span class="math">4; 2; 7; 1; 9</span> được sắp xếp theo thứ tự tăng dần là:',
      opts:['1; 2; 4; 7; 9','9; 7; 4; 2; 1','1; 4; 2; 7; 9','1; 2; 7; 4; 9'], answer:0, wide:true },
    { text:'Phép tính phù hợp với hình bên là:', picture:'apples',
      opts:['2 + 4 = 6','4 + 2 = 6','6 − 2 = 4','4 − 2 = 2'], answer:2 },
    { text:'Các số lớn hơn 5 và bé hơn 9 là:',
      opts:['5; 6; 7; 8; 9','6; 7; 8','6; 7; 8; 9','5; 6; 7; 8'], answer:1, wide:true },
    { text:'Một đàn gà có 5 con gà con và 1 con gà mẹ. Hỏi đàn gà đó có tất cả bao nhiêu con?',
      picture:'chickens',
      opts:['4 con','5 con','6 con','7 con'], answer:2 },
    { text:'Số cần điền vào chỗ chấm là: <span class="math">3 + ....... &gt; 10 − 2</span>',
      opts:['6','5','4','3'], answer:0 }
  ];
  var BAI1 = [
    { expr:'3 + 2 + 4 =', answer:9 },
    { expr:'5 − 3 + 8 =', answer:10 },
    { expr:'3 + 6 − 5 =', answer:4 },
    { expr:'3 + 5 − 2 =', answer:6 },
    { expr:'6 − 6 + 5 =', answer:5 },
    { expr:'4 − 3 − 1 =', answer:0 }
  ];
  var BAI2 = [
    { left:'6 − 2', right:'7 − 5', answer:'>' },
    { left:'9 − 3', right:'4 + 2 − 1', answer:'>' },
    { left:'2 + 0', right:'8 − 2', answer:'<' },
    { left:'1 + 5', right:'8 − 1 − 1', answer:'=' },
    { left:'5', right:'10 − 3 + 1', answer:'<' },
    { left:'2 + 4', right:'3 + 3 + 0', answer:'=' }
  ];
  var LETTERS = ['A','B','C','D'];
  var TOTAL = 20;

  /* ---------------- State ---------------- */
  var mcqPick = MCQ.map(function(){ return null; });
  var bai1Pick = BAI1.map(function(){ return null; });
  var bai2Pick = BAI2.map(function(){ return null; });
  var graded = false;
  var activeBlank = null; /* {kind:'bai1'|'bai2', index, el} */

  /* ---------------- Audio: một trình phát chung, giọng cô giáo thu sẵn ---------------- */
  var player = new Audio();
  player.preload = 'auto';
  var playingBtn = null;
  var afterSound = null;

  function clearPlaying(){
    if (playingBtn) playingBtn.classList.remove('playing');
    playingBtn = null;
  }
  player.addEventListener('ended', function(){
    clearPlaying();
    if (afterSound){ var next = afterSound; afterSound = null; playSound(next, null); }
  });
  player.addEventListener('pause', function(){
    if (player.ended) return;
    /* pause do đổi file: nút cũ hết nhấp nháy */
    if (!player.src || player.currentTime === 0) clearPlaying();
  });

  function playSound(name, btn){
    afterSound = null;
    clearPlaying();
    player.pause();
    player.src = 'audio/' + name + '.mp3';
    player.currentTime = 0;
    if (btn){ playingBtn = btn; btn.classList.add('playing'); }
    var p = player.play();
    if (p && p.catch) p.catch(function(){ clearPlaying(); });
  }

  var SPEAKER = '<svg class="speaker" viewBox="0 0 24 24" fill="none" aria-hidden="true">'
    + '<path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/>'
    + '<path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
    + '</svg>';

  var greetBtn = document.getElementById('greetBtn');
  greetBtn.innerHTML = SPEAKER + '<span>Nghe cô giáo chào</span>';
  greetBtn.addEventListener('click', function(){ playSound('chao', greetBtn); });

  function wireListen(btn, sound){
    btn.innerHTML = SPEAKER + '<span class="listen-label">Nghe đề</span>';
    btn.setAttribute('aria-label', 'Nghe cô giáo đọc đề');
    btn.addEventListener('click', function(){ playSound(sound, btn); });
  }
  document.querySelectorAll('.listen[data-sound]').forEach(function(btn){
    wireListen(btn, btn.getAttribute('data-sound'));
  });

  /* ---------------- Helpers ---------------- */
  function el(tag, cls, html){
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function doneCount(){
    var c = 0;
    mcqPick.concat(bai1Pick, bai2Pick).forEach(function(v){ if (v !== null) c++; });
    return c;
  }
  function updateProgress(){
    var c = doneCount();
    document.getElementById('doneCount').textContent = c;
    document.getElementById('progressFill').style.width = (c / TOTAL * 100) + '%';
  }

  /* ---------------- Pictures ---------------- */
  var CORE_SVG = '<svg class="core" viewBox="0 0 44 52" role="img" aria-label="lõi táo đã ăn">'
    + '<path d="M22 8c1-4 4-6 8-6-1 4-4 6-8 6z" fill="#3da35d"/>'
    + '<path d="M22 10c0-3 1-5 3-7" stroke="#8a5a2b" stroke-width="3" fill="none" stroke-linecap="round"/>'
    + '<path d="M14 12c-3 6-3 10 0 14-3 4-3 8 0 14 2 3 5 4 8 2 3 2 6 1 8-2 3-6 3-10 0-14 3-4 3-8 0-14-2-3-5-4-8-2-3-2-6-1-8 2z" fill="#fdf3d8" stroke="#d9b36c" stroke-width="2.5"/>'
    + '<ellipse cx="22" cy="26" rx="2.4" ry="3.6" fill="#8a5a2b"/>'
    + '</svg>';

  function pictureHTML(kind){
    if (kind === 'apples'){
      return '<div class="apple-box" role="img" aria-label="Hộp có 4 quả táo nguyên và 2 lõi táo đã ăn">'
        + '<div class="apple-row"><span class="whole">🍎🍎🍎🍎</span>'
        + '<span class="sep">·</span>' + CORE_SVG + CORE_SVG
        + '</div></div>';
    }
    if (kind === 'chickens'){
      return '<div class="chickens" role="img" aria-label="5 con gà con và 1 con gà mẹ">🐣🐣🐣🐣🐣&nbsp;🐔</div>';
    }
    return '';
  }

  /* ---------------- Render trắc nghiệm ---------------- */
  var mcqList = document.getElementById('mcqList');
  var mcqCards = [];

  MCQ.forEach(function(q, qi){
    var card = el('section', 'q');
    var top = el('div', 'q-top');
    top.appendChild(el('div', 'q-num', String(qi + 1)));
    var body = el('div', 'q-text', 'Câu ' + (qi + 1) + ': ' + q.text);
    top.appendChild(body);
    var listen = el('button', 'listen');
    listen.type = 'button';
    wireListen(listen, 'cau' + (qi + 1));
    top.appendChild(listen);
    card.appendChild(top);

    if (q.picture) card.insertAdjacentHTML('beforeend', pictureHTML(q.picture));

    var opts = el('div', 'opts' + (q.wide ? ' wide' : ''));
    q.opts.forEach(function(text, oi){
      var b = el('button', 'opt');
      b.type = 'button';
      b.setAttribute('aria-pressed', 'false');
      b.innerHTML = '<span class="letter">' + LETTERS[oi] + '</span><span>' + text + '</span>';
      b.addEventListener('click', function(){
        if (graded) return;
        mcqPick[qi] = oi;
        opts.querySelectorAll('.opt').forEach(function(o, i){
          o.classList.toggle('selected', i === oi);
          o.setAttribute('aria-pressed', i === oi ? 'true' : 'false');
        });
        updateProgress();
      });
      opts.appendChild(b);
    });
    card.appendChild(opts);
    card.appendChild(el('div', 'verdict'));
    mcqList.appendChild(card);
    mcqCards.push(card);
  });

  /* ---------------- Render Bài 1 & Bài 2 ---------------- */
  function renderBlanks(gridId, items, kind, buildEq){
    var grid = document.getElementById(gridId);
    var itemEls = [];
    items.forEach(function(item, i){
      var box = el('div', 'item');
      var eq = el('div', 'eq');
      buildEq(eq, item, function(){
        var blank = el('button', 'blank', '?');
        blank.type = 'button';
        blank.setAttribute('aria-label', 'Ô trống, chạm để chọn đáp án');
        blank.addEventListener('click', function(){
          if (graded) return;
          openPad(kind, i, blank);
        });
        return blank;
      });
      box.appendChild(eq);
      box.appendChild(el('div', 'tick', '✅ Đúng rồi!'));
      box.appendChild(el('div', 'fix'));
      grid.appendChild(box);
      itemEls.push(box);
    });
    return itemEls;
  }

  var bai1Items = renderBlanks('bai1Grid', BAI1, 'bai1', function(eq, item, makeBlank){
    eq.appendChild(el('span', null, item.expr.replace(/ /g, '&nbsp;')));
    eq.appendChild(makeBlank());
  });
  var bai2Items = renderBlanks('bai2Grid', BAI2, 'bai2', function(eq, item, makeBlank){
    eq.appendChild(el('span', null, item.left.replace(/ /g, '&nbsp;')));
    eq.appendChild(makeBlank());
    eq.appendChild(el('span', null, item.right.replace(/ /g, '&nbsp;')));
  });

  function blankEl(kind, i){
    var items = kind === 'bai1' ? bai1Items : bai2Items;
    return items[i].querySelector('.blank');
  }
  function setBlank(kind, i, value){
    var picks = kind === 'bai1' ? bai1Pick : bai2Pick;
    picks[i] = value;
    var b = blankEl(kind, i);
    b.textContent = value === null ? '?' : String(value);
    b.classList.toggle('filled', value !== null);
    updateProgress();
  }

  /* ---------------- Keypad ---------------- */
  var pad = document.getElementById('pad');
  var padBackdrop = document.getElementById('padBackdrop');
  var padKeys = document.getElementById('padKeys');
  var padTitle = document.getElementById('padTitle');

  function openPad(kind, i, blank){
    document.querySelectorAll('.blank.active').forEach(function(b){ b.classList.remove('active'); });
    activeBlank = { kind: kind, index: i, el: blank };
    blank.classList.add('active');
    padKeys.innerHTML = '';
    if (kind === 'bai1'){
      padTitle.textContent = 'Bé chọn số đúng nhé! 🔢';
      padKeys.className = 'pad-keys nums';
      for (var n = 0; n <= 10; n++){
        (function(num){
          var k = el('button', 'key', String(num));
          k.type = 'button';
          k.addEventListener('click', function(){
            setBlank('bai1', i, num);
            closePad();
          });
          padKeys.appendChild(k);
        })(n);
      }
    } else {
      padTitle.textContent = 'Bé chọn dấu đúng nhé! ⚖️';
      padKeys.className = 'pad-keys signs';
      ['>', '<', '='].forEach(function(sign){
        var k = el('button', 'key', sign === '>' ? '&gt;' : sign === '<' ? '&lt;' : '=');
        k.type = 'button';
        k.setAttribute('aria-label', sign === '>' ? 'dấu lớn hơn' : sign === '<' ? 'dấu bé hơn' : 'dấu bằng');
        k.addEventListener('click', function(){
          setBlank('bai2', i, sign);
          closePad();
        });
        padKeys.appendChild(k);
      });
    }
    pad.classList.add('open');
    padBackdrop.classList.add('open');
    /* Đưa ô đang điền lên trên bàn phím */
    setTimeout(function(){
      blank.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }, 60);
  }
  function closePad(){
    pad.classList.remove('open');
    padBackdrop.classList.remove('open');
    document.querySelectorAll('.blank.active').forEach(function(b){ b.classList.remove('active'); });
    activeBlank = null;
  }
  document.getElementById('padClose').addEventListener('click', closePad);
  padBackdrop.addEventListener('click', closePad);
  document.getElementById('padClear').addEventListener('click', function(){
    if (activeBlank) setBlank(activeBlank.kind, activeBlank.index, null);
    closePad();
  });
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape'){ closePad(); closeDialog(); }
  });

  /* ---------------- Chấm điểm ---------------- */
  var dialogBackdrop = document.getElementById('dialogBackdrop');
  var dialogText = document.getElementById('dialogText');

  function closeDialog(){ dialogBackdrop.classList.remove('open'); }
  document.getElementById('dialogBack').addEventListener('click', closeDialog);
  document.getElementById('dialogSubmit').addEventListener('click', function(){
    closeDialog();
    grade();
  });
  dialogBackdrop.addEventListener('click', function(e){
    if (e.target === dialogBackdrop) closeDialog();
  });

  document.getElementById('submitBtn').addEventListener('click', function(){
    if (graded){
      document.getElementById('resultBox').scrollIntoView({ behavior:'smooth', block:'center' });
      return;
    }
    closePad();
    var left = TOTAL - doneCount();
    if (left > 0){
      dialogText.textContent = 'Bé còn ' + left + ' ý chưa làm đó. Bé làm tiếp cho xong, hay nộp bài luôn?';
      dialogBackdrop.classList.add('open');
      document.getElementById('dialogBack').focus();
      return;
    }
    grade();
  });

  function grade(){
    graded = true;
    var score = 0;

    MCQ.forEach(function(q, qi){
      var card = mcqCards[qi];
      var pick = mcqPick[qi];
      var ok = pick === q.answer;
      if (ok) score++;
      card.classList.add(ok ? 'correct' : 'wrong');
      card.querySelectorAll('.opt').forEach(function(o, oi){
        o.disabled = true;
        o.classList.remove('selected');
        if (oi === q.answer) o.classList.add('is-answer');
        else if (oi === pick) o.classList.add('is-wrong-pick');
      });
      var verdict = card.querySelector('.verdict');
      if (ok){
        verdict.textContent = '✅ Đúng rồi, giỏi lắm!';
      } else if (pick === null){
        verdict.textContent = '❌ Bé chưa làm câu này. Đáp án đúng là ' + LETTERS[q.answer] + '. ' + stripTags(q.opts[q.answer]);
      } else {
        verdict.textContent = '❌ Chưa đúng rồi. Đáp án đúng là ' + LETTERS[q.answer] + '. ' + stripTags(q.opts[q.answer]);
      }
    });

    score += gradeBlanks(BAI1, bai1Pick, bai1Items, 'bai1');
    score += gradeBlanks(BAI2, bai2Pick, bai2Items, 'bai2');

    var resultBox = document.getElementById('resultBox');
    document.getElementById('scoreText').textContent = '⭐ ' + score + '/' + TOTAL;
    var stars = '';
    for (var s = 0; s < TOTAL; s++) stars += s < score ? '⭐' : '☆';
    document.getElementById('starRow').textContent = stars;

    var msg, sound;
    if (score === TOTAL){
      msg = '🎉 Tuyệt vời! Bé làm đúng hết cả 20 ý!';
      sound = 'hoan-thanh';
    } else if (score >= 15){
      msg = '🌟 Bé làm rất tốt! Xem lại mấy ý màu đỏ nhé.';
      sound = 'dung-roi';
    } else if (score >= 10){
      msg = '💪 Bé làm được hơn nửa rồi! Xem đáp án đúng ở ý màu đỏ nhé.';
      sound = 'thu-lai';
    } else {
      msg = '🌈 Không sao đâu, bé xem lại đáp án đúng rồi làm lại nhé!';
      sound = 'thu-lai';
    }
    document.getElementById('resultMsg').textContent = msg;
    resultBox.classList.add('show');
    updateProgress();

    /* Cô nói "để cô chấm" trước, xong mới khen/động viên */
    playSound('cham-diem', null);
    afterSound = sound;

    setTimeout(function(){
      resultBox.scrollIntoView({ behavior:'smooth', block:'center' });
    }, 80);
  }

  function gradeBlanks(items, picks, itemEls, kind){
    var score = 0;
    items.forEach(function(item, i){
      var pick = picks[i];
      var ok = pick === item.answer;
      if (ok) score++;
      var box = itemEls[i];
      box.classList.add(ok ? 'correct' : 'wrong');
      var b = blankEl(kind, i);
      b.disabled = true;
      b.classList.remove('filled', 'active');
      b.classList.add(ok ? 'good' : 'bad');
      if (pick === null) b.textContent = '?';
      if (!ok){
        box.querySelector('.fix').textContent =
          (pick === null ? '❌ Bé chưa điền. ' : '❌ Chưa đúng. ')
          + 'Đáp án đúng: ' + item.answer;
      }
    });
    return score;
  }

  function stripTags(html){
    var d = document.createElement('div');
    d.innerHTML = html;
    return d.textContent;
  }

  /* ---------------- Làm lại ---------------- */
  document.getElementById('againBtn').addEventListener('click', function(){
    graded = false;
    mcqPick = MCQ.map(function(){ return null; });
    bai1Pick = BAI1.map(function(){ return null; });
    bai2Pick = BAI2.map(function(){ return null; });

    mcqCards.forEach(function(card){
      card.classList.remove('correct', 'wrong');
      card.querySelectorAll('.opt').forEach(function(o){
        o.disabled = false;
        o.classList.remove('selected', 'is-answer', 'is-wrong-pick');
        o.setAttribute('aria-pressed', 'false');
      });
    });
    [bai1Items, bai2Items].forEach(function(items){
      items.forEach(function(box){
        box.classList.remove('correct', 'wrong');
        var b = box.querySelector('.blank');
        b.disabled = false;
        b.classList.remove('filled', 'good', 'bad', 'active');
        b.textContent = '?';
      });
    });
    document.getElementById('resultBox').classList.remove('show');
    updateProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  updateProgress();
})();
