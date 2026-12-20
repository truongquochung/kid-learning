(function(){
  "use strict";

  /* ================================================================
     DỮ LIỆU 5 ĐỀ — mỗi đề làm trang đầu (8 trắc nghiệm + Bài 1 + Bài 2)
     Thêm đề/trang mới: thêm một mục vào EXAMS theo cùng khuôn.
     bai1/bai2 type: 'fill' (điền số/dấu) | 'chain' (chuỗi số)
                     | 'match' (nối ô tô–cây xăng) | 'color' (tô màu)
     ================================================================ */
  var EXAMS = {
    1: {
      audio: 'audio/',
      mcq: [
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
      ],
      bai1: { title:'Bài 1: Số?', hint:'Chạm vào ô trống rồi chọn số đúng.', type:'fill', items:[
        { before:'3 + 2 + 4 =', after:'', answers:[9] },
        { before:'5 − 3 + 8 =', after:'', answers:[10] },
        { before:'3 + 6 − 5 =', after:'', answers:[4] },
        { before:'3 + 5 − 2 =', after:'', answers:[6] },
        { before:'6 − 6 + 5 =', after:'', answers:[5] },
        { before:'4 − 3 − 1 =', after:'', answers:[0] }
      ]},
      bai2: { title:'Bài 2: Điền dấu &gt; ; &lt; ; = thích hợp vào ô trống.',
        hint:'Chạm vào ô trống rồi chọn dấu đúng.', type:'fill', kind:'sign', items:[
        { before:'6 − 2', after:'7 − 5', answers:['>'] },
        { before:'9 − 3', after:'4 + 2 − 1', answers:['>'] },
        { before:'2 + 0', after:'8 − 2', answers:['<'] },
        { before:'1 + 5', after:'8 − 1 − 1', answers:['='] },
        { before:'5', after:'10 − 3 + 1', answers:['<'] },
        { before:'2 + 4', after:'3 + 3 + 0', answers:['='] }
      ]}
    },

    2: {
      audio: 'audio/de2/',
      mcq: [
        { text:'Số nhỏ nhất có một chữ số là:',
          opts:['9','8','1','0'], answer:3 },
        { text:'Số cần điền vào chỗ chấm là: <span class="math">6 − ..... &gt; 5</span>',
          opts:['0','1','2','3'], answer:0 },
        { text:'Các số có thể điền vào chỗ chấm là: <span class="math">7 &gt; ...... &gt; 3</span>',
          opts:['8; 9','6; 5; 4','1; 2','0; 1; 2'], answer:1, wide:true },
        { text:'Số cần điền vào chỗ chấm là: <span class="math">7 − ....... = 2 + 1</span>',
          opts:['3','4','5','6'], answer:1 },
        { text:'Phép tính đúng là:',
          opts:['5 + 2 = 9','10 − 4 = 5','8 + 1 = 9','7 − 2 = 6'], answer:2 },
        { text:'Các số bé hơn 3 là:',
          opts:['1; 2','0; 1; 2','1; 2; 3','0; 1; 2; 3'], answer:1, wide:true },
        { text:'Lan có 8 cái kẹo, Lan cho Hà 2 cái kẹo, cho My 1 cái kẹo. Hỏi Lan còn lại mấy cái kẹo?',
          opts:['5 cái','6 cái','7 cái','8 cái'], answer:0 },
        { text:'Dấu thích hợp điền vào ô trống để được phép tính đúng là: <span class="math">8 □ 2 = 6</span>',
          opts:['−','+','&gt;','&lt;'], answer:0 }
      ],
      bai1: { title:'Bài 1: Số?', hint:'Chạm vào ô trống rồi chọn số đúng. 🐸', type:'fill', items:[
        { before:'3 =', after:'− 4', answers:[7] },
        { before:'', after:'− 5 = 2 + 1', answers:[8] },
        { before:'4 −', after:'&gt; 10 − 8', answers:[0,1] },
        { before:'2 + 4 +', after:'= 10', answers:[4] },
        { before:'9 − 3 = 2 +', after:'', answers:[4] },
        { before:'9 −', after:'&lt; 1', answers:[9,10] }
      ]},
      bai2: { title:'Bài 2: Số?',
        hint:'Giúp bạn ếch nhảy qua lá sen: chạm ô tròn rồi chọn số còn thiếu. 🐸',
        type:'chain', icon:'🐸', start:null, ops:[-1,5,-2,3,2], end:10,
        answers:[3,2,7,5,8] }
    },

    3: {
      audio: 'audio/de3/',
      mcq: [
        { text:'Kết quả của phép tính <span class="math">6 − 2 + 1</span> là:',
          opts:['4','5','6','7'], answer:1 },
        { text:'Số còn thiếu trong dãy số <span class="math">9; 7; 5; ..........; 1</span> là:',
          opts:['5','4','3','2'], answer:2 },
        { text:'Số thích hợp điền vào chỗ chấm là: <span class="math">4 + .......... = 7 + 1</span>',
          opts:['4','3','5','2'], answer:0 },
        { text:'Dãy số được sắp xếp theo thứ tự tăng dần là:',
          opts:['1; 3; 4; 7','3; 4; 2; 6','7; 4; 3; 0','8; 6; 4; 7'], answer:0, wide:true },
        { text:'Các số lớn hơn 5 và nhỏ hơn 8 là:',
          opts:['5; 6; 7; 8','6; 7; 8','6; 7','5; 6; 7'], answer:2, wide:true },
        { text:'Dấu thích hợp điền vào chỗ chấm là: <span class="math">6 − 3 .......... 8 − 2</span>',
          opts:['&gt;','&lt;','=','+'], answer:1 },
        { text:'Trong vườn nhà bà có 4 cây cam và 5 cây bưởi. Vậy trong vườn có tất cả số cây là:',
          opts:['1 cây','8 cây','9 cây','7 cây'], answer:2 },
        { text:'Hình bên có bao nhiêu khối lập phương?', picture:'cubes',
          opts:['3 khối','4 khối','5 khối','6 khối'], answer:3 }
      ],
      bai1: { title:'Bài 1: Số?', hint:'Chạm vào ô trống rồi chọn số đúng.', type:'fill', items:[
        { before:'10 − 8 =', after:'', answers:[2] },
        { before:'6 − 4 + 7 =', after:'', answers:[9] },
        { before:'10 − 6 − 2 =', after:'', answers:[2] },
        { before:'8 − 5 + 6 =', after:'', answers:[9] },
        { before:'7 − 3 =', after:'', answers:[4] },
        { before:'3 + 2 + 1 =', after:'', answers:[6] },
        { before:'9 − 3 + 1 =', after:'', answers:[7] },
        { before:'10 − 5 + 3 =', after:'', answers:[8] }
      ]},
      bai2: { title:'Bài 2: Nối ô tô với cây xăng tương ứng.',
        hint:'Chạm vào ô tô trước, rồi chạm vào cây xăng có số đúng. 🚗⛽',
        type:'match', stations:[7,5,8,9], cars:[
        { text:'5 + 1 &gt; ......', answer:5 },
        { text:'6 &lt; ...... &lt; 8', answer:7 },
        { text:'6 + 2 &lt; ......', answer:9 },
        { text:'...... = 4 + 1 + 3', answer:8 }
      ]}
    },

    4: {
      audio: 'audio/de4/',
      mcq: [
        { text:'Có bao nhiêu số có một chữ số?',
          opts:['1','8','9','10'], answer:3 },
        { text:'Số thích hợp điền vào ô trống là: <span class="math">7 − 2 − □ = 3</span>',
          opts:['1','2','3','4'], answer:1 },
        { text:'Phép tính sai là:',
          opts:['4 + 2 = 5','7 − 6 = 1','3 + 6 = 9','10 − 4 = 6'], answer:0 },
        { text:'Các số bé hơn 5 là:',
          opts:['1; 2; 3; 4','2; 3; 4','0; 1; 2; 3; 4; 5','0; 1; 2; 3; 4'], answer:3, wide:true },
        { text:'Có bao nhiêu số lớn hơn 6 và nhỏ hơn 9?',
          opts:['2 số','3 số','4 số','5 số'], answer:0 },
        { text:'Dấu thích hợp điền vào ô trống là: <span class="math">5 − 3 □ 2 + 1 + 3</span>',
          opts:['&gt;','&lt;','=','+'], answer:1 },
        { text:'Dấu thích hợp điền vào ô trống lần lượt là: <span class="math">9 □ 2 □ 1 = 8</span>',
          opts:['+ ; +','− ; −','+ ; −','− ; +'], answer:3 },
        { text:'Lấy số nhỏ nhất có một chữ số cộng số lớn nhất có một chữ số được kết quả là:',
          opts:['10','9','8','0'], answer:1 }
      ],
      bai1: { title:'Bài 1: Số?',
        hint:'Tính kết quả mỗi đám mây bỏng ngô rồi tô màu: chọn màu trước, chạm đám mây sau. 🍿',
        type:'color',
        colors:[
          { id:'xanh', label:'xanh – 6', value:6, bg:'#b7e4a8', dot:'#58b368' },
          { id:'hong', label:'hồng – 5', value:5, bg:'#ffd3dd', dot:'#ff8fab' },
          { id:'vang', label:'vàng – 4', value:4, bg:'#ffe98a', dot:'#ffd93d' }
        ],
        items:[
          { expr:'4 + 2', answer:'xanh' }, { expr:'8 − 3', answer:'hong' },
          { expr:'8 − 4', answer:'vang' }, { expr:'1 + 5', answer:'xanh' },
          { expr:'6 − 1', answer:'hong' }, { expr:'5 + 0', answer:'hong' },
          { expr:'7 − 1', answer:'xanh' }, { expr:'1 + 3', answer:'vang' },
          { expr:'10 − 6', answer:'vang' }, { expr:'7 − 3', answer:'vang' },
          { expr:'10 − 4', answer:'xanh' }, { expr:'9 − 4', answer:'hong' }
        ]},
      bai2: { title:'Bài 2: Điền dấu &gt; ; &lt; ; = thích hợp vào chỗ chấm.',
        hint:'Chạm vào ô trống rồi chọn dấu đúng.', type:'fill', kind:'sign', items:[
        { before:'3 − 2', after:'0 + 3', answers:['<'] },
        { before:'5 + 1 + 2', after:'7', answers:['>'] },
        { before:'3 + 6', after:'6 + 3', answers:['='] },
        { before:'10 − 2', after:'5 + 2', answers:['>'] }
      ]}
    },

    5: {
      audio: 'audio/de5/',
      mcq: [
        { text:'Số thích hợp điền vào chỗ chấm là: <span class="math">7 − .......... = 1</span>',
          opts:['7','6','5','4'], answer:1 },
        { text:'Phép tính <span class="math">3 + 5</span> có kết quả nhỏ hơn số nào sau đây?',
          opts:['9','8','7','6'], answer:0 },
        { text:'Lấy số lớn nhất có một chữ số trừ đi 2 thì được kết quả là:',
          opts:['5','6','7','8'], answer:2 },
        { text:'Số thích hợp điền vào chỗ chấm là: <span class="math">8 − .......... &gt; 3</span>',
          opts:['7','6','5','4'], answer:3 },
        { text:'Số nào cộng với chính nó thì được kết quả là 4?',
          opts:['0','1','2','3'], answer:2 },
        { text:'Phép tính phù hợp với hình bên là:', picture:'pigs',
          opts:['5 + 2 = 7','3 + 2 = 5','5 − 2 = 3','7 − 2 = 5'], answer:0 },
        { text:'Phép tính có kết quả bằng 10 là:',
          opts:['2 + 6','9 + 0','3 + 7','5 + 4'], answer:2 },
        { text:'Hình bên có bao nhiêu hình tam giác?', picture:'triangle',
          opts:['5','6','7','8'], answer:1 }
      ],
      bai1: { title:'Bài 1: Số?', hint:'Chạm vào ô trống rồi chọn số đúng. 🌱', type:'fill', items:[
        { before:'3 +', after:'= 6', answers:[3] },
        { before:'5 +', after:'= 8', answers:[3] },
        { before:'', after:'+ 1 = 7', answers:[6] },
        { before:'', after:'+ 3 = 9', answers:[6] },
        { before:'8 −', after:'= 2', answers:[6] },
        { before:'7 −', after:'= 0', answers:[7] },
        { before:'', after:'− 1 = 5', answers:[6] },
        { before:'', after:'− 3 = 0', answers:[3] }
      ]},
      bai2: { title:'Bài 2: Số?',
        hint:'Đi theo các ngôi sao: chạm ngôi sao trống rồi chọn số còn thiếu. ⭐',
        type:'chain', icon:'⭐', start:2, ops:[2,3,-2,4,-1,-2,-5], end:null,
        answers:[4,7,5,9,8,6,1] }
    }
  };

  function examTotal(ex){
    function count(sec){
      if (sec.type === 'chain') return sec.answers.length;
      if (sec.type === 'match') return sec.cars.length;
      return sec.items.length;
    }
    return ex.mcq.length + count(ex.bai1) + count(ex.bai2);
  }

  /* Cho script kiểm chứng chạy bằng Node (không ảnh hưởng trình duyệt) */
  if (typeof module !== 'undefined' && module.exports){
    module.exports = { EXAMS: EXAMS, examTotal: examTotal };
    return;
  }

  var LETTERS = ['A','B','C','D'];
  var EXAM_ICONS = { 1:'🍎', 2:'🐸', 3:'🚗', 4:'🍿', 5:'⭐' };

  /* ---------------- Audio: giọng cô giáo thu sẵn ---------------- */
  var player = new Audio();
  player.preload = 'auto';
  var playingBtn = null;
  var afterSound = null;
  var currentAudio = 'audio/';

  function clearPlaying(){
    if (playingBtn) playingBtn.classList.remove('playing');
    playingBtn = null;
  }
  player.addEventListener('ended', function(){
    clearPlaying();
    if (afterSound){ var next = afterSound; afterSound = null; playShared(next); }
  });
  player.addEventListener('pause', function(){
    if (player.ended) return;
    if (!player.src || player.currentTime === 0) clearPlaying();
  });
  function playFile(path, btn){
    afterSound = null;
    clearPlaying();
    player.pause();
    player.src = path;
    player.currentTime = 0;
    if (btn){ playingBtn = btn; btn.classList.add('playing'); }
    var p = player.play();
    if (p && p.catch) p.catch(function(){ clearPlaying(); });
  }
  function playExam(name, btn){ playFile(currentAudio + name + '.mp3', btn); }
  function playShared(name){ playFile('audio/' + name + '.mp3', null); }

  var SPEAKER = '<svg class="speaker" viewBox="0 0 24 24" fill="none" aria-hidden="true">'
    + '<path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/>'
    + '<path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
    + '</svg>';

  function wireListen(btn, sound){
    btn.innerHTML = SPEAKER + '<span class="listen-label">Nghe đề</span>';
    btn.setAttribute('aria-label', 'Nghe cô giáo đọc đề');
    btn.addEventListener('click', function(){ playExam(sound, btn); });
  }

  /* ---------------- Helpers ---------------- */
  function el(tag, cls, html){
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function stripTags(html){
    var d = document.createElement('div');
    d.innerHTML = html;
    return d.textContent;
  }

  /* ---------------- Pictures ---------------- */
  var CORE_SVG = '<svg class="core" viewBox="0 0 44 52" role="img" aria-label="lõi táo đã ăn">'
    + '<path d="M22 8c1-4 4-6 8-6-1 4-4 6-8 6z" fill="#3da35d"/>'
    + '<path d="M22 10c0-3 1-5 3-7" stroke="#8a5a2b" stroke-width="3" fill="none" stroke-linecap="round"/>'
    + '<path d="M14 12c-3 6-3 10 0 14-3 4-3 8 0 14 2 3 5 4 8 2 3 2 6 1 8-2 3-6 3-10 0-14 3-4 3-8 0-14-2-3-5-4-8-2-3-2-6-1-8 2z" fill="#fdf3d8" stroke="#d9b36c" stroke-width="2.5"/>'
    + '<ellipse cx="22" cy="26" rx="2.4" ry="3.6" fill="#8a5a2b"/>'
    + '</svg>';

  function cube(x, y, s, front, top, side){
    var dx = s * 0.42, dy = -s * 0.42;
    return '<g stroke="rgba(0,0,0,.25)" stroke-width="2" stroke-linejoin="round">'
      + '<polygon points="' + x + ',' + y + ' ' + (x+dx) + ',' + (y+dy) + ' '
      + (x+s+dx) + ',' + (y+dy) + ' ' + (x+s) + ',' + y + '" fill="' + top + '"/>'
      + '<polygon points="' + (x+s) + ',' + y + ' ' + (x+s+dx) + ',' + (y+dy) + ' '
      + (x+s+dx) + ',' + (y+s+dy) + ' ' + (x+s) + ',' + (y+s) + '" fill="' + side + '"/>'
      + '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" fill="' + front + '"/>'
      + '</g>';
  }
  function cubesSVG(){
    /* 6 khối: đỏ trái, cột xanh lá+xanh dương ở giữa, vàng + xanh dương nhỏ bên phải */
    return '<svg class="cubes-svg" viewBox="0 0 300 240" role="img" aria-label="Hình xếp 6 khối lập phương">'
      + cube(196, 128, 56, '#ffd93d', '#ffe98a', '#e6b800')
      + cube(232, 92, 56, '#2b8fd9', '#5db3ec', '#1c6fae')
      + cube(112, 140, 64, '#35c26e', '#6fdc97', '#1f9d55')
      + cube(112, 76, 64, '#35c26e', '#6fdc97', '#1f9d55')
      + cube(112, 12, 64, '#2b8fd9', '#5db3ec', '#1c6fae')
      + cube(28, 140, 64, '#e5484d', '#ff8a8e', '#c22f34')
      + '</svg>';
  }
  function triangleSVG(){
    /* Tam giác lớn, đoạn ngang ở giữa, từ đầu phải đoạn ngang kẻ xuống 2 điểm trên đáy */
    return '<svg class="triangle-svg" viewBox="0 0 260 220" role="img" aria-label="Hình tam giác lớn có các đoạn thẳng bên trong">'
      + '<g fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round">'
      + '<polygon points="130,14 24,202 236,202"/>'
      + '<line x1="77" y1="108" x2="183" y2="108"/>'
      + '<line x1="183" y1="108" x2="24" y2="202"/>'
      + '<line x1="183" y1="108" x2="130" y2="202"/>'
      + '</g></svg>';
  }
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
    if (kind === 'cubes'){
      return '<div class="picture-box">' + cubesSVG() + '</div>';
    }
    if (kind === 'pigs'){
      return '<div class="picture-box pigs" role="img" aria-label="5 con lợn nhỏ và 2 con lợn lớn">'
        + '<div class="small">🐷🐷🐷🐷🐷</div>'
        + '<div class="big">🐷🐷</div>'
        + '<div class="pig-label">5 con lợn nhỏ và 2 con lợn lớn</div></div>';
    }
    if (kind === 'triangle'){
      return '<div class="picture-box">' + triangleSVG() + '</div>';
    }
    return '';
  }

  /* ---------------- Trạng thái bài làm ---------------- */
  var currentExam = null;
  var controllers = [];   /* mỗi ý một controller: {done(), correct(), show(), reset(), get(), set()} */
  var mcqControllers = [];
  var graded = false;
  var activePad = null;   /* {set(value), el} */

  /* ---------------- Lưu tiến trình trên máy (localStorage) ----------------
     Bài làm tự lưu trên chính trình duyệt/máy của bé, không gửi lên server.
     Key có version để sau này thêm trang 2 đổi cấu trúc không vỡ bài cũ. */
  var STORAGE_KEY = 'ontap-progress-v1';
  var restoring = false;

  function loadStore(){
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return { lastExam: null, exams: {} };
      var data = JSON.parse(raw);
      if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('bad');
      if (!data.exams || typeof data.exams !== 'object' || Array.isArray(data.exams)) data.exams = {};
      if (!EXAMS[data.lastExam]) data.lastExam = null;
      return data;
    } catch (e) {
      return { lastExam: null, exams: {} };
    }
  }
  function saveStore(store){
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); }
    catch (e) { /* trình duyệt chặn lưu: trang vẫn chạy, chỉ không nhớ bài */ }
  }
  function savedExam(n){
    var rec = loadStore().exams[String(n)];
    if (!rec || typeof rec !== 'object' || !Array.isArray(rec.picks)) return null;
    if (rec.picks.length !== examTotal(EXAMS[n])) return null;
    return rec;
  }
  function examStatus(n){
    var rec = savedExam(n);
    var t = examTotal(EXAMS[n]);
    if (!rec) return { done: 0, total: t, graded: false, score: null };
    var done = rec.picks.filter(function(v){ return v !== null && v !== undefined; }).length;
    return { done: done, total: t, graded: !!rec.graded,
             score: typeof rec.score === 'number' ? rec.score : null };
  }
  function saveProgress(){
    if (restoring || !currentExam) return;
    var store = loadStore();
    store.lastExam = currentExam;
    store.exams[String(currentExam)] = {
      picks: controllers.map(function(c){ return c.get(); }),
      graded: graded,
      score: graded ? controllers.filter(function(c){ return c.correct(); }).length : null,
      updatedAt: Date.now()
    };
    saveStore(store);
    refreshMenuProgress();
  }
  function clearProgress(n){
    var store = loadStore();
    delete store.exams[String(n)];
    saveStore(store);
    refreshMenuProgress();
  }
  function touchLastExam(n){
    var store = loadStore();
    store.lastExam = n;
    saveStore(store);
  }

  function total(){ return examTotal(EXAMS[currentExam]); }
  function doneCount(){
    return controllers.filter(function(c){ return c.done(); }).length;
  }
  function updateProgress(){
    var c = doneCount();
    document.getElementById('doneCount').textContent = c;
    document.getElementById('totalCount').textContent = total();
    document.getElementById('progressFill').style.width = (c / total() * 100) + '%';
  }

  /* ---------------- Bàn phím số / dấu ---------------- */
  var pad = document.getElementById('pad');
  var padBackdrop = document.getElementById('padBackdrop');
  var padKeys = document.getElementById('padKeys');
  var padTitle = document.getElementById('padTitle');

  function openPad(kind, setValue, anchorEl){
    document.querySelectorAll('.blank.active,.node.active').forEach(function(b){
      b.classList.remove('active');
    });
    activePad = { set: setValue, el: anchorEl };
    anchorEl.classList.add('active');
    padKeys.innerHTML = '';
    if (kind === 'sign'){
      padTitle.textContent = 'Bé chọn dấu đúng nhé! ⚖️';
      padKeys.className = 'pad-keys signs';
      ['>', '<', '='].forEach(function(sign){
        var k = el('button', 'key', sign === '>' ? '&gt;' : sign === '<' ? '&lt;' : '=');
        k.type = 'button';
        k.setAttribute('aria-label', sign === '>' ? 'dấu lớn hơn' : sign === '<' ? 'dấu bé hơn' : 'dấu bằng');
        k.addEventListener('click', function(){ setValue(sign); closePad(); });
        padKeys.appendChild(k);
      });
    } else {
      padTitle.textContent = 'Bé chọn số đúng nhé! 🔢';
      padKeys.className = 'pad-keys nums';
      for (var n = 0; n <= 10; n++){
        (function(num){
          var k = el('button', 'key', String(num));
          k.type = 'button';
          k.addEventListener('click', function(){ setValue(num); closePad(); });
          padKeys.appendChild(k);
        })(n);
      }
    }
    pad.classList.add('open');
    padBackdrop.classList.add('open');
    setTimeout(function(){
      anchorEl.scrollIntoView({ block:'center', behavior:'smooth' });
    }, 60);
  }
  function closePad(){
    pad.classList.remove('open');
    padBackdrop.classList.remove('open');
    document.querySelectorAll('.blank.active,.node.active').forEach(function(b){
      b.classList.remove('active');
    });
    activePad = null;
  }
  document.getElementById('padClose').addEventListener('click', closePad);
  padBackdrop.addEventListener('click', closePad);
  document.getElementById('padClear').addEventListener('click', function(){
    if (activePad) activePad.set(null);
    closePad();
  });

  /* ---------------- Render trắc nghiệm ---------------- */
  function renderMCQ(ex){
    var list = document.getElementById('mcqList');
    list.innerHTML = '';
    mcqControllers = [];
    ex.mcq.forEach(function(q, qi){
      var pick = null;
      var card = el('section', 'q');
      var top = el('div', 'q-top');
      top.appendChild(el('div', 'q-num', String(qi + 1)));
      top.appendChild(el('div', 'q-text', 'Câu ' + (qi + 1) + ': ' + q.text));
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
          pick = oi;
          opts.querySelectorAll('.opt').forEach(function(o, i){
            o.classList.toggle('selected', i === oi);
            o.setAttribute('aria-pressed', i === oi ? 'true' : 'false');
          });
          updateProgress();
          saveProgress();
        });
        opts.appendChild(b);
      });
      card.appendChild(opts);
      card.appendChild(el('div', 'verdict'));
      list.appendChild(card);

      var ctrl = {
        get: function(){ return pick; },
        set: function(v){
          pick = (typeof v === 'number' && v >= 0 && v < q.opts.length) ? v : null;
          opts.querySelectorAll('.opt').forEach(function(o, i){
            o.classList.toggle('selected', i === pick);
            o.setAttribute('aria-pressed', i === pick ? 'true' : 'false');
          });
        },
        done: function(){ return pick !== null; },
        correct: function(){ return pick === q.answer; },
        show: function(){
          var ok = ctrl.correct();
          card.classList.add(ok ? 'correct' : 'wrong');
          card.querySelectorAll('.opt').forEach(function(o, oi){
            o.disabled = true;
            o.classList.remove('selected');
            if (oi === q.answer) o.classList.add('is-answer');
            else if (oi === pick) o.classList.add('is-wrong-pick');
          });
          card.querySelector('.verdict').textContent = ok
            ? '✅ Đúng rồi, giỏi lắm!'
            : (pick === null ? '❌ Bé chưa làm câu này. ' : '❌ Chưa đúng rồi. ')
              + 'Đáp án đúng là ' + LETTERS[q.answer] + '. ' + stripTags(q.opts[q.answer]);
        },
        reset: function(){
          pick = null;
          card.classList.remove('correct', 'wrong');
          card.querySelectorAll('.opt').forEach(function(o){
            o.disabled = false;
            o.classList.remove('selected', 'is-answer', 'is-wrong-pick');
            o.setAttribute('aria-pressed', 'false');
          });
        }
      };
      mcqControllers.push(ctrl);
      controllers.push(ctrl);
    });
  }

  /* ---------------- Render Bài tự luận ---------------- */
  function sectionCard(sec, num, sound){
    var card = el('section', 'q');
    var top = el('div', 'q-top');
    top.appendChild(el('div', 'q-num', String(num)));
    top.appendChild(el('div', 'q-text', sec.title
      + '<br><span style="font-size:.82em;color:var(--muted)">' + sec.hint + '</span>'));
    var listen = el('button', 'listen');
    listen.type = 'button';
    wireListen(listen, sound);
    top.appendChild(listen);
    card.appendChild(top);
    return card;
  }
  function answerText(answers){
    return answers.join(' hoặc ');
  }

  function renderFill(sec, card){
    var grid = el('div', 'grid');
    card.appendChild(grid);
    sec.items.forEach(function(item){
      var pick = null;
      var box = el('div', 'item');
      var eq = el('div', 'eq');
      if (item.before) eq.appendChild(el('span', null, item.before.replace(/ /g, '&nbsp;')));
      var blank = el('button', 'blank', '?');
      blank.type = 'button';
      blank.setAttribute('aria-label', 'Ô trống, chạm để chọn đáp án');
      eq.appendChild(blank);
      if (item.after) eq.appendChild(el('span', null, item.after.replace(/ /g, '&nbsp;')));
      box.appendChild(eq);
      box.appendChild(el('div', 'tick', '✅ Đúng rồi!'));
      box.appendChild(el('div', 'fix'));
      grid.appendChild(box);

      function setValue(v){
        pick = v;
        blank.textContent = v === null ? '?' : String(v);
        blank.classList.toggle('filled', v !== null);
        updateProgress();
        saveProgress();
      }
      blank.addEventListener('click', function(){
        if (graded) return;
        openPad(sec.kind === 'sign' ? 'sign' : 'num', setValue, blank);
      });
      controllers.push({
        get: function(){ return pick; },
        set: function(v){
          var ok = sec.kind === 'sign'
            ? ['>', '<', '='].indexOf(v) !== -1
            : (typeof v === 'number' && v >= 0 && v <= 10);
          pick = ok ? v : null;
          blank.textContent = pick === null ? '?' : String(pick);
          blank.classList.toggle('filled', pick !== null);
        },
        done: function(){ return pick !== null; },
        correct: function(){ return item.answers.indexOf(pick) !== -1; },
        show: function(){
          var ok = item.answers.indexOf(pick) !== -1;
          box.classList.add(ok ? 'correct' : 'wrong');
          blank.disabled = true;
          blank.classList.remove('filled', 'active');
          blank.classList.add(ok ? 'good' : 'bad');
          if (pick === null) blank.textContent = '?';
          if (!ok){
            box.querySelector('.fix').textContent =
              (pick === null ? '❌ Bé chưa điền. ' : '❌ Chưa đúng. ')
              + 'Đáp án đúng: ' + answerText(item.answers);
          }
        },
        reset: function(){
          pick = null;
          box.classList.remove('correct', 'wrong');
          blank.disabled = false;
          blank.classList.remove('filled', 'good', 'bad', 'active');
          blank.textContent = '?';
        }
      });
    });
  }

  function renderChain(sec, card){
    var wrap = el('div', 'chain');
    card.appendChild(wrap);
    var picks = sec.answers.map(function(){ return null; });
    var nodes = [];

    function opLabel(op){
      return (op > 0 ? '+' + op : '−' + Math.abs(op));
    }
    function addOp(op){
      wrap.appendChild(el('span', 'op', opLabel(op) + '<span class="arrow">→</span>'));
    }
    function fixedNode(value){
      var n = el('div', 'node fixed' + (sec.icon === '⭐' ? ' star-node' : ''), String(value));
      wrap.appendChild(n);
    }
    if (sec.icon) wrap.appendChild(el('span', 'chain-icon', sec.icon));
    if (sec.start !== null && sec.start !== undefined) fixedNode(sec.start);

    var gap = 0;
    sec.answers.forEach(function(ans, i){
      if (i > 0 || sec.start !== null && sec.start !== undefined) addOp(sec.ops[gap++]);
      var node = el('button', 'node blank-node' + (sec.icon === '⭐' ? ' star-node' : ''), '?');
      node.type = 'button';
      node.setAttribute('aria-label', 'Ô trống ' + (i + 1) + ', chạm để chọn số');
      wrap.appendChild(node);
      nodes.push(node);
      function setValue(v){
        picks[i] = v;
        node.textContent = v === null ? '?' : String(v);
        node.classList.toggle('filled', v !== null);
        updateProgress();
        saveProgress();
      }
      node.addEventListener('click', function(){
        if (graded) return;
        openPad('num', setValue, node);
      });
      controllers.push({
        get: function(){ return picks[i]; },
        set: function(v){
          picks[i] = (typeof v === 'number' && v >= 0 && v <= 10) ? v : null;
          node.textContent = picks[i] === null ? '?' : String(picks[i]);
          node.classList.toggle('filled', picks[i] !== null);
        },
        done: function(){ return picks[i] !== null; },
        correct: function(){ return picks[i] === ans; },
        show: function(){
          var ok = picks[i] === ans;
          node.disabled = true;
          node.classList.remove('filled', 'active');
          node.classList.add(ok ? 'good' : 'bad');
          if (picks[i] === null) node.textContent = '?';
          node.title = ok ? 'Đúng rồi!' : 'Đáp án đúng: ' + ans;
        },
        reset: function(){
          picks[i] = null;
          node.disabled = false;
          node.classList.remove('filled', 'good', 'bad', 'active');
          node.textContent = '?';
          node.title = '';
        }
      });
    });
    if (sec.end !== null && sec.end !== undefined){
      addOp(sec.ops[gap++]);
      fixedNode(sec.end);
    }
    var note = el('div', 'fix');
    note.style.display = 'none';
    wrap.appendChild(note);
    card.dataset.chainNote = '1';
    /* Dòng đáp án đúng của cả chuỗi hiện khi chấm (gắn vào controller cuối) */
    var last = controllers[controllers.length - 1];
    var lastShow = last.show;
    last.show = function(){
      lastShow();
      var allOk = sec.answers.every(function(a, i){ return picks[i] === a; });
      note.style.display = 'block';
      note.className = allOk ? 'tick' : 'fix';
      note.style.cssText = 'display:block;flex-basis:100%;text-align:center;'
        + 'font-size:1.15rem;font-weight:900;margin-top:8px;color:'
        + (allOk ? 'var(--green-dark)' : 'var(--red)');
      note.textContent = allOk
        ? '✅ Cả chuỗi đúng hết, giỏi lắm!'
        : '❌ Chuỗi đúng là: ' + sec.answers.join(' → ')
          + (sec.end !== null && sec.end !== undefined ? ' → ' + sec.end : '');
    };
    var lastReset = last.reset;
    last.reset = function(){ lastReset(); note.style.display = 'none'; };
  }

  function renderMatch(sec, card){
    var hint = el('p', 'match-hint', 'Bé chạm vào một ô tô nhé! 🚗');
    card.appendChild(hint);
    var stationsWrap = el('div', 'stations');
    card.appendChild(stationsWrap);
    var carsWrap = el('div', 'cars');
    card.appendChild(carsWrap);

    var picks = sec.cars.map(function(){ return null; });
    var selectedCar = null;
    var stationEls = {};
    var carEls = [];

    function refresh(){
      sec.stations.forEach(function(num){
        stationEls[num].classList.toggle('used', picks.indexOf(num) !== -1);
      });
      carEls.forEach(function(carEl, i){
        carEl.classList.toggle('selected', selectedCar === i);
        carEl.querySelector('.car-pick').innerHTML = picks[i] === null
          ? 'Chưa nối cây xăng'
          : 'Đã nối cây xăng <b>⛽ ' + picks[i] + '</b>';
      });
      hint.textContent = selectedCar === null
        ? 'Bé chạm vào một ô tô nhé! 🚗'
        : 'Giờ bé chạm vào cây xăng đúng cho ô tô này nhé! ⛽';
    }

    sec.stations.forEach(function(num){
      var st = el('button', 'station',
        '<div class="pump">⛽</div><span class="num">' + num + '</span>');
      st.type = 'button';
      st.setAttribute('aria-label', 'Cây xăng số ' + num);
      st.addEventListener('click', function(){
        if (graded || selectedCar === null) return;
        /* Cây xăng đã có xe khác nối thì xe đó nhả ra */
        var other = picks.indexOf(num);
        if (other !== -1 && other !== selectedCar) picks[other] = null;
        picks[selectedCar] = picks[selectedCar] === num ? null : num;
        selectedCar = null;
        refresh();
        updateProgress();
        saveProgress();
      });
      stationsWrap.appendChild(st);
      stationEls[num] = st;
    });

    sec.cars.forEach(function(car, i){
      var carEl = el('button', 'car',
        '<div class="car-icon">🚗</div>'
        + '<div class="car-eq">' + car.text + '</div>'
        + '<div class="car-pick"></div>'
        + '<div class="tick">✅ Đúng rồi!</div>'
        + '<div class="fix"></div>');
      carEl.type = 'button';
      carEl.addEventListener('click', function(){
        if (graded) return;
        selectedCar = selectedCar === i ? null : i;
        refresh();
      });
      carsWrap.appendChild(carEl);
      carEls.push(carEl);
      controllers.push({
        get: function(){ return picks[i]; },
        set: function(v){
          picks[i] = sec.stations.indexOf(v) !== -1 ? v : null;
          refresh();
        },
        done: function(){ return picks[i] !== null; },
        correct: function(){ return picks[i] === car.answer; },
        show: function(){
          var ok = picks[i] === car.answer;
          carEl.classList.remove('selected');
          carEl.classList.add(ok ? 'correct' : 'wrong');
          if (!ok){
            carEl.querySelector('.fix').textContent =
              (picks[i] === null ? '❌ Bé chưa nối. ' : '❌ Chưa đúng. ')
              + 'Ô tô này nối cây xăng số ' + car.answer;
          }
        },
        reset: function(){
          picks[i] = null;
          selectedCar = null;
          carEl.classList.remove('correct', 'wrong', 'selected');
          refresh();
        }
      });
    });
    refresh();
  }

  function renderColor(sec, card){
    var palette = el('div', 'palette');
    card.appendChild(palette);
    var cloudsWrap = el('div', 'clouds');
    card.appendChild(cloudsWrap);
    var selected = null;
    var picks = sec.items.map(function(){ return null; });
    var colorById = {};
    sec.colors.forEach(function(c){ colorById[c.id] = c; });

    sec.colors.forEach(function(c){
      var sw = el('button', 'swatch',
        '<span class="dot" style="background:' + c.dot + '"></span>' + c.label);
      sw.type = 'button';
      sw.setAttribute('aria-pressed', 'false');
      sw.addEventListener('click', function(){
        if (graded) return;
        selected = selected === c.id ? null : c.id;
        palette.querySelectorAll('.swatch').forEach(function(s, i){
          var on = sec.colors[i].id === selected;
          s.classList.toggle('selected', on);
          s.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
      });
      palette.appendChild(sw);
    });

    sec.items.forEach(function(item, i){
      var cloud = el('button', 'cloud', item.expr
        + '<span class="cloud-fix"></span>');
      cloud.type = 'button';
      cloud.setAttribute('aria-label', 'Đám mây ' + item.expr + ', chạm để tô màu');
      cloud.addEventListener('click', function(){
        if (graded || !selected) return;
        picks[i] = picks[i] === selected ? null : selected;
        cloud.style.background = picks[i] ? colorById[picks[i]].bg : '';
        updateProgress();
        saveProgress();
      });
      cloudsWrap.appendChild(cloud);
      controllers.push({
        get: function(){ return picks[i]; },
        set: function(v){
          picks[i] = colorById[v] ? v : null;
          cloud.style.background = picks[i] ? colorById[picks[i]].bg : '';
        },
        done: function(){ return picks[i] !== null; },
        correct: function(){ return picks[i] === item.answer; },
        show: function(){
          var ok = picks[i] === item.answer;
          cloud.disabled = true;
          cloud.classList.add(ok ? 'correct' : 'wrong');
          if (!ok){
            cloud.querySelector('.cloud-fix').textContent =
              'Đáp án: ' + colorById[item.answer].label;
          }
        },
        reset: function(){
          picks[i] = null;
          cloud.disabled = false;
          cloud.classList.remove('correct', 'wrong');
          cloud.style.background = '';
        }
      });
    });
  }

  function renderSection(sec, num, sound, wrapId){
    var wrap = document.getElementById(wrapId);
    wrap.innerHTML = '';
    var card = sectionCard(sec, num, sound);
    wrap.appendChild(card);
    if (sec.type === 'fill') renderFill(sec, card);
    else if (sec.type === 'chain') renderChain(sec, card);
    else if (sec.type === 'match') renderMatch(sec, card);
    else if (sec.type === 'color') renderColor(sec, card);
  }

  /* ---------------- Chấm điểm / làm lại ---------------- */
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
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape'){ closePad(); closeDialog(); }
  });

  document.getElementById('submitBtn').addEventListener('click', function(){
    if (graded){
      document.getElementById('resultBox').scrollIntoView({ behavior:'smooth', block:'center' });
      return;
    }
    closePad();
    var left = total() - doneCount();
    if (left > 0){
      dialogText.textContent = 'Bé còn ' + left + ' ý chưa làm đó. Bé làm tiếp cho xong, hay nộp bài luôn?';
      dialogBackdrop.classList.add('open');
      document.getElementById('dialogBack').focus();
      return;
    }
    grade();
  });

  function grade(opts){
    opts = opts || {};
    graded = true;
    var score = 0;
    controllers.forEach(function(c){
      if (c.correct()) score++;
      c.show();
    });
    var t = total();
    var resultBox = document.getElementById('resultBox');
    document.getElementById('scoreText').textContent = '⭐ ' + score + '/' + t;
    var stars = '';
    for (var s = 0; s < t; s++) stars += s < score ? '⭐' : '☆';
    document.getElementById('starRow').textContent = stars;

    var msg, sound;
    if (score === t){
      msg = '🎉 Tuyệt vời! Bé làm đúng hết cả ' + t + ' ý!';
      sound = 'hoan-thanh';
    } else if (score >= Math.ceil(t * 0.75)){
      msg = '🌟 Bé làm rất tốt! Xem lại mấy ý màu đỏ nhé.';
      sound = 'dung-roi';
    } else if (score >= Math.ceil(t / 2)){
      msg = '💪 Bé làm được hơn nửa rồi! Xem đáp án đúng ở ý màu đỏ nhé.';
      sound = 'thu-lai';
    } else {
      msg = '🌈 Không sao đâu, bé xem lại đáp án đúng rồi làm lại nhé!';
      sound = 'thu-lai';
    }
    document.getElementById('resultMsg').textContent = msg;
    resultBox.classList.add('show');
    updateProgress();
    saveProgress();
    if (!opts.silent){
      playShared('cham-diem');
      afterSound = sound;
      setTimeout(function(){
        resultBox.scrollIntoView({ behavior:'smooth', block:'center' });
      }, 80);
    }
  }

  document.getElementById('againBtn').addEventListener('click', function(){
    graded = false;
    controllers.forEach(function(c){ c.reset(); });
    if (currentExam) clearProgress(currentExam);
    document.getElementById('resultBox').classList.remove('show');
    updateProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------------- Menu + điều hướng hash ---------------- */
  var menuItems = document.getElementById('menuItems');
  var examCards = document.getElementById('examCards');
  Object.keys(EXAMS).forEach(function(key){
    var n = Number(key);
    var a = el('a', null, '<span class="menu-name">Đề ' + n + '</span>'
      + '<span class="menu-status" data-status="' + n + '"></span>');
    a.href = '#de-' + n;
    a.dataset.exam = n;
    menuItems.appendChild(a);

    var card = el('a', 'exam-card',
      '<div class="icon">' + EXAM_ICONS[n] + '</div>'
      + '<div class="name">Toán – Số ' + n + '</div>'
      + '<div class="meta">8 câu trắc nghiệm + 2 bài tự luận · '
      + examTotal(EXAMS[n]) + ' ý</div>'
      + '<div class="status" data-status="' + n + '"></div>');
    card.href = '#de-' + n;
    examCards.appendChild(card);
  });

  function refreshMenuProgress(){
    Object.keys(EXAMS).forEach(function(key){
      var n = Number(key);
      var st = examStatus(n);
      var cardText, menuText;
      if (st.graded && st.score !== null){
        cardText = '⭐ Đã chấm điểm: ' + st.score + '/' + st.total;
        menuText = '⭐ ' + st.score + '/' + st.total;
      } else if (st.done > 0){
        cardText = '✏️ Đang làm dở ' + st.done + '/' + st.total;
        menuText = st.done + '/' + st.total;
      } else {
        cardText = 'Chưa làm';
        menuText = '';
      }
      document.querySelectorAll('[data-status="' + n + '"]').forEach(function(elm){
        elm.textContent = elm.classList.contains('menu-status') ? menuText : cardText;
        elm.classList.toggle('has-progress', st.done > 0 || st.graded);
      });
    });
  }

  var greetBtn = document.getElementById('greetBtn');
  greetBtn.innerHTML = SPEAKER + '<span>Nghe cô giáo chào</span>';
  greetBtn.addEventListener('click', function(){ playExam('chao', greetBtn); });

  function showHome(){
    currentExam = null;
    touchLastExam(null);
    refreshMenuProgress();
    document.getElementById('homeView').hidden = false;
    document.getElementById('examView').hidden = true;
    document.title = 'Ôn tập cuối học kì I – Toán lớp 1';
    menuItems.querySelectorAll('a').forEach(function(a){ a.classList.remove('active'); });
    closePad();
    window.scrollTo(0, 0);
  }

  function showExam(n){
    var ex = EXAMS[n];
    if (!ex){ showHome(); return; }
    currentExam = n;
    currentAudio = ex.audio;
    graded = false;
    controllers = [];
    document.getElementById('homeView').hidden = true;
    document.getElementById('examView').hidden = false;
    document.getElementById('examTitle').textContent = 'TOÁN – SỐ ' + n;
    document.title = 'Ôn tập cuối học kì I – Toán số ' + n;
    document.getElementById('resultBox').classList.remove('show');
    menuItems.querySelectorAll('a').forEach(function(a){
      a.classList.toggle('active', Number(a.dataset.exam) === n);
    });
    renderMCQ(ex);
    renderSection(ex.bai1, 1, 'bai1', 'bai1Wrap');
    renderSection(ex.bai2, 2, 'bai2', 'bai2Wrap');
    /* Khôi phục bài đang làm dở / kết quả đã chấm của đề này */
    restoring = true;
    var rec = savedExam(n);
    if (rec){
      controllers.forEach(function(c, i){ c.set(rec.picks[i]); });
    }
    restoring = false;
    touchLastExam(n);
    updateProgress();
    if (rec && rec.graded) grade({ silent: true });
    refreshMenuProgress();
    closePad();
    window.scrollTo(0, 0);
  }

  function route(){
    var m = /^#de-([1-9]\d*)$/.exec(location.hash || '');
    if (m && EXAMS[Number(m[1])]) showExam(Number(m[1]));
    else showHome();
  }
  window.addEventListener('hashchange', route);
  (function init(){
    var m = /^#de-([1-9]\d*)$/.exec(location.hash || '');
    if (m && EXAMS[Number(m[1])]){ showExam(Number(m[1])); return; }
    if (!location.hash){
      /* Load lại trang: quay về đề bé đang làm gần nhất */
      var last = loadStore().lastExam;
      if (last && EXAMS[last]){
        try { history.replaceState(null, '', '#de-' + last); } catch (e) {}
        showExam(last);
        return;
      }
    }
    showHome();
  })();
})();
