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


  /* ================================================================
     TRANG 2 (Bài 3–8/9) của 5 đề — chấm riêng từng trang.
     Đáp án đã đối chiếu đề gốc; chỗ nhiều đáp án đúng thì answers
     chứa tất cả, không chấm oan.
     ================================================================ */
  /* ================================================================
     DỮ LIỆU TIẾNG VIỆT — Đề 6-10 = Tiếng Việt số 1-5 (trang 11-20 của
     file 10 đề). Chép đúng đề gốc; bài viết tay/câu mở chuyển dạng
     chạm (xếp thẻ từ, chọn thẻ câu/tiếng) giữ nguyên nội dung.
     ================================================================ */
  function tvExam(num, audio, reading, trang1, trang2){
    return { subject:'Tiếng Việt', shortTitle:'Tiếng Việt số ' + num,
      title:'TIẾNG VIỆT – SỐ ' + num, audio:audio, reading:reading,
      part1Title:'I. Đọc thành tiếng', part2Title:'II. Bài tập',
      trang1:{ sections:trang1 }, trang2:trang2 };
  }
  function mcqSec(questions){ return { type:'mcqList', questions:questions }; }

  EXAMS[6] = tvExam(1, 'audio/de6/',
    { title:'Ve và Kiến', source:'(Sưu tầm)', paragraphs:[
      'Ve và Kiến cùng sống trên cây nhưng mỗi người một nết. Kiến chăm chỉ làm việc suốt ngày, còn Ve thì nhởn nhơ ca hát suốt mùa hè. Mùa đông đến, thức ăn khan hiếm, Ve đói đành tìm Kiến xin ăn. Kiến cho Ve ăn và khuyên: Ca hát là tốt nhưng cũng cần phải lao động.' ] },
    [ mcqSec([
      { text:'Bài đọc trên có mấy câu?', opts:['4 câu','5 câu','6 câu'], answer:0 },
      { text:'Ve và Kiến cùng sống ở đâu?', opts:['Trong hang','Dưới gốc cây','Trên cây'], answer:2 },
      { text:'Tính nết của Kiến như thế nào?', opts:['Lười biếng','Chăm chỉ','Cẩn thận'], answer:1 },
      { text:'Tính nết của Ve như thế nào?', opts:['Lười biếng','Nhởn nhơ','Chăm chỉ'], answer:[0,1] },
      { text:'Mùa đông đến, ai phải đi xin thức ăn?', opts:['Ve','Kiến','Cả hai bạn'], answer:0 },
      { text:'Câu chuyện khuyên chúng ta điều gì?', wide:true,
        opts:['Hãy vui chơi, ca hát vui vẻ.','Không cần phải làm việc, có thể đi xin thức ăn của người khác.','Biết vui chơi nhưng vẫn phải chăm lao động.'], answer:2 }
    ]) ],
    { audio:'audio/de6-trang2/', sections:[
      { num:1, sound:'bai1', title:'Bài 1a. Điền vào chỗ chấm: ng hay ngh.',
        hint:'Chạm vào ô trống rồi chọn thẻ đúng nhé! 🐻', type:'fill', kind:'pick', textEq:true, items:[
        { before:'rau', after:'ót', options:['ng','ngh'], answers:['ng'] },
        { before:'ngọt', after:'ào', options:['ng','ngh'], answers:['ng'] },
        { before:'', after:'iêm túc', options:['ng','ngh'], answers:['ngh'] },
        { before:'suy', after:'ĩ', options:['ng','ngh'], answers:['ngh'] },
        { before:'', after:'ón tay', options:['ng','ngh'], answers:['ng'] },
        { before:'', after:'ỉ', options:['ng','ngh'], answers:['ngh'] },
        { before:'', after:'ơi', options:['ng','ngh'], answers:['ng'] } ] },
      { num:1, sound:'bai1', title:'Bài 1b. Điền vào chỗ chấm: ch hay tr.',
        hint:'Chạm vào ô trống rồi chọn thẻ đúng nhé! 🐻', type:'fill', kind:'pick', textEq:true, items:[
        { before:'', after:'ữ viết', options:['ch','tr'], answers:['ch'] },
        { before:'', after:'ia sẻ', options:['ch','tr'], answers:['ch'] },
        { before:'cầu', after:'ượt', options:['ch','tr'], answers:['tr'] },
        { before:'trò', after:'ơi', options:['ch','tr'], answers:['ch'] },
        { before:'bóng', after:'uyền', options:['ch','tr'], answers:['ch'] },
        { before:'', after:'ong suốt', options:['ch','tr'], answers:['tr'] } ] },
      { num:1, sound:'bai1', title:'Bài 1c. Điền vào chỗ chấm: uôt hay ươt.',
        hint:'Dấu thanh đã có sẵn trên ô trống, bé chọn vần đúng nhé! 🐻', type:'fill', kind:'pick', textEq:true, items:[
        { before:'trắng m', after:'´', options:['uôt','ươt'], answers:['uôt'] },
        { before:'tr', after:'̣ chân', options:['uôt','ươt'], answers:['ươt'] },
        { before:'chải ch', after:'´', options:['uôt','ươt'], answers:['uôt'] },
        { before:'con ch', after:'̣', options:['uôt','ươt'], answers:['uôt'] },
        { before:'m', after:'̣ mà', options:['uôt','ươt'], answers:['ươt'] },
        { before:'r', after:'̣ đuổi', options:['uôt','ươt'], answers:['ươt'] } ] },
      { num:2, title:'Bài 2. Nối.', hint:'Chạm thẻ bên trái rồi chạm thẻ bên phải để ghép thành câu đúng nhé! 🚌',
        type:'matchText', leftIcon:'', rightIcon:'',
        hintLeft:'Bé chạm vào một thẻ bên trái nhé!', hintRight:'Giờ bé chạm thẻ bên phải ghép thành câu đúng nhé!',
        left:['Chúng em chơi','Xe buýt','Mặt trăng','Chú chó'],
        right:['rất vui.','khuất sau rặng tre làng.','chở đầy khách.','vẫy đuôi ngoe nguẩy.'],
        answers:[0,2,1,3] },
      { num:3, title:'Bài 3. Chọn từ ngữ thích hợp điền vào chỗ chấm để hoàn thiện các câu sau:',
        hint:'Các thẻ từ: ấm áp · rập rờn · líu lo · trắng muốt. Chạm ô trống rồi chọn thẻ đúng nhé! 🦋',
        type:'fill', kind:'pick', textEq:true, wide:true, items:[
        { before:'Đàn bướm bay', after:'.', options:['ấm áp','rập rờn','líu lo','trắng muốt'], answers:['rập rờn'] },
        { before:'Chú thỏ có bộ lông', after:'.', options:['ấm áp','rập rờn','líu lo','trắng muốt'], answers:['trắng muốt'] },
        { before:'Lời ru của mẹ thật', after:'.', options:['ấm áp','rập rờn','líu lo','trắng muốt'], answers:['ấm áp'] },
        { before:'Bầy chim hót', after:'trong vườn.', options:['ấm áp','rập rờn','líu lo','trắng muốt'], answers:['líu lo'] } ] },
      { num:4, title:'Bài 4. Sắp xếp các từ ngữ thành câu.',
        hint:'Chạm các thẻ từ theo đúng thứ tự để xếp thành câu nhé! 🌧️', type:'sortWords', items:[
        { label:'a.', chips:['dạy','nhiều','Cô giáo','chúng em','điều hay.'], answers:[[2,0,3,1,4]] },
        { label:'b.', chips:['như','Trời mưa','trút nước.'], answers:[[1,0,2]] } ] }
    ] });

  EXAMS[7] = tvExam(2, 'audio/de7/',
    { title:'Giàn gấc nhà bà', source:'(Sưu tầm)', paragraphs:[
      'Ngay bên sân nhà bà có một giàn gấc nhỏ, quả sai chi chít như đàn lợn con. Bà kể cho bé nghe, để có giàn gấc sai quả, hàng ngày bà chăm chút cẩn thận. Khi gấc chín, quả to, có màu đỏ. Bà làm các món ăn từ gấc rất ngon. Do đó, bé chỉ muốn về quê ăn món chè gấc thơm ngon do bà làm.' ] },
    [ mcqSec([
      { text:'Bài đọc trên có mấy câu?', opts:['4 câu','5 câu','6 câu'], answer:1 },
      { text:'Giàn gấc nhà bà thế nào?', wide:true,
        opts:['Quả sai chi chít như đàn lợn con.','Giàn gấc nhỏ, ít quả.','Giàn gấc nhỏ, nhiều quả màu xanh.'], answer:0 },
      { text:'Để có giàn gấc sai trĩu quả, hàng ngày bà đã làm gì?', wide:true,
        opts:['Bà chăm chút cẩn thận.','Bà tưới cho cây.','Bà tỉa lá cho cây.'], answer:0 },
      { text:'Khi chín, quả gấc có màu gì?', opts:['Màu vàng','Màu xanh','Màu đỏ'], answer:2 },
      { text:'Bà có thể làm gì từ gấc?', opts:['Trang trí nhà cửa','Làm nhiều món ngon','Làm thuốc'], answer:1 }
    ]),
      { num:6, sound:'cau6', title:'Câu 6. Tìm trong bài đọc tiếng có chứa vần: ăm / an / uôn.',
        hint:'Chạm chọn tiếng đúng trong bài đọc nhé! 🍊', type:'words', items:[
        { label:'Tiếng có chứa vần <b>ăm</b>:', countAnswers:true,
          words:['chăm','làm','ăn','sân'], answers:[0] },
        { label:'Tiếng có chứa vần <b>an</b> (chọn đủ 2 tiếng):', countAnswers:true,
          words:['giàn','sân','đàn','hàng'], answers:[0,2] },
        { label:'Tiếng có chứa vần <b>uôn</b>:', countAnswers:true,
          words:['muốn','ngon','luôn','quê'], answers:[0] } ] }
    ],
    { audio:'audio/de7-trang2/', sections:[
      { num:1, sound:'bai1', title:'Bài 1a. Điền vào chỗ chấm: uân hay uât.',
        hint:'Dấu thanh đã có sẵn, bé chạm ô trống rồi chọn vần đúng nhé!', type:'fill', kind:'pick', textEq:true, items:[
        { before:'mùa x', after:'', options:['uân','uât'], answers:['uân'] },
        { before:'x', after:'´ bản', options:['uân','uât'], answers:['uât'] },
        { before:'võ th', after:'̣', options:['uân','uât'], answers:['uât'] },
        { before:'vi kh', after:'̉', options:['uân','uât'], answers:['uân'] },
        { before:'h', after:'´ luyện', options:['uân','uât'], answers:['uân'] },
        { before:'h', after:' chương', options:['uân','uât'], answers:['uân'] },
        { before:'bất kh', after:'´', options:['uân','uât'], answers:['uât'] },
        { before:'l', after:'̣ sư', options:['uân','uât'], answers:['uât'] } ] },
      { num:1, sound:'bai1', title:'Bài 1b. Điền vào chỗ chấm: uyên hay uyêt.',
        hint:'Dấu thanh đã có sẵn, bé chạm ô trống rồi chọn vần đúng nhé!', type:'fill', kind:'pick', textEq:true, items:[
        { before:'t', after:'̣ vời', options:['uyên','uyêt'], answers:['uyêt'] },
        { before:'kh', after:' bảo', options:['uyên','uyêt'], answers:['uyên'] },
        { before:'lưu l', after:'´', options:['uyên','uyêt'], answers:['uyên'] },
        { before:'xao x', after:'´', options:['uyên','uyêt'], answers:['uyên'] },
        { before:'trăng kh', after:'´', options:['uyên','uyêt'], answers:['uyêt'] },
        { before:'q', after:'´ định', options:['uyên','uyêt'], answers:['uyêt'] } ] },
      { num:2, title:'Bài 2. Nối.', hint:'Chạm thẻ bên trái rồi chạm thẻ bên phải để ghép thành câu đúng nhé! 🍂',
        type:'matchText', leftIcon:'', rightIcon:'',
        hintLeft:'Bé chạm vào một thẻ bên trái nhé!', hintRight:'Giờ bé chạm thẻ bên phải ghép thành câu đúng nhé!',
        left:['Mùa thu, thời tiết','Bác sĩ','Tà áo dài','Bản đồ Việt Nam'],
        right:['đang khám bệnh.','thật mát mẻ.','hình chữ S.','bay thướt tha trong gió.'],
        answers:[1,0,3,2] },
      { num:3, title:'Bài 3. Khoanh vào các từ ngữ viết sai chính tả.',
        hint:'Chạm chọn những từ viết sai nhé! Chọn đủ 5 từ sai. ✏️', type:'words', items:[
        { label:'', countAnswers:true,
          words:['long lanh','bông núa','thợ lặn','trùm nho','con châu','sắp xếp','quộn chỉ','con ciến','cành cây','bánh cuốn'],
          answers:[1,3,4,6,7] } ] },
      { num:4, title:'Bài 4. Sắp xếp các từ ngữ thành câu.',
        hint:'Chạm các thẻ từ theo đúng thứ tự để xếp thành câu nhé! 🚲', type:'sortWords', items:[
        { label:'a.', chips:['rất','Lớp học','yên lặng.'], answers:[[1,0,2]] },
        { label:'b.', chips:['em','đi','Mùa hè,','thích','tắm biển.'], answers:[[2,0,3,1,4]] },
        { label:'c.', chips:['xe đạp.','đi','biết','Nam'], answers:[[3,2,1,0]] } ] }
    ] });

  EXAMS[8] = tvExam(3, 'audio/de8/',
    { title:'Ai gõ cửa?', source:'(Phạm Hải Lê)', paragraphs:[
      'Một ngày yên ả<br>Bên cửa khép hờ<br>Bé ngồi đọc sách<br>Cún nằm ngủ mơ.',
      'Nghe tiếng gõ cửa<br>Cún liền dạ thưa<br>Chạy ra chào khách<br>Chỉ thấy nắng trưa.',
      'Lại nghe xịch cửa<br>Cún ngó ra ngay<br>Thì ra bạn gió<br>Mỉm cười nhận sai...' ] },
    [ mcqSec([
      { text:'Bạn nhỏ trong bài thơ đang làm gì?', opts:['Chơi với chú cún','Đọc sách','Nằm ngủ'], answer:1 } ]),
      { num:2, sound:'cau2', title:'Câu 2. Nối từ ngữ ở cột A với từ ngữ ở cột B để tạo thành ý phù hợp với nội dung bài.',
        hint:'Chạm thẻ cột A rồi chạm thẻ cột B nhé! 🐶', type:'matchText', leftIcon:'A · ', rightIcon:'B · ',
        hintLeft:'Bé chạm vào một thẻ ở cột A nhé!', hintRight:'Giờ bé chạm thẻ ở cột B ghép thành ý đúng nhé!',
        left:['Một ngày','Cún','Bé'],
        right:['ngồi đọc sách.','yên ả','nằm ngủ mơ'],
        answers:[1,2,0] },
      mcqSec([
      { label:'Câu 3', sound:'cau3', text:'Ai tạo ra tiếng xịch cửa?', opts:['Bạn gió','Nắng trưa','Cún'], answer:0 } ]),
      { num:4, sound:'cau4', title:'Câu 4. Em hãy viết 1 câu nói về bạn Cún trong bài?',
        hint:'Bé chạm chọn một câu đúng nói về bạn Cún nhé! 🐶', type:'pick', wide:true, items:[
        { label:'', options:['Bạn Cún nằm ngủ mơ.','Bạn Cún đang đọc sách.','Bạn Cún bay trên trời.','Bạn Cún đi học cùng bé.'], answer:0 } ] },
      { num:5, sound:'cau5', title:'Câu 5. Tìm trong bài đọc tiếng có chứa vần: ach / iêng.',
        hint:'Chạm chọn tiếng đúng trong bài thơ nhé! 📖', type:'pick', wide:true, items:[
        { label:'Tiếng có chứa vần <b>ach</b>:', options:['sách','khách','cửa','nắng'], answer:[0,1] },
        { label:'Tiếng có chứa vần <b>iêng</b>:', options:['tiếng','gió','sách','mơ'], answer:0 } ] }
    ],
    { audio:'audio/de8-trang2/', sections:[
      { num:1, title:'Bài 1. Điền tiếng có chứa vần ươi hay ươu thích hợp vào chỗ chấm.',
        hint:'Nhìn tranh rồi chạm ô trống chọn tiếng đúng nhé! 🦒', type:'fill', kind:'pick', textEq:true, items:[
        { before:'😊 tươi', after:'', options:['cười','hươu','rượu'], answers:['cười'] },
        { before:'🦒', after:'cao cổ', options:['hươu','bưởi','cười'], answers:['hươu'] },
        { before:'🍊 quả', after:'', options:['bưởi','hươu','tươi'], answers:['bưởi'] } ] },
      { num:2, title:'Bài 2. Nối (theo mẫu).',
        hint:'Mẫu: tiết — kiệm. Bé nối yêu và tiêu với tiếng đúng nhé! ☁️', type:'matchText',
        leftIcon:'', rightIcon:'☁️ ',
        hintLeft:'Bé chạm vào một tiếng bên trái nhé!', hintRight:'Giờ bé chạm đám mây đúng nhé!',
        left:['yêu','tiêu'],
        right:['vui','học','quý','nên','mến','chí','biểu','mây'],
        answers:[[2,4],[5,6]] },
      { num:3, title:'Bài 3. Điền oat hay oăt và dấu thanh thích hợp vào chỗ chấm.',
        hint:'Chạm ô trống rồi chọn tiếng hoàn chỉnh đúng nhé!', type:'fill', kind:'pick', textEq:true, items:[
        { before:'nhọn h', after:'', options:['hoắt','hoát'], answers:['hoắt'] },
        { before:'rà s', after:'', options:['soát','soắt'], answers:['soát'] },
        { before:'h', after:'hình', options:['hoạt','hoặt'], answers:['hoạt'] },
        { before:'sinh h', after:'', options:['hoạt','hoặt'], answers:['hoạt'] },
        { before:'bước ng', after:'', options:['ngoặt','ngoạt'], answers:['ngoặt'] },
        { before:'th', after:'nạn', options:['thoát','thoắt'], answers:['thoát'] } ] },
      { num:4, sound:'bai4', title:'Bài 4a. Điền vào chỗ trống: c hay k.',
        hint:'Chạm ô trống rồi chọn chữ đúng nhé! 🐱', type:'fill', kind:'pick', textEq:true, items:[
        { before:'đồng', after:'ỏ', options:['c','k'], answers:['c'] },
        { before:'', after:'ẩn thận', options:['c','k'], answers:['c'] },
        { before:'cái', after:'im', options:['c','k'], answers:['k'] },
        { before:'ăn', after:'iêng', options:['c','k'], answers:['k'] } ] },
      { num:4, sound:'bai4', title:'Bài 4b. Điền vào chỗ trống: iên hay yên.',
        hint:'Chạm ô trống rồi chọn tiếng hoàn chỉnh đúng nhé! 🐦', type:'fill', kind:'pick', textEq:true, items:[
        { before:'b', after:'mất', options:['iến','yến'], answers:['iến'] },
        { before:'', after:'xe', options:['yên','iên'], answers:['yên'] },
        { before:'h', after:'lành', options:['iền','yền'], answers:['iền'] },
        { before:'chim', after:'', options:['yến','iến'], answers:['yến'] } ] },
      { num:5, title:'Bài 5. Nối.', hint:'Chạm thẻ bên trái rồi chạm thẻ bên phải để ghép thành câu đúng nhé! 🐔',
        type:'matchText', leftIcon:'', rightIcon:'',
        hintLeft:'Bé chạm vào một thẻ bên trái nhé!', hintRight:'Giờ bé chạm thẻ bên phải ghép thành câu đúng nhé!',
        left:['Gà con','Cây ổi nhà bà','Trong rừng'],
        right:['sai trĩu quả.','cùng mẹ đi kiếm mồi.','có gấu, nai, thỏ, …'],
        answers:[1,0,2] },
      { num:6, title:'Bài 6. Sắp xếp các từ ngữ thành câu.',
        hint:'Chạm các thẻ từ theo đúng thứ tự để xếp thành câu nhé! 🦔', type:'sortWords', items:[
        { label:'a.', chips:['Nhím','là','thỏ','và','thân.','đôi bạn'],
          answers:[[0,3,2,1,5,4],[2,3,0,1,5,4]] },
        { label:'b.', chips:['Mẹ','em.','yêu thương','chăm sóc','và'],
          answers:[[0,2,4,3,1],[0,3,4,2,1]] } ] }
    ] });

  EXAMS[9] = tvExam(4, 'audio/de9/',
    { title:'Tình bạn', source:'(Sưu tầm)', paragraphs:[
      'Trong khu rừng nọ, có một chú nai nhỏ. Ngày nào chú cũng chạy nhảy khắp cả cánh đồng. Một ngày nọ, chú giúp bạn thỏ nâu chạy khỏi cái bẫy sắc nhọn của bác thợ săn. Để cảm ơn nai, thỏ mời nai về nhà mình. Thế là, cả nai và thỏ sung sướng cùng nhau đi. Về đến nhà thỏ, thỏ mẹ cảm ơn nai vì đã giúp thỏ.' ] },
    [ mcqSec([
      { text:'Bài đọc trên có mấy câu?', opts:['5 câu','6 câu','7 câu'], answer:1 },
      { text:'Hằng ngày, nai nhỏ thường làm gì?', wide:true,
        opts:['Chạy nhảy khắp cả cánh đồng.','Chơi đùa cùng các bạn trong khu rừng.','Cùng mẹ đi kiếm thức ăn.'], answer:0 },
      { text:'Bạn nào đã bị mắc bẫy của bác thợ săn?', opts:['Cáo','Hươu','Thỏ'], answer:2 },
      { text:'Để cảm ơn nai đã cứu mình, thỏ đã làm gì?', wide:true,
        opts:['Mua quà tặng nai','Tặng nai đồ ăn','Mời nai về nhà mình'], answer:2 },
      { text:'Câu chuyện khuyên em điều gì?', wide:true,
        opts:['Hãy đi chơi nhiều sẽ làm quen được nhiều bạn mới.','Phải biết giúp đỡ người khác khi gặp hoạn nạn, khó khăn.','Phải quen biết thật nhiều bạn.'], answer:1 }
    ]),
      { num:6, sound:'cau6', title:'Câu 6. Em hãy viết 1 câu nói lời cảm ơn khi được người khác giúp đỡ.',
        hint:'Bé chạm chọn một câu cảm ơn đúng nhé! 💛', type:'pick', wide:true, items:[
        { label:'', options:['Cảm ơn bạn đã giúp mình!','Bạn tránh ra đi!','Mình không cần bạn giúp đâu!','Bạn đi chỗ khác chơi đi!'], answer:0 } ] },
      { num:7, sound:'cau7', title:'Câu 7. Tìm trong bài đọc tiếng có chứa vần "ung".',
        hint:'Chạm chọn đủ 3 tiếng có chứa vần ung nhé! Cẩn thận vần ưng khác vần ung. 🦌', type:'words', items:[
        { label:'', countAnswers:true,
          words:['cũng','rừng','sung','cùng','thỏ','nai'], answers:[0,2,3] } ] }
    ],
    { audio:'audio/de9-trang2/', sections:[
      { num:1, sound:'bai1', title:'Bài 1a. Điền vào chỗ chấm: c hay k.',
        hint:'Chạm ô trống rồi chọn chữ đúng nhé!', type:'fill', kind:'pick', textEq:true, items:[
        { before:'', after:'ột cờ', options:['c','k'], answers:['c'] },
        { before:'', after:'ết bạn', options:['c','k'], answers:['k'] },
        { before:'', after:'ú mèo', options:['c','k'], answers:['c'] },
        { before:'xâu', after:'im', options:['c','k'], answers:['k'] } ] },
      { num:1, sound:'bai1', title:'Bài 1b. Điền vào chỗ chấm: g hay gh.',
        hint:'Chạm ô trống rồi chọn chữ đúng nhé!', type:'fill', kind:'pick', textEq:true, items:[
        { before:'', after:'i chép', options:['g','gh'], answers:['gh'] },
        { before:'', after:'ánh vác', options:['g','gh'], answers:['g'] },
        { before:'gói', after:'ém', options:['g','gh'], answers:['gh'] },
        { before:'', after:'ắn kết', options:['g','gh'], answers:['g'] } ] },
      { num:1, sound:'bai1', title:'Bài 1c. Điền vào chỗ chấm: s hay x.',
        hint:'Chạm ô trống rồi chọn chữ đúng nhé!', type:'fill', kind:'pick', textEq:true, items:[
        { before:'', after:'a xôi', options:['s','x'], answers:['x'] },
        { before:'', after:'iêng năng', options:['s','x'], answers:['s'] },
        { before:'con', after:'ói', options:['s','x'], answers:['s'] },
        { before:'', after:'ôi gấc', options:['s','x'], answers:['x'] } ] },
      { num:2, title:'Bài 2. Điền tiếng thích hợp vào chỗ chấm để được từ ngữ phù hợp với tranh.',
        hint:'Nhìn tranh rồi chạm ô trống chọn tiếng đúng nhé! 👓', type:'fill', kind:'pick', textEq:true, items:[
        { before:'👓 cái', after:'', options:['kính','tính','đạp','chanh'], answers:['kính'] },
        { before:'💻 máy', after:'', options:['kính','tính','đạp','chanh'], answers:['tính'] },
        { before:'🚲 xe', after:'', options:['kính','tính','đạp','chanh'], answers:['đạp'] },
        { before:'🍋 quả', after:'', options:['kính','tính','đạp','chanh'], answers:['chanh'] } ] },
      { num:3, title:'Bài 3. Nối.', hint:'Chạm thẻ bên trái rồi chạm thẻ bên phải để ghép thành câu đúng nhé! 🦋',
        type:'matchText', leftIcon:'', rightIcon:'',
        hintLeft:'Bé chạm vào một thẻ bên trái nhé!', hintRight:'Giờ bé chạm thẻ bên phải ghép thành câu đúng nhé!',
        left:['Hương cau','Những chú bướm','Tuyết rơi','Cây bàng'],
        right:['trắng xóa mặt đường.','thơm thoang thoảng.','tỏa bóng mát.','bay lượn trong vườn hoa.'],
        answers:[1,3,0,2] },
      { num:4, title:'Bài 4. Điền tiếng có chứa vần ươc hay ươt thích hợp vào chỗ chấm.',
        hint:'Chạm ô trống rồi chọn tiếng đúng nhé! 🐱', type:'fill', kind:'pick', textEq:true, wide:true, items:[
        { before:'a. Cái', after:'dùng để chải tóc.', options:['lược','lượt'], answers:['lược'] },
        { before:'b. Các bạn đang chơi cầu', after:'rất vui.', options:['trượt','trược'], answers:['trượt'] },
        { before:'c. Em', after:'mơ trở thành lính cứu hỏa.', options:['ước','ướt'], answers:['ước'] },
        { before:'d. Chú mèo con bị', after:'mưa.', options:['ướt','ước'], answers:['ướt'] } ] },
      { num:5, title:'Bài 5. Sắp xếp các từ ngữ thành câu.',
        hint:'Chạm các thẻ từ theo đúng thứ tự để xếp thành câu nhé! ✏️', type:'sortWords', items:[
        { label:'a.', chips:['viết chữ','Chúng em','nắn nót.','thật'], answers:[[1,0,3,2]] },
        { label:'b.', chips:['chăm chỉ','rất','học bài.','Bạn Lan'],
          answers:[[3,1,0,2],[3,2,1,0]] },
        { label:'c.', chips:['cả nhà','đi','Buổi tối,','dạo phố.'], answers:[[2,0,1,3]] } ] }
    ] });

  EXAMS[10] = tvExam(5, 'audio/de10/',
    { title:'Mùa mưa rào', source:'(Câu chuyện của thiên nhiên)', paragraphs:[
      'Buổi sáng mùa hè, mặt trời vừa mới mọc mà thời tiết đã oi bức, ngột ngạt. Đến gần trưa, trời nổi mây dông sầm sì, sau đó thì mưa ào ào như trút. Nhưng mưa rất nhanh tạnh, sau cơn mưa trời lại hửng sáng.',
      'Bà nội nói với Tùng: “Đó là mưa rào. Mùa hè rất hay có mưa rào cháu ạ.”' ] },
    [ mcqSec([
      { text:'Thời tiết mùa hè thế nào?', opts:['Mát mẻ','Oi bức','Lạnh giá'], answer:1 },
      { text:'Vào mùa hè thường hay có mưa gì?', opts:['Mưa rào','Mưa phùn','Mưa bóng mây'], answer:0 },
      { text:'Cơn mưa rào mùa hè có đặc điểm gì?', wide:true,
        opts:['Mưa to, rất lâu tạnh.','Mưa ào ào như trút nhưng nhanh tạnh.','Mưa ào ào như trút, kéo dài rất lâu.'], answer:1 }
    ]),
      { num:4, sound:'cau4', title:'Câu 4. Em hãy viết 1 câu có chứa tiếng "mưa".',
        hint:'Bé chạm các thẻ từ theo thứ tự để xếp thành câu có tiếng mưa nhé! 🌧️', type:'sortWords', items:[
        { label:'', chips:['Trời','đang','mưa','to.'], answers:[[0,1,2,3]] } ] },
      { num:1, sound:'bai1', title:'Bài 1. Điền n hay l vào chỗ chấm và giải câu đố.',
        hint:'Cầm chiếc cán bật …ên / Như …ấm xòe phía trên / Mẹ che mưa cho bé / Che …ắng, bé đừng quên. ☂️',
        type:'fill', kind:'pick', textEq:true, wide:true, items:[
        { before:'Cầm chiếc cán bật', after:'ên', options:['n','l'], answers:['l'] },
        { before:'Như', after:'ấm xòe phía trên', options:['n','l'], answers:['n'] },
        { before:'Che', after:'ắng, bé đừng quên', options:['n','l'], answers:['n'] },
        { before:'Đó là cái', after:'.', options:['ô','dù','nón','áo mưa'], answers:['ô','dù'] } ] }
    ],
    { audio:'audio/de10-trang2/', sections:[
      { num:2, sound:'bai2', title:'Bài 2a. Điền vào chỗ chấm: anh hay inh và dấu thanh.',
        hint:'Chạm ô trống rồi chọn vần kèm dấu thanh đúng nhé!', type:'fill', kind:'pick', textEq:true, items:[
        { before:'c', after:'cây', options:['ành','ính'], answers:['ành'] },
        { before:'cửa k', after:'', options:['ính','ánh'], answers:['ính'] },
        { before:'ch', after:'xác', options:['ính','ánh'], answers:['ính'] },
        { before:'b', after:'nước', options:['ình','ành'], answers:['ình'] },
        { before:'b', after:'chưng', options:['ánh','ính'], answers:['ánh'] },
        { before:'h', after:'phúc', options:['ạnh','ịnh'], answers:['ạnh'] } ] },
      { num:2, sound:'bai2', title:'Bài 2b. Điền vào chỗ chấm: oan hay oang.',
        hint:'Dấu thanh đã có sẵn trên ô trống, bé chọn vần đúng nhé! ☁️', type:'fill', kind:'pick', textEq:true, items:[
        { before:'áo ch', after:'̀', options:['oan','oang'], answers:['oang'] },
        { before:'ng', after:'ngoãn', options:['oan','oang'], answers:['oan'] },
        { before:'nước kh', after:'´', options:['oan','oang'], answers:['oang'] },
        { before:'th', after:'´ mát', options:['oan','oang'], answers:['oang'] },
        { before:'tính t', after:'´', options:['oan','oang'], answers:['oan'] } ] },
      { num:3, title:'Bài 3. Chọn từ ngữ thích hợp điền vào chỗ chấm để hoàn thiện các câu sau:',
        hint:'Các từ cho sẵn: hót · sơn ca · mật ong. Chạm ô trống rồi chọn từ đúng nhé! 🐦',
        type:'fill', kind:'pick', textEq:true, wide:true, items:[
        { before:'Trưa mùa hè, nắng vàng như', after:'.', options:['hót','sơn ca','mật ong'], answers:['mật ong'] },
        { before:'Những chú chim', after:'đang nhảy nhót trên đồng lúa.', options:['hót','sơn ca','mật ong'], answers:['sơn ca'] },
        { before:'Chúng cất tiếng', after:'lúc trầm lúc bổng.', options:['hót','sơn ca','mật ong'], answers:['hót'] } ] },
      { num:4, title:'Bài 4. Gạch chân các tiếng viết sai rồi viết lại cho đúng.',
        hint:'Chạm tiếng viết sai, rồi chọn cách viết đúng nhé! ✏️', type:'fixWord', items:[
        { syllables:['quận','chỉ'], wrong:0, options:['cuộn','quận','cuồng'], answer:0 },
        { syllables:['dại','sớm'], wrong:0, options:['dậy','dại','giậy'], answer:0 },
        { syllables:['cây','che'], wrong:1, options:['tre','che','chè'], answer:0 },
        { syllables:['quoanh','co'], wrong:0, options:['quanh','quoanh','quang'], answer:0 },
        { syllables:['con','châu'], wrong:1, options:['trâu','châu','cháu'], answer:0 },
        { syllables:['que','cem'], wrong:1, options:['kem','cem','kém'], answer:0 } ] },
      { num:5, title:'Bài 5. Nối.', hint:'Chạm thẻ bên trái rồi chạm thẻ bên phải để ghép thành câu đúng nhé! 🐦',
        type:'matchText', leftIcon:'', rightIcon:'',
        hintLeft:'Bé chạm vào một thẻ bên trái nhé!', hintRight:'Giờ bé chạm thẻ bên phải ghép thành câu đúng nhé!',
        left:['Bé luyện','Chú chim sâu','Những giọt sương','Những hàng cau'],
        right:['viết chữ đẹp.','long lanh đọng trên lá.','thẳng tắp.','bé nhỏ nhưng rất có ích.'],
        answers:[0,3,1,2] },
      { num:6, title:'Bài 6. Sắp xếp các từ ngữ thành câu.',
        hint:'Chạm các thẻ từ theo đúng thứ tự để xếp thành câu nhé! 🌈', type:'sortWords', items:[
        { label:'a.', chips:['buộc','hai','cho bé','Mẹ','xinh.','bím tóc'],
          answers:[[3,0,2,1,5,4]] },
        { label:'b.', chips:['có','rực rỡ.','Cầu vồng','màu sắc','nhiều'],
          answers:[[2,0,4,3,1]] } ] }
    ] });


  var TRANG2 = {
    1: { audio:'audio/de1-trang2/', sections:[
      { num:3, title:'Bài 3: Nối phép tính có kết quả giống nhau. 🐝🌸',
        hint:'Chạm vào phép tính ở hàng trên, rồi chạm phép tính ở hàng dưới có kết quả giống nhau.',
        type:'matchExpr',
        left:['4 + 2 + 1','5 + 2 + 3','2 + 1 + 2','1 + 3 + 2'],
        right:['8 − 1 − 2','9 − 2','10 − 0','10 − 4'],
        answers:[1,2,0,3] },
      { num:4, title:'Bài 4: Đúng ghi Đ, sai ghi S vào ô trống.',
        hint:'Chạm vào ô trống rồi chọn Đ nếu đúng, S nếu sai.',
        type:'fill', kind:'ds', wide:true, items:[
        { before:'a. Số nhỏ nhất có một chữ số là 0.', after:'', answers:['Đ'] },
        { before:'b. Số lớn nhất có một chữ số là 9.', after:'', answers:['Đ'] },
        { before:'c. Có 3 số lớn hơn 3 và nhỏ hơn 5.', after:'', answers:['S'] },
        { before:'d. 4 − 2 + 2 < 8', after:'', answers:['Đ'] },
        { before:'e. 3 + 3 > 1 + 5', after:'', answers:['S'] },
        { before:'g. 5 + 3 = 4 + 3', after:'', answers:['S'] }
      ]},
      { num:5, title:'Bài 5: Số?',
        hint:'Giúp bạn nhỏ đến được chỗ món quà nhé! 🎁 Chạm ô tròn rồi chọn số.',
        type:'chain', icon:'🎁',
        nodes:[{v:1},{op:3,ans:4},{op:2,ans:6},{op:-1,ans:5},{op:3,ans:8},
               {op:2,v:10},{op:-1,ans:9},{op:-3,ans:6},{op:0,ans:6},
               {op:1,ans:7},{op:-4,ans:3},{op:6,ans:9},{op:-1,ans:8},
               {op:-7,ans:1},{op:-1,ans:0}] },
      { num:6, title:'Bài 6: Viết phép tính phù hợp với hình.',
        hint:'Chạm vào từng ô rồi chọn số hoặc dấu để viết phép tính.',
        type:'equation', items:[
        { picture:'hedgehog', label:'4 con nhím và 3 con cáo',
          accepts:[[4,'+',3,7],[3,'+',4,7]] },
        { picture:'melon', label:'3 miếng dưa hấu còn nguyên và 3 vỏ dưa đã ăn',
          accepts:[[6,'−',3,3],[3,'+',3,6]] }
      ]},
      { num:7, title:'Bài 7: Điền dấu + ; − thích hợp vào ô trống.',
        hint:'Chạm vào ô trống rồi chọn dấu cộng hoặc dấu trừ.',
        type:'opsign', items:[
        { tokens:[3,null,2,null,4,'=',9], answers:['+','+'] },
        { tokens:[5,null,2,null,3,'=',4], answers:['+','−'] },
        { tokens:[6,null,2,null,3,'=',1], answers:['−','−'] },
        { tokens:[9,null,3,null,2,'=',8], answers:['−','+'] }
      ]},
      { num:8, title:'Bài 8: Hình dưới đây có:',
        hint:'Đếm thật kỹ rồi điền số vào ô trống nhé!',
        type:'fill', picture:'countShapes1', items:[
        { before:'', after:'hình vuông.', answers:[3] },
        { before:'', after:'hình chữ nhật.', answers:[2,3] },
        { before:'', after:'hình tam giác.', answers:[2] },
        { before:'', after:'khối lập phương.', answers:[7] }
      ]}
    ]},
    2: { audio:'audio/de2-trang2/', sections:[
      { num:3, title:'Bài 3: Điền số thích hợp vào chỗ trống. 🚂',
        hint:'Đoàn tàu chở các số đếm cách nhau 2. Chạm vào ô trống rồi chọn số.',
        type:'fill', items:[
        { before:'🚂 1 · 3 · 5 ·', after:'· 9', answers:[7] },
        { before:'🚂 0 · 2 ·', after:'· 6 · 8', answers:[4] }
      ]},
      { num:4, title:'Bài 4: Hãy lập các phép tính đúng từ các số và dấu phép tính sau: 4, 5, 9, +, −',
        hint:'Lập đủ 4 phép tính đúng, thứ tự nào cũng được. Chạm vào từng ô để chọn số hoặc dấu.',
        type:'makeEq', numbers:[4,5,9], rows:4 },
      { num:5, title:'Bài 5: Điền dấu > ; < ; = thích hợp vào ô trống. 🐸',
        hint:'Chạm vào ô trống rồi chọn dấu đúng.',
        type:'fill', kind:'sign', items:[
        { before:'6 + 2', after:'9 − 5', answers:['>'] },
        { before:'5 + 3 + 1', after:'10 − 1', answers:['='] },
        { before:'10 − 3 − 4', after:'7 − 4', answers:['='] },
        { before:'8 − 1', after:'7 − 0', answers:['='] },
        { before:'3 + 2', after:'2 + 2', answers:['>'] },
        { before:'4 + 1', after:'1 + 1 + 3', answers:['='] }
      ]},
      { num:6, title:'Bài 6: Sắp xếp các số sau theo thứ tự:',
        hint:'Chạm các số theo đúng thứ tự nhé. Chạm lại số đã chọn để bỏ ra.',
        type:'sort', items:[
        { label:'a. Từ lớn đến bé: 4; 6; 1; 5; 3', numbers:[4,6,1,5,3], answer:[6,5,4,3,1] },
        { label:'b. Từ bé đến lớn: 7; 2; 4; 5; 0', numbers:[7,2,4,5,0], answer:[0,2,4,5,7] },
        { label:'c. Từ lớn đến bé: 9; 5; 3; 8; 6', numbers:[9,5,3,8,6], answer:[9,8,6,5,3] },
        { label:'d. Từ bé đến lớn: 1; 5; 3; 7; 4', numbers:[1,5,3,7,4], answer:[1,3,4,5,7] }
      ]},
      { num:7, title:'Bài 7: Viết phép tính thích hợp.',
        hint:'Chạm vào từng ô rồi chọn số hoặc dấu để viết phép tính.',
        type:'equation', items:[
        { label:'Nam có 8 bút chì, Nam tặng bạn 2 bút chì. Nam còn lại mấy bút chì? ✏️',
          accepts:[[8,'−',2,6]] },
        { label:'Lan gấp 3 ngôi sao, Mai gấp 5 ngôi sao. Cả hai bạn gấp mấy ngôi sao? ⭐',
          accepts:[[3,'+',5,8],[5,'+',3,8]] }
      ]},
      { num:8, title:'Bài 8: Số?',
        hint:'Trong mỗi tháp, số ở trên bằng hai số ở dưới cộng lại. Chạm ô trống rồi chọn số.',
        type:'tower', towers:[
        { bottom:[3,1,5], order:['midL','midR','top'], answers:[4,6,10] },
        { bottom:[2,3,1], order:['midL','midR','top'], answers:[5,4,9] },
        { bottom:[2,null,3], mid:[4,null], order:['botM','midR','top'], answers:[2,5,9] },
        { bottom:[null,1,null], mid:[3,null], top:7, order:['midR','botL','botR'], answers:[4,2,3] }
      ]}
    ]},
    3: { audio:'audio/de3-trang2/', sections:[
      { num:3, title:'Bài 3: Điền số thích hợp vào chỗ trống. 🍄',
        hint:'Chạm vào ô trống rồi chọn số đúng.',
        type:'fill', items:[
        { before:'3 =', after:'− 3', answers:[6] },
        { before:'4 −', after:'= 0', answers:[4] },
        { before:'', after:'+ 1 = 8 − 5', answers:[2] },
        { before:'5 + 5 = 10 −', after:'', answers:[0] }
      ]},
      { num:4, title:'Bài 4: Sắp xếp các số 3; 7; 8; 5; 1 theo thứ tự:',
        hint:'Chạm các số theo đúng thứ tự nhé. Chạm lại số đã chọn để bỏ ra.',
        type:'sort', items:[
        { label:'a. Từ bé đến lớn', numbers:[3,7,8,5,1], answer:[1,3,5,7,8] },
        { label:'b. Từ lớn đến bé', numbers:[3,7,8,5,1], answer:[8,7,5,3,1] }
      ]},
      { num:5, title:'Bài 5: Điền dấu > ; < ; = thích hợp vào chỗ chấm.',
        hint:'Chạm vào ô trống rồi chọn dấu đúng.',
        type:'fill', kind:'sign', items:[
        { before:'4 + 5', after:'8', answers:['>'] },
        { before:'7 − 4', after:'8 − 4', answers:['<'] },
        { before:'5 + 3 − 2', after:'8 − 0 − 2', answers:['='] },
        { before:'10', after:'7 + 2', answers:['>'] },
        { before:'3 + 6', after:'6 + 3', answers:['='] },
        { before:'10 − 1 − 3', after:'9 − 1 − 1', answers:['<'] }
      ]},
      { num:6, title:'Bài 6: Số?',
        hint:'Đi theo chuỗi quả dâu rồi chuỗi củ cà rốt nhé! 🍓🥕',
        type:'chains', chains:[
        { icon:'🍓', nodes:[{v:10},{op:-3,ans:7},{op:-5,ans:2},{op:2,ans:4},{op:0,ans:4},{op:4,ans:8}] },
        { icon:'🥕', nodes:[{ans:1},{op:8,ans:9},{op:-3,ans:6},{op:-1,ans:5},{op:3,ans:8},{op:2,v:10}] }
      ]},
      { num:7, title:'Bài 7: Viết phép tính thích hợp.',
        hint:'Chạm vào từng ô rồi chọn số hoặc dấu để viết phép tính.',
        type:'equation', items:[
        { picture:'birds', label:'4 con chim đang bay và 4 con chim trên cành',
          accepts:[[4,'+',4,8]] },
        { picture:'pigsPen', label:'3 con lợn trong chuồng và 1 con lợn ở ngoài',
          accepts:[[3,'+',1,4],[1,'+',3,4]] }
      ]},
      { num:8, title:'Bài 8: Số?',
        hint:'Điền số vào ô trống sao cho hàng ngang và hàng dọc đều đúng.',
        type:'cross', crosses:[
        { rows:[
          [null,'',null],
          ['+','', '−'],
          [7,'+',1,'−',null,'=',5],
          ['=','', '='],
          [8,'',3]
        ], answers:[7,6,3] }
      ]},
      { num:9, title:'Bài 9: Hình dưới đây có:',
        hint:'Đếm thật kỹ, cả những hình ghép từ hình nhỏ nhé!',
        type:'fill', picture:'trapezoid', items:[
        { before:'', after:'hình tam giác.', answers:[5] },
        { before:'', after:'hình vuông.', answers:[0] }
      ]}
    ]},
    4: { audio:'audio/de4-trang2/', sections:[
      { num:3, title:'Bài 3: Điền số thích hợp vào ô trống.',
        hint:'Chạm vào ô trống rồi chọn số đúng.',
        type:'fill', items:[
        { before:'8 −', after:'= 4', answers:[4] },
        { before:'9 −', after:'= 6', answers:[3] },
        { before:'6 +', after:'= 5 + 5', answers:[4] },
        { before:'1 +', after:'= 9 − 3', answers:[5] },
        { before:'1 + 8 =', after:'+ 2', answers:[7] },
        { before:'2 + 8 =', after:'+ 6', answers:[4] }
      ]},
      { num:4, title:'Bài 4: Hãy lập các phép tính đúng từ các số và dấu phép tính sau: 1, 6, 7, +, −',
        hint:'Lập đủ 4 phép tính đúng, thứ tự nào cũng được. Chạm vào từng ô để chọn số hoặc dấu.',
        type:'makeEq', numbers:[1,6,7], rows:4 },
      { num:5, title:'Bài 5: Sắp xếp các số 5; 2; 8; 4; 0 theo thứ tự:',
        hint:'Chạm các số theo đúng thứ tự nhé. Chạm lại số đã chọn để bỏ ra.',
        type:'sort', items:[
        { label:'a. Từ bé đến lớn', numbers:[5,2,8,4,0], answer:[0,2,4,5,8] },
        { label:'b. Từ lớn đến bé', numbers:[5,2,8,4,0], answer:[8,5,4,2,0] }
      ]},
      { num:6, title:'Bài 6: Điền số thích hợp vào ô trống.',
        hint:'Điền số vào ô trống sao cho hàng ngang và hàng dọc đều đúng. 🐝',
        type:'cross', crosses:[
        { rows:[
          [null,'',null],
          ['+','', '−'],
          [6,'+',3,'−',null,'=',5],
          ['=','', '='],
          [7,'',2]
        ], answers:[4,6,4] },
        { rows:[
          [null,'',null],
          ['+','', '−'],
          [4,'+',2,'−',null,'=',3],
          ['=','', '='],
          [9,'',5]
        ], answers:[7,8,3] }
      ]},
      { num:7, title:'Bài 7: Viết phép tính thích hợp.',
        hint:'Chạm vào từng ô rồi chọn số hoặc dấu để viết phép tính.',
        type:'equation', items:[
        { label:'Có 4 cây cam, trồng thêm 3 cây cam. Có tất cả mấy cây cam? 🍊',
          accepts:[[4,'+',3,7],[3,'+',4,7]] },
        { picture:'appleTree', label:'Cây táo có 5 quả trên cây và 1 quả dưới gốc',
          accepts:[[5,'+',1,6],[1,'+',5,6]] }
      ]},
      { num:8, title:'Bài 8: Số?',
        hint:'Đọc kỹ đề rồi điền số còn thiếu nhé! 🐔',
        type:'fill', wide:true, items:[
        { before:'Con gà mái nhà Hà đẻ được 10 quả trứng. Ngày đầu nhà Hà ăn 3 quả trứng, ngày thứ hai nhà Hà ăn 4 quả trứng. Vậy nhà Hà còn lại',
          after:'quả trứng.', answers:[3] }
      ]}
    ]},
    5: { audio:'audio/de5-trang2/', sections:[
      { num:3, title:'Bài 3: Điền số thích hợp vào chỗ trống.',
        hint:'Có ý có nhiều số điền được, bé chọn một số đúng là được nhé!',
        type:'fill', items:[
        { before:'6 + 0 > 5 +', after:'', answers:[0] },
        { before:'8 − 5 < 6 −', after:'', answers:[0,1,2] },
        { before:'3 + 3 > 2 +', after:'', answers:[0,1,2,3] },
        { before:'1 +', after:'< 5 − 3', answers:[0] },
        { before:'7 − 6 < 2 −', after:'', answers:[0] },
        { before:'', after:'− 4 > 6 − 4', answers:[7,8,9,10] }
      ]},
      { num:4, title:'Bài 4: Tô màu vào ngôi sao đứng trước những phép tính đúng. ⭐',
        hint:'Chạm ngôi sao để tô màu phép tính đúng. Phép tính sai thì đừng tô nhé!',
        type:'stars', items:[
        { expr:'4 + 2 + 1 = 7', answer:true },
        { expr:'8 − 3 − 1 = 5', answer:false },
        { expr:'10 − 2 + 1 = 9', answer:true },
        { expr:'4 + 1 + 0 = 5', answer:true },
        { expr:'9 − 3 − 2 = 4', answer:true },
        { expr:'2 + 5 − 3 = 2', answer:false }
      ]},
      { num:5, title:'Bài 5: Sắp xếp các số sau theo thứ tự: 🚂',
        hint:'Chạm các số theo đúng thứ tự nhé. Chạm lại số đã chọn để bỏ ra.',
        type:'sort', items:[
        { label:'a. Từ lớn đến bé: 3; 9; 1; 6; 8', numbers:[3,9,1,6,8], answer:[9,8,6,3,1] },
        { label:'b. Từ bé đến lớn: 0; 5; 2; 4; 7', numbers:[0,5,2,4,7], answer:[0,2,4,5,7] }
      ]},
      { num:6, title:'Bài 6: Nối số thích hợp vào ô trống.',
        hint:'Các số cho sẵn là 6, 7, 8, 9. Chạm ô trống rồi chọn số đúng. 🐵',
        type:'fill', kind:'picknum', options:[6,7,8,9], items:[
        { before:'3 + 5 >', after:'', answers:[6,7] },
        { before:'4 + 2 + 1 <', after:'', answers:[8,9] },
        { before:'10 − 1 − 1 =', after:'', answers:[8] }
      ]},
      { num:7, title:'Bài 7: Viết phép tính thích hợp.',
        hint:'Chạm vào từng ô rồi chọn số hoặc dấu để viết phép tính.',
        type:'equation', items:[
        { picture:'bananas', label:'4 quả chuối nguyên và 4 quả chuối đã bóc vỏ',
          accepts:[[4,'+',4,8]] },
        { picture:'oranges', label:'7 quả cam và 2 quả dâu',
          accepts:[[7,'+',2,9],[2,'+',7,9]] }
      ]},
      { num:8, title:'Bài 8: Điền số thích hợp vào ô trống sao cho các số ở 3 ô liên tiếp cộng với nhau bằng 7.',
        hint:'Chạm vào ô trống rồi chọn số. Ba ô kề nhau bất kỳ cộng lại đều bằng 7 nhé! 🦉',
        type:'sequence', given:{0:1, 2:2}, length:11,
        answers:[4,1,4,2,1,4,2,1,4] }
    ]}
  };
  Object.keys(TRANG2).forEach(function(k){ EXAMS[k].trang2 = TRANG2[k]; });

  function sectionCount(sec){
    if (sec.type === 'chain' || sec.nodes) return sec.nodes ? sec.nodes.filter(function(n){ return n.ans !== undefined; }).length : sec.answers.length;
    if (sec.type === 'chains') return sec.chains.reduce(function(s,c){ return s + sectionCount(c); }, 0);
    if (sec.type === 'match') return sec.cars.length;
    if (sec.type === 'matchExpr') return sec.left.length;
    if (sec.type === 'makeEq') return sec.rows;
    if (sec.type === 'tower') return sec.towers.reduce(function(s,t){ return s + t.answers.length; }, 0);
    if (sec.type === 'cross') return sec.crosses.reduce(function(s,c){ return s + c.answers.length; }, 0);
    if (sec.type === 'sequence') return sec.answers.length;
    if (sec.type === 'matchText') return sec.left.length;
    if (sec.type === 'words') return sec.items.reduce(function(sum, it){
      return sum + (it.countAnswers ? it.answers.length : 1);
    }, 0);
    if (sec.type === 'mcqList') return sec.questions.length;
    if (sec.type === 'opsign') return sec.items.reduce(function(s,i){ return s + i.answers.length; }, 0);
    return sec.items.length;
  }

  function examTotal(ex, page){
    if (page === 2){
      return ex.trang2.sections.reduce(function(sum, sec){
        return sum + sectionCount(sec);
      }, 0);
    }
    if (ex.trang1) return ex.trang1.sections.reduce(function(sum, sec){
      return sum + sectionCount(sec);
    }, 0);
    return ex.mcq.length + sectionCount(ex.bai1) + sectionCount(ex.bai2);
  }

  /* Cho script kiểm chứng chạy bằng Node (không ảnh hưởng trình duyệt) */
  if (typeof module !== 'undefined' && module.exports){
    module.exports = { EXAMS: EXAMS, TRANG2: TRANG2, examTotal: examTotal, sectionCount: sectionCount };
    return;
  }

  var LETTERS = ['A','B','C','D'];
  var EXAM_ICONS = { 1:'🍎', 2:'🐸', 3:'🚗', 4:'🍿', 5:'⭐',
    6:'🐜', 7:'🍊', 8:'🐶', 9:'🐰', 10:'🌧️' };
  function examSubject(n){ return EXAMS[n].subject || 'Toán'; }
  function examShortTitle(n){
    return EXAMS[n].shortTitle || ('Toán – Số ' + n);
  }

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
  var currentPage = 1;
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
      if (!raw) return { lastExam: null, lastPage: 1, exams: {} };
      var data = JSON.parse(raw);
      if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('bad');
      if (!data.exams || typeof data.exams !== 'object' || Array.isArray(data.exams)) data.exams = {};
      if (!EXAMS[data.lastExam]) data.lastExam = null;
      if (data.lastPage !== 2) data.lastPage = 1;
      return data;
    } catch (e) {
      return { lastExam: null, lastPage: 1, exams: {} };
    }
  }
  function saveStore(store){
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); }
    catch (e) { /* trình duyệt chặn lưu: trang vẫn chạy, chỉ không nhớ bài */ }
  }
  /* Bản cũ lưu exams[n] = {picks,...} cho Trang 1; bản mới exams[n].trang1/trang2.
     Đọc được cả hai để bài Trang 1 đã lưu không bị mất khi nâng cấp. */
  function pageRecord(store, n, page){
    var rec = store.exams[String(n)];
    if (!rec || typeof rec !== 'object') return null;
    if (Array.isArray(rec.picks)) return page === 1 ? rec : null;
    var r = rec['trang' + page];
    return (r && typeof r === 'object') ? r : null;
  }
  function savedExam(n, page){
    page = page || 1;
    var rec = pageRecord(loadStore(), n, page);
    if (!rec || !Array.isArray(rec.picks)) return null;
    if (rec.picks.length !== examTotal(EXAMS[n], page)) return null;
    return rec;
  }
  function examStatus(n, page){
    page = page || 1;
    var rec = savedExam(n, page);
    var t = examTotal(EXAMS[n], page);
    if (!rec) return { done: 0, total: t, graded: false, score: null };
    var done = typeof rec.done === 'number' ? rec.done
      : rec.picks.filter(function(v){ return v !== null && v !== undefined; }).length;
    return { done: done, total: t, graded: !!rec.graded,
             score: typeof rec.score === 'number' ? rec.score : null };
  }
  function saveProgress(){
    if (restoring || !currentExam) return;
    var store = loadStore();
    store.lastExam = currentExam;
    store.lastPage = currentPage;
    var old = store.exams[String(currentExam)];
    var rec = { trang1: pageRecord(store, currentExam, 1),
                trang2: pageRecord(store, currentExam, 2) };
    rec['trang' + currentPage] = {
      picks: controllers.map(function(c){ return c.get(); }),
      graded: graded,
      done: doneCount(),
      score: graded ? controllers.filter(function(c){ return c.correct(); }).length : null,
      updatedAt: Date.now()
    };
    store.exams[String(currentExam)] = rec;
    saveStore(store);
    refreshMenuProgress();
  }
  function clearProgress(n, page){
    var store = loadStore();
    var rec = { trang1: pageRecord(store, n, 1), trang2: pageRecord(store, n, 2) };
    rec['trang' + (page || 1)] = null;
    store.exams[String(n)] = rec;
    saveStore(store);
    refreshMenuProgress();
  }
  function touchLastExam(n, page){
    var store = loadStore();
    store.lastExam = n;
    store.lastPage = page === 2 ? 2 : 1;
    saveStore(store);
  }

  function total(){ return examTotal(EXAMS[currentExam], currentPage); }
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

  function openPad(kind, setValue, anchorEl, options){
    document.querySelectorAll('.blank.active,.node.active').forEach(function(b){
      b.classList.remove('active');
    });
    activePad = { set: setValue, el: anchorEl };
    anchorEl.classList.add('active');
    padKeys.innerHTML = '';
    if (kind === 'op' || kind === 'ds' || kind === 'picknum' || kind === 'pick'){
      var keys = kind === 'op' ? ['+', '−'] : kind === 'ds' ? ['Đ', 'S'] : options;
      padTitle.textContent = kind === 'op' ? 'Bé chọn dấu cộng hoặc dấu trừ nhé! ➕➖'
        : kind === 'ds' ? 'Đúng chọn Đ, sai chọn S nhé! 👍'
        : kind === 'pick' ? 'Bé chọn đáp án đúng nhé! ✏️'
        : 'Bé chọn số đúng nhé! 🔢';
      padKeys.className = 'pad-keys signs';
      keys.forEach(function(v){
        var k = el('button', 'key', String(v));
        k.type = 'button';
        k.addEventListener('click', function(){ setValue(v); closePad(); });
        padKeys.appendChild(k);
      });
    } else if (kind === 'sign'){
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

  /* ---------------- Bài đọc Tiếng Việt ---------------- */
  function renderReading(ex){
    var wrap = document.getElementById('readingWrap');
    wrap.innerHTML = '';
    var card = el('section', 'q reading-card');
    var top = el('div', 'q-top');
    top.appendChild(el('div', 'q-num', '📖'));
    top.appendChild(el('div', 'q-text', 'I. Đọc thành tiếng'));
    var listen = el('button', 'listen');
    listen.type = 'button';
    wireListen(listen, 'bai-doc');
    listen.querySelector('.listen-label').textContent = 'Nghe cô đọc';
    top.appendChild(listen);
    card.appendChild(top);
    card.appendChild(el('h3', 'reading-title', ex.reading.title));
    ex.reading.paragraphs.forEach(function(para){
      card.appendChild(el('p', 'reading-text', para));
    });
    if (ex.reading.source)
      card.appendChild(el('p', 'reading-source', ex.reading.source));
    card.appendChild(el('p', 'reading-note',
      '🌟 Bé đọc to bài này cho ba mẹ nghe nhé! Phần đọc thành tiếng không chấm điểm, bé trả lời các câu hỏi bên dưới.'));
    wrap.appendChild(card);
  }

  /* ---------------- Render trắc nghiệm ---------------- */
  function renderMCQ(ex){ renderMCQInto({ questions: ex.mcq },
      document.getElementById('mcqList')); }
  function renderMCQInto(sec, list){
    list.innerHTML = '';
    mcqControllers = [];
    sec.questions.forEach(function(q, qi){
      var pick = null;
      var card = el('section', 'q');
      var top = el('div', 'q-top');
      top.appendChild(el('div', 'q-num', String(qi + 1)));
      top.appendChild(el('div', 'q-text', (q.label || ('Câu ' + (qi + 1))) + ': ' + q.text));
      var listen = el('button', 'listen');
      listen.type = 'button';
      wireListen(listen, q.sound || ('cau' + (qi + 1)));
      top.appendChild(listen);
      card.appendChild(top);
      if (q.picture) card.insertAdjacentHTML('beforeend', pictureHTML(q.picture));

      var opts = el('div', 'opts' + (q.wide ? ' wide' : '') + (q.opts.length === 3 ? ' three' : ''));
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
        correct: function(){ return (Array.isArray(q.answer) ? q.answer : [q.answer]).indexOf(pick) !== -1; },
        show: function(){
          var ok = ctrl.correct();
          card.classList.add(ok ? 'correct' : 'wrong');
          card.querySelectorAll('.opt').forEach(function(o, oi){
            o.disabled = true;
            o.classList.remove('selected');
            if ((Array.isArray(q.answer) ? q.answer : [q.answer]).indexOf(oi) !== -1) o.classList.add('is-answer');
            else if (oi === pick) o.classList.add('is-wrong-pick');
          });
          card.querySelector('.verdict').textContent = ok
            ? '✅ Đúng rồi, giỏi lắm!'
            : (pick === null ? '❌ Bé chưa làm câu này. ' : '❌ Chưa đúng rồi. ')
              + 'Đáp án đúng là ' + (Array.isArray(q.answer) ? q.answer : [q.answer]).map(function(ai){
                  return LETTERS[ai] + '. ' + stripTags(q.opts[ai]);
                }).join(' hoặc ');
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
    if (sec.picture) card.insertAdjacentHTML('beforeend', sectionPictureHTML(sec.picture));
    var grid = el('div', 'grid' + (sec.wide ? ' one-col' : '') + (sec.textEq ? ' text-eq' : ''));
    card.appendChild(grid);
    sec.items.forEach(function(item){
      var pick = null;
      var box = el('div', 'item');
      var eq = el('div', 'eq');
      if (item.before) eq.appendChild(el('span', null, sec.textEq ? item.before : item.before.replace(/ /g, '&nbsp;')));
      var blank = el('button', 'blank' + (sec.kind === 'pick' ? ' blank-text' : ''), '?');
      blank.type = 'button';
      blank.setAttribute('aria-label', 'Ô trống, chạm để chọn đáp án');
      eq.appendChild(blank);
      if (item.after) eq.appendChild(el('span', null, sec.textEq ? item.after : item.after.replace(/ /g, '&nbsp;')));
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
        openPad(sec.kind || 'num', setValue, blank, item.options || sec.options);
      });
      controllers.push({
        get: function(){ return pick; },
        set: function(v){
          var ok = sec.kind === 'sign' ? ['>', '<', '='].indexOf(v) !== -1
            : sec.kind === 'ds' ? ['Đ', 'S'].indexOf(v) !== -1
            : sec.kind === 'picknum' ? sec.options.indexOf(v) !== -1
            : sec.kind === 'pick' ? (item.options || sec.options).indexOf(v) !== -1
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
    var nodes = sec.nodes || (function(){
      var arr = [];
      if (sec.start !== null && sec.start !== undefined) arr.push({ v: sec.start });
      sec.answers.forEach(function(ans, i){
        arr.push({ op: sec.ops[i], ans: ans });
      });
      if (sec.end !== null && sec.end !== undefined){
        arr.push({ op: sec.ops[sec.answers.length], v: sec.end });
      }
      return arr;
    })();
    var answers = nodes.filter(function(n){ return n.ans !== undefined; })
      .map(function(n){ return n.ans; });
    var picks = answers.map(function(){ return null; });
    function opLabel(op){ return (op > 0 ? '+' + op : op < 0 ? '−' + Math.abs(op) : '+0'); }
    if (sec.icon) wrap.appendChild(el('span', 'chain-icon', sec.icon));
    var ai = 0;
    nodes.forEach(function(n, ni){
      if (ni > 0 && n.op !== undefined){
        wrap.appendChild(el('span', 'op', opLabel(n.op) + '<span class="arrow">→</span>'));
      }
      if (n.ans === undefined){
        wrap.appendChild(el('div', 'node fixed', String(n.v)));
        return;
      }
      (function(i, ans){
        var node = el('button', 'node blank-node', '?');
        node.type = 'button';
        node.setAttribute('aria-label', 'Ô trống ' + (i + 1) + ', chạm để chọn số');
        wrap.appendChild(node);
        function paint(){
          node.textContent = picks[i] === null ? '?' : String(picks[i]);
          node.classList.toggle('filled', picks[i] !== null);
        }
        node.addEventListener('click', function(){
          if (graded) return;
          openPad('num', function(v){
            picks[i] = v; paint(); updateProgress(); saveProgress();
          }, node);
        });
        controllers.push({
          get: function(){ return picks[i]; },
          set: function(v){
            picks[i] = (typeof v === 'number' && v >= 0 && v <= 10) ? v : null;
            paint();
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
      })(ai, n.ans);
      ai++;
    });
    var note = el('div', 'fix');
    note.style.display = 'none';
    wrap.appendChild(note);
    var last = controllers[controllers.length - 1];
    var lastShow = last.show;
    last.show = function(){
      lastShow();
      var allOk = answers.every(function(a, i){ return picks[i] === a; });
      note.style.display = 'block';
      note.className = allOk ? 'tick' : 'fix';
      note.style.cssText = 'display:block;flex-basis:100%;text-align:center;'
        + 'font-size:1.15rem;font-weight:900;margin-top:8px;color:'
        + (allOk ? 'var(--green-dark)' : 'var(--red)');
      note.textContent = allOk
        ? '✅ Cả chuỗi đúng hết, giỏi lắm!'
        : '❌ Các số còn thiếu đúng là: ' + answers.join(' → ');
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


  /* ---------------- Hình Trang 2 (vẽ lại, đếm rõ) ---------------- */
  function cubes7SVG(){
    return '<svg class="cubes-svg" viewBox="0 0 340 230" role="img" aria-label="Hình xếp 7 khối lập phương">'
      + cube(196, 96, 56, '#e5484d', '#ff8a8e', '#c22f34')
      + cube(28, 140, 64, '#ffd93d', '#ffe98a', '#e6b800')
      + cube(28, 76, 64, '#e5484d', '#ff8a8e', '#c22f34')
      + cube(28, 12, 64, '#35c26e', '#6fdc97', '#1f9d55')
      + cube(92, 140, 64, '#e5484d', '#ff8a8e', '#c22f34')
      + cube(156, 140, 64, '#ffd93d', '#ffe98a', '#e6b800')
      + cube(220, 140, 64, '#2b8fd9', '#5db3ec', '#1c6fae')
      + '</svg>';
  }
  function countShapesSVG(){
    return '<div class="count-pictures">'
      + '<svg class="shape-svg" viewBox="0 0 200 200" role="img" aria-label="Hình vuông lớn chia thành hai ô bên trái và một hình tam giác bên phải">'
      + '<g fill="none" stroke="currentColor" stroke-width="4">'
      + '<rect x="10" y="10" width="180" height="180"/>'
      + '<line x1="100" y1="10" x2="100" y2="190"/>'
      + '<line x1="10" y1="100" x2="100" y2="100"/>'
      + '<line x1="100" y1="10" x2="190" y2="190"/>'
      + '</g></svg>'
      + cubes7SVG() + '</div>';
  }
  function trapezoidSVG(){
    return '<svg class="shape-svg wide" viewBox="0 0 320 190" role="img" aria-label="Hình thang có các đoạn thẳng chia thành nhiều hình tam giác">'
      + '<g fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round">'
      + '<polygon points="20,15 300,15 275,175 45,175"/>'
      + '<line x1="45" y1="175" x2="105" y2="15"/>'
      + '<line x1="45" y1="175" x2="215" y2="15"/>'
      + '<line x1="215" y1="15" x2="275" y2="175"/>'
      + '</g></svg>';
  }
  function emojiPicture(kind){
    var map = {
      hedgehog: ['🦔🦔🦔🦔 &nbsp;·&nbsp; 🦊🦊🦊', '4 con nhím và 3 con cáo'],
      melon: ['🍉🍉🍉 &nbsp;·&nbsp; <span class="rind">🍉🍉🍉</span>', '3 miếng dưa hấu còn nguyên và 3 vỏ dưa đã ăn'],
      birds: ['🐦🐦🐦🐦<br>🌿🐤🐤🐤🐤', '4 con chim đang bay và 4 con chim trên cành'],
      pigsPen: ['🐷🐷🐷 &nbsp;|&nbsp; 🐷', '3 con lợn trong chuồng và 1 con lợn ở ngoài'],
      appleTree: ['🌳<br>🍎🍎🍎🍎🍎 &nbsp;·&nbsp; 🍎', '5 quả táo trên cây và 1 quả dưới gốc'],
      bananas: ['🍌🍌🍌🍌<br><span class="peeled">🍌🍌🍌🍌</span>', '4 quả chuối nguyên và 4 quả chuối đã bóc vỏ'],
      oranges: ['🍊🍊🍊🍊<br>🍊🍊🍊🍓🍓', '7 quả cam và 2 quả dâu']
    };
    var m = map[kind];
    if (!m) return '';
    return '<div class="picture-box emoji-pic" role="img" aria-label="' + m[1] + '">'
      + '<div class="emoji-row">' + m[0] + '</div>'
      + '<div class="pig-label">' + m[1] + '</div></div>';
  }
  function sectionPictureHTML(kind){
    if (kind === 'countShapes1') return countShapesSVG();
    if (kind === 'trapezoid') return '<div class="picture-box">' + trapezoidSVG() + '</div>';
    return emojiPicture(kind);
  }

  /* ---------------- Render Trang 2 ---------------- */
  function blankBtn(label){
    var b = el('button', 'blank', '?');
    b.type = 'button';
    b.setAttribute('aria-label', label || 'Ô trống, chạm để chọn đáp án');
    return b;
  }
  function fillController(box, blank, answers, kind, options){
    var pick = null;
    function valid(v){
      if (kind === 'sign') return ['>', '<', '='].indexOf(v) !== -1;
      if (kind === 'op') return ['+', '−'].indexOf(v) !== -1;
      if (kind === 'ds') return ['Đ', 'S'].indexOf(v) !== -1;
      if (kind === 'picknum') return options.indexOf(v) !== -1;
      return typeof v === 'number' && v >= 0 && v <= 10;
    }
    function paint(){
      blank.textContent = pick === null ? '?' : String(pick);
      blank.classList.toggle('filled', pick !== null);
    }
    blank.addEventListener('click', function(){
      if (graded) return;
      openPad(kind || 'num', function(v){
        pick = v; paint(); updateProgress(); saveProgress();
      }, blank, options);
    });
    var ctrl = {
      get: function(){ return pick; },
      set: function(v){ pick = valid(v) ? v : null; paint(); },
      done: function(){ return pick !== null; },
      correct: function(){ return answers.indexOf(pick) !== -1; },
      show: function(){
        var ok = ctrl.correct();
        if (box) box.classList.add(ok ? 'correct' : 'wrong');
        blank.disabled = true;
        blank.classList.remove('filled', 'active');
        blank.classList.add(ok ? 'good' : 'bad');
        if (pick === null) blank.textContent = '?';
        if (box && !ok){
          var fix = box.querySelector('.fix');
          if (fix) fix.textContent = (pick === null ? '❌ Bé chưa điền. ' : '❌ Chưa đúng. ')
            + 'Đáp án đúng: ' + answerText(answers);
        }
      },
      reset: function(){
        pick = null;
        if (box) box.classList.remove('correct', 'wrong');
        blank.disabled = false;
        blank.classList.remove('filled', 'good', 'bad', 'active');
        blank.textContent = '?';
      }
    };
    controllers.push(ctrl);
    return ctrl;
  }

  function renderMatchExpr(sec, card){
    var hint = el('p', 'match-hint', sec.hintLeft || 'Bé chạm vào một phép tính ở hàng trên nhé! 🐝');
    card.appendChild(hint);
    var leftWrap = el('div', 'match-row');
    var rightWrap = el('div', 'match-row');
    card.appendChild(leftWrap);
    card.appendChild(rightWrap);
    var picks = sec.left.map(function(){ return null; });
    var selected = null;
    var leftEls = [], rightEls = [];
    function refresh(){
      leftEls.forEach(function(e2, i){
        e2.classList.toggle('selected', selected === i);
        e2.classList.toggle('used', picks[i] !== null);
        e2.querySelector('.match-pick').textContent = picks[i] === null
          ? '' : '→ ' + sec.right[picks[i]];
      });
      rightEls.forEach(function(e2, i){
        e2.classList.toggle('used', picks.indexOf(i) !== -1);
      });
      hint.textContent = selected === null
        ? 'Bé chạm vào một phép tính ở hàng trên nhé! 🐝'
        : (sec.hintRight || 'Giờ bé chạm phép tính ở hàng dưới có kết quả giống nhau nhé! 🌸');
    }
    sec.left.forEach(function(text, i){
      var b = el('button', 'match-item',
        '<span class="match-eq">' + (sec.leftIcon || '🐝 ') + text + '</span><span class="match-pick"></span>'
        + '<span class="tick">✅ Đúng rồi!</span><span class="fix"></span>');
      b.type = 'button';
      b.addEventListener('click', function(){
        if (graded) return;
        selected = selected === i ? null : i;
        refresh();
      });
      leftWrap.appendChild(b);
      leftEls.push(b);
      controllers.push({
        get: function(){ return picks[i]; },
        set: function(v){
          picks[i] = (typeof v === 'number' && v >= 0 && v < sec.right.length) ? v : null;
          refresh();
        },
        done: function(){ return picks[i] !== null; },
        correct: function(){ return (Array.isArray(sec.answers[i]) ? sec.answers[i] : [sec.answers[i]]).indexOf(picks[i]) !== -1; },
        show: function(){
          var ok = (Array.isArray(sec.answers[i]) ? sec.answers[i] : [sec.answers[i]]).indexOf(picks[i]) !== -1;
          b.classList.remove('selected');
          b.classList.add(ok ? 'correct' : 'wrong');
          if (!ok) b.querySelector('.fix').textContent =
            (picks[i] === null ? '❌ Bé chưa nối. ' : '❌ Chưa đúng. ')
            + text + ' nối với ' + (Array.isArray(sec.answers[i]) ? sec.answers[i] : [sec.answers[i]]).map(function(ai){ return sec.right[ai]; }).join(' hoặc ');
        },
        reset: function(){
          picks[i] = null; selected = null;
          b.classList.remove('correct', 'wrong', 'selected');
          refresh();
        }
      });
    });
    sec.right.forEach(function(text, i){
      var b = el('button', 'match-item right', (sec.rightIcon || '🌸 ') + text);
      b.type = 'button';
      b.addEventListener('click', function(){
        if (graded || selected === null) return;
        var other = picks.indexOf(i);
        if (other !== -1 && other !== selected) picks[other] = null;
        picks[selected] = picks[selected] === i ? null : i;
        selected = null;
        refresh(); updateProgress(); saveProgress();
      });
      rightWrap.appendChild(b);
      rightEls.push(b);
    });
    refresh();
  }

  function equationRow(accepts, labelHTML){
    var box = el('div', 'item eq-item');
    if (labelHTML) box.appendChild(el('div', 'eq-label', labelHTML));
    var eq = el('div', 'eq');
    box.appendChild(eq);
    box.appendChild(el('div', 'tick', '✅ Đúng rồi!'));
    box.appendChild(el('div', 'fix'));
    var slots = [null, null, null, null];
    var slotEls = [];
    [0, 1, 2].forEach(function(si){
      var blank = blankBtn('Ô trống, chạm để chọn ' + (si === 1 ? 'dấu' : 'số'));
      eq.appendChild(blank);
      slotEls.push(blank);
      if (si < 2) eq.appendChild(el('span', 'eq-sep', si === 0 ? '' : '='));
    });
    var blank4 = blankBtn('Ô trống kết quả, chạm để chọn số');
    eq.appendChild(blank4);
    slotEls.push(blank4);
    function paint(){
      slotEls.forEach(function(b, i){
        b.textContent = slots[i] === null ? '?' : String(slots[i]);
        b.classList.toggle('filled', slots[i] !== null);
      });
    }
    slotEls.forEach(function(blank, si){
      blank.addEventListener('click', function(){
        if (graded) return;
        openPad(si === 1 ? 'op' : 'num', function(v){
          slots[si] = v; paint(); updateProgress(); saveProgress();
        }, blank);
      });
    });
    function isValidEq(s){
      return s.every(function(v){ return v !== null; })
        && accepts.some(function(a){
          return a[0] === s[0] && a[1] === s[1] && a[2] === s[2] && a[3] === s[3];
        });
    }
    return {
      box: box, slots: slots, slotEls: slotEls, paint: paint, isValidEq: isValidEq,
      setSlots: function(v){
        slots = [null, null, null, null];
        if (Array.isArray(v)){
          [0, 2, 3].forEach(function(i){
            if (typeof v[i] === 'number' && v[i] >= 0 && v[i] <= 10) slots[i] = v[i];
          });
          if (v[1] === '+' || v[1] === '−') slots[1] = v[1];
        }
        paint();
      },
      getSlots: function(){ return slots.slice(); },
      showState: function(ok, fixText){
        box.classList.add(ok ? 'correct' : 'wrong');
        slotEls.forEach(function(b){
          b.disabled = true;
          b.classList.remove('filled', 'active');
          b.classList.add(ok ? 'good' : 'bad');
        });
        if (!ok) box.querySelector('.fix').textContent = fixText;
      },
      resetState: function(){
        slots = [null, null, null, null];
        box.classList.remove('correct', 'wrong');
        slotEls.forEach(function(b){
          b.disabled = false;
          b.classList.remove('filled', 'good', 'bad', 'active');
          b.textContent = '?';
        });
      }
    };
  }

  function renderEquation(sec, card){
    var grid = el('div', 'grid');
    card.appendChild(grid);
    sec.items.forEach(function(item){
      var label = (item.picture ? sectionPictureHTML(item.picture) : '')
        + (item.label ? '<div class="eq-caption">' + item.label + '</div>' : '');
      var row = equationRow(item.accepts, label);
      grid.appendChild(row.box);
      controllers.push({
        get: function(){ return row.getSlots(); },
        set: function(v){ row.setSlots(v); },
        done: function(){ return row.getSlots().every(function(v){ return v !== null; }); },
        correct: function(){ return row.isValidEq(row.getSlots()); },
        show: function(){
          var ok = row.isValidEq(row.getSlots());
          var ans = item.accepts.map(function(a){
            return a[0] + ' ' + a[1] + ' ' + a[2] + ' = ' + a[3];
          }).join(' hoặc ');
          row.showState(ok, '❌ Chưa đúng. Phép tính đúng: ' + ans);
        },
        reset: function(){ row.resetState(); }
      });
    });
  }

  function renderMakeEq(sec, card){
    var note = el('p', 'match-hint',
      'Các thẻ: ' + sec.numbers.join(' · ') + ' · + · − &nbsp;—&nbsp; mỗi phép tính dùng đủ 3 số nhé!');
    card.appendChild(note);
    var grid = el('div', 'grid');
    card.appendChild(grid);
    var allAccepts = [];
    sec.numbers.forEach(function(a){
      sec.numbers.forEach(function(b){
        if (a === b) return;
        ['+', '−'].forEach(function(op){
          var c = op === '+' ? a + b : a - b;
          if (sec.numbers.indexOf(c) !== -1 && c !== a && c !== b) allAccepts.push([a, op, b, c]);
        });
      });
    });
    var rows = [];
    for (var r = 0; r < sec.rows; r++){
      (function(ri){
        var row = equationRow(allAccepts, 'Phép tính ' + (ri + 1));
        grid.appendChild(row.box);
        rows.push(row);
        controllers.push({
          get: function(){ return row.getSlots(); },
          set: function(v){ row.setSlots(v); },
          done: function(){ return row.getSlots().every(function(v){ return v !== null; }); },
          correct: function(){
            if (!row.isValidEq(row.getSlots())) return false;
            var key = row.getSlots().join('|');
            for (var j = 0; j < ri; j++){
              if (rows[j].getSlots().join('|') === key) return false;
            }
            return true;
          },
          show: function(){
            var ok = this.correct();
            var ans = allAccepts.map(function(a){
              return a[0] + ' ' + a[1] + ' ' + a[2] + ' = ' + a[3];
            }).join(' · ');
            row.showState(ok, '❌ Chưa đúng hoặc bị trùng. Bốn phép tính đúng là: ' + ans);
          },
          reset: function(){ row.resetState(); }
        });
      })(r);
    }
  }

  function renderOpsign(sec, card){
    var grid = el('div', 'grid');
    card.appendChild(grid);
    sec.items.forEach(function(item){
      var box = el('div', 'item');
      var eq = el('div', 'eq');
      box.appendChild(eq);
      box.appendChild(el('div', 'tick', '✅ Đúng rồi!'));
      box.appendChild(el('div', 'fix'));
      grid.appendChild(box);
      var blankIdx = 0;
      item.tokens.forEach(function(tok){
        if (tok === null){
          var blank = blankBtn('Ô trống, chạm để chọn dấu cộng hoặc trừ');
          eq.appendChild(blank);
          fillController(box, blank, [item.answers[blankIdx]], 'op');
          blankIdx++;
        } else {
          eq.appendChild(el('span', null, String(tok)));
        }
      });
    });
  }

  function renderSort(sec, card){
    sec.items.forEach(function(item){
      var box = el('div', 'item sort-item');
      box.appendChild(el('div', 'eq-label', item.label));
      var slotsWrap = el('div', 'sort-slots');
      var chipsWrap = el('div', 'sort-chips');
      box.appendChild(slotsWrap);
      box.appendChild(chipsWrap);
      box.appendChild(el('div', 'tick', '✅ Đúng rồi!'));
      box.appendChild(el('div', 'fix'));
      card.appendChild(box);
      var picks = [];
      var slotEls = item.answer.map(function(){
        var s = el('div', 'sort-slot', '·');
        slotsWrap.appendChild(s);
        return s;
      });
      var chipEls = {};
      function paint(){
        slotEls.forEach(function(s, i){
          s.textContent = picks[i] === undefined ? '·' : String(picks[i]);
          s.classList.toggle('filled', picks[i] !== undefined);
        });
        item.numbers.forEach(function(n){
          chipEls[n].classList.toggle('used', picks.indexOf(n) !== -1);
          chipEls[n].disabled = graded;
        });
      }
      item.numbers.forEach(function(n){
        var chip = el('button', 'sort-chip', String(n));
        chip.type = 'button';
        chip.setAttribute('aria-label', 'Số ' + n);
        chip.addEventListener('click', function(){
          if (graded) return;
          var at = picks.indexOf(n);
          if (at !== -1) picks.splice(at, 1);
          else if (picks.length < item.answer.length) picks.push(n);
          paint(); updateProgress(); saveProgress();
        });
        chipsWrap.appendChild(chip);
        chipEls[n] = chip;
      });
      controllers.push({
        get: function(){ return picks.slice(); },
        set: function(v){
          picks = [];
          if (Array.isArray(v)){
            v.forEach(function(n){
              if (item.numbers.indexOf(n) !== -1 && picks.indexOf(n) === -1
                  && picks.length < item.answer.length) picks.push(n);
            });
          }
          paint();
        },
        done: function(){ return picks.length === item.answer.length; },
        correct: function(){
          return picks.length === item.answer.length
            && picks.every(function(n, i){ return n === item.answer[i]; });
        },
        show: function(){
          var ok = this.correct();
          box.classList.add(ok ? 'correct' : 'wrong');
          paint();
          if (!ok) box.querySelector('.fix').textContent =
            '❌ Chưa đúng. Thứ tự đúng là: ' + item.answer.join(' → ');
        },
        reset: function(){
          picks = [];
          box.classList.remove('correct', 'wrong');
          paint();
        }
      });
      paint();
    });
  }

  function renderTower(sec, card){
    var wrap = el('div', 'towers');
    card.appendChild(wrap);
    sec.towers.forEach(function(t){
      var box = el('div', 'item tower-item');
      wrap.appendChild(box);
      var cells = {
        top: t.top !== undefined ? t.top : null,
        midL: t.mid ? t.mid[0] : null,
        midR: t.mid ? t.mid[1] : null,
        botL: t.bottom[0], botM: t.bottom[1], botR: t.bottom[2]
      };
      var blankEls = {};
      function cellEl(key){
        if (cells[key] !== null && cells[key] !== undefined){
          return el('div', 'node fixed', String(cells[key]));
        }
        var b = el('button', 'node blank-node', '?');
        b.type = 'button';
        b.setAttribute('aria-label', 'Ô trống trong tháp số, chạm để chọn số');
        blankEls[key] = b;
        return b;
      }
      var topRow = el('div', 'tower-row');
      topRow.appendChild(cellEl('top'));
      var midRow = el('div', 'tower-row');
      midRow.appendChild(cellEl('midL'));
      midRow.appendChild(cellEl('midR'));
      var botRow = el('div', 'tower-row');
      botRow.appendChild(cellEl('botL'));
      botRow.appendChild(cellEl('botM'));
      botRow.appendChild(cellEl('botR'));
      box.appendChild(topRow);
      box.appendChild(midRow);
      box.appendChild(botRow);
      box.appendChild(el('div', 'tick', '✅ Đúng rồi!'));
      box.appendChild(el('div', 'fix'));
      t.order.forEach(function(key, i){
        fillController(box, blankEls[key], [t.answers[i]], 'num');
      });
    });
  }

  function renderCross(sec, card){
    var wrap = el('div', 'crosses');
    card.appendChild(wrap);
    sec.crosses.forEach(function(cross){
      var box = el('div', 'item cross-item');
      var table = el('div', 'cross-grid');
      box.appendChild(table);
      box.appendChild(el('div', 'tick', '✅ Đúng rồi!'));
      box.appendChild(el('div', 'fix'));
      wrap.appendChild(box);
      var blanks = [];
      cross.rows.forEach(function(row){
        var rowEl = el('div', 'cross-row');
        row.forEach(function(cell, ci){
          if (cell === null){
            var b = blankBtn('Ô trống trong ô chữ số, chạm để chọn số');
            b.classList.add('cross-blank');
            rowEl.appendChild(b);
            blanks.push(b);
          } else if (cell === '') {
            rowEl.appendChild(el('span', 'cross-gap', ''));
          } else {
            var cellEl = el('span',
              'cross-cell' + (['+', '−', '='].indexOf(cell) !== -1 ? ' op-cell' : ''),
              String(cell));
            rowEl.appendChild(cellEl);
          }
        });
        table.appendChild(rowEl);
      });
      blanks.forEach(function(b, i){
        fillController(box, b, [cross.answers[i]], 'num');
      });
    });
  }

  function renderStars(sec, card){
    var grid = el('div', 'grid');
    card.appendChild(grid);
    var picks = sec.items.map(function(){ return null; });
    var touched = false;
    sec.items.forEach(function(item, i){
      var box = el('button', 'item star-item',
        '<span class="star">☆</span><span class="star-eq">' + item.expr + '</span>'
        + '<span class="tick">✅ Đúng rồi!</span><span class="fix"></span>');
      box.type = 'button';
      box.setAttribute('aria-pressed', 'false');
      grid.appendChild(box);
      function paint(){
        box.querySelector('.star').textContent = picks[i] ? '⭐' : '☆';
        box.classList.toggle('selected', !!picks[i]);
        box.setAttribute('aria-pressed', picks[i] ? 'true' : 'false');
      }
      box.addEventListener('click', function(){
        if (graded) return;
        touched = true;
        picks[i] = picks[i] ? false : true;
        paint(); updateProgress(); saveProgress();
      });
      controllers.push({
        get: function(){ return picks[i]; },
        set: function(v){
          picks[i] = (v === true || v === false) ? v : null;
          if (picks[i] !== null) touched = true;
          paint();
        },
        done: function(){ return touched; },
        correct: function(){ return !!picks[i] === item.answer; },
        show: function(){
          var ok = !!picks[i] === item.answer;
          box.disabled = true;
          box.classList.add(ok ? 'correct' : 'wrong');
          if (!ok) box.querySelector('.fix').textContent = item.answer
            ? '❌ Phép tính này đúng, bé cần tô sao.'
            : '❌ Phép tính này sai, bé không tô sao.';
        },
        reset: function(){
          picks[i] = null;
          if (picks.every(function(v){ return v === null; })) touched = false;
          box.disabled = false;
          box.classList.remove('correct', 'wrong');
          paint();
        }
      });
      paint();
    });
  }

  function renderSequence(sec, card){
    var wrap = el('div', 'sequence');
    card.appendChild(wrap);
    var blankAt = {};
    var ai = 0;
    for (var i = 0; i < sec.length; i++){
      if (sec.given[i] !== undefined){
        wrap.appendChild(el('div', 'seq-cell fixed', String(sec.given[i])));
      } else {
        var box = el('div', 'seq-box');
        var blank = blankBtn('Ô trống, chạm để chọn số');
        blank.classList.add('seq-blank');
        box.appendChild(blank);
        box.appendChild(el('div', 'fix'));
        wrap.appendChild(box);
        fillController(box, blank, [sec.answers[ai]], 'num');
        ai++;
      }
    }
  }


  /* ---------------- Tiếng Việt: chọn đáp án / chọn tiếng / xếp thẻ từ ---------------- */
  function renderPick(sec, card){
    var grid = el('div', 'grid' + (sec.wide ? ' one-col' : ''));
    card.appendChild(grid);
    sec.items.forEach(function(item){
      var pick = null;
      var box = el('div', 'item pick-item');
      if (item.label) box.appendChild(el('div', 'eq-label', item.label));
      var opts = el('div', 'pick-opts');
      box.appendChild(opts);
      box.appendChild(el('div', 'tick', '✅ Đúng rồi!'));
      box.appendChild(el('div', 'fix'));
      grid.appendChild(box);
      var btns = item.options.map(function(text, oi){
        var b = el('button', 'pick-opt', text);
        b.type = 'button';
        b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', function(){
          if (graded) return;
          pick = pick === oi ? null : oi;
          paint(); updateProgress(); saveProgress();
        });
        opts.appendChild(b);
        return b;
      });
      function paint(){
        btns.forEach(function(b, oi){
          b.classList.toggle('selected', oi === pick);
          b.setAttribute('aria-pressed', oi === pick ? 'true' : 'false');
        });
      }
      function answers(){ return Array.isArray(item.answer) ? item.answer : [item.answer]; }
      controllers.push({
        get: function(){ return pick; },
        set: function(v){
          pick = (typeof v === 'number' && v >= 0 && v < item.options.length) ? v : null;
          paint();
        },
        done: function(){ return pick !== null; },
        correct: function(){ return answers().indexOf(pick) !== -1; },
        show: function(){
          var ok = answers().indexOf(pick) !== -1;
          box.classList.add(ok ? 'correct' : 'wrong');
          btns.forEach(function(b, oi){
            b.disabled = true;
            b.classList.remove('selected');
            if (answers().indexOf(oi) !== -1) b.classList.add('is-answer');
            else if (oi === pick) b.classList.add('is-wrong-pick');
          });
          if (!ok) box.querySelector('.fix').textContent =
            (pick === null ? '❌ Bé chưa chọn. ' : '❌ Chưa đúng. ')
            + 'Đáp án đúng: ' + answers().map(function(ai){ return stripTags(item.options[ai]); }).join(' hoặc ');
        },
        reset: function(){
          pick = null;
          box.classList.remove('correct', 'wrong');
          btns.forEach(function(b){
            b.disabled = false;
            b.classList.remove('selected', 'is-answer', 'is-wrong-pick');
          });
          paint();
        }
      });
    });
  }

  /* Chọn đúng tập hợp tiếng/từ (khoanh từ viết đúng, tìm tiếng chứa vần,
     gạch chân tiếng viết sai): mỗi item một ý, chấm đúng khi chọn đủ và
     không thừa. item: {label, words:[...], answers:[chỉ số đúng]} */
  function renderWords(sec, card){
    sec.items.forEach(function(item){
      var picks = [];
      var box = el('div', 'item words-item');
      if (item.label) box.appendChild(el('div', 'eq-label', item.label));
      var wrap = el('div', 'word-chips');
      box.appendChild(wrap);
      box.appendChild(el('div', 'tick', '✅ Đúng rồi!'));
      box.appendChild(el('div', 'fix'));
      card.appendChild(box);
      var btns = item.words.map(function(word, wi){
        var b = el('button', 'word-chip', word);
        b.type = 'button';
        b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', function(){
          if (graded) return;
          var at = picks.indexOf(wi);
          if (at !== -1) picks.splice(at, 1); else picks.push(wi);
          paint(); updateProgress(); saveProgress();
        });
        wrap.appendChild(b);
        return b;
      });
      function paint(){
        btns.forEach(function(b, wi){
          b.classList.toggle('selected', picks.indexOf(wi) !== -1);
          b.setAttribute('aria-pressed', picks.indexOf(wi) !== -1 ? 'true' : 'false');
        });
      }
      function isCorrect(){
        return picks.length === item.answers.length
          && item.answers.every(function(ai){ return picks.indexOf(ai) !== -1; });
      }
      var slots = item.countAnswers ? item.answers.length : 1;
      for (var slot = 0; slot < slots; slot++)(function(slot){
      controllers.push({
        get: function(){ return picks.slice(); },
        set: function(v){
          picks = [];
          if (Array.isArray(v)) v.forEach(function(wi){
            if (typeof wi === 'number' && wi >= 0 && wi < item.words.length
                && picks.indexOf(wi) === -1) picks.push(wi);
          });
          paint();
        },
        done: function(){ return item.countAnswers ? picks.length > slot : picks.length > 0; },
        correct: function(){
          if (!item.countAnswers) return isCorrect();
          var noWrong = picks.every(function(wi){ return item.answers.indexOf(wi) !== -1; });
          return noWrong && picks.indexOf(item.answers[slot]) !== -1;
        },
        show: function(){
          var ok = isCorrect();
          box.classList.add(ok ? 'correct' : 'wrong');
          btns.forEach(function(b, wi){
            b.disabled = true;
            b.classList.remove('selected');
            if (item.answers.indexOf(wi) !== -1) b.classList.add('is-answer');
            else if (picks.indexOf(wi) !== -1) b.classList.add('is-wrong-pick');
          });
          if (!ok) box.querySelector('.fix').textContent =
            (picks.length === 0 ? '❌ Bé chưa chọn. ' : '❌ Chưa đúng. ')
            + 'Đáp án đúng: ' + item.answers.map(function(ai){ return stripTags(item.words[ai]); }).join(', ');
        },
        reset: function(){
          picks = [];
          box.classList.remove('correct', 'wrong');
          btns.forEach(function(b){
            b.disabled = false;
            b.classList.remove('selected', 'is-answer', 'is-wrong-pick');
          });
          paint();
        }
      });
      })(slot);
    });
  }

  /* Gạch chân tiếng viết sai + chọn cách viết đúng (1 ý/từ):
     item {label, syllables:[...], wrong:chỉ số tiếng sai,
           options:[cách viết đúng...], answer:chỉ số đúng} */
  function renderFixWord(sec, card){
    var grid = el('div', 'grid' + (sec.wide ? ' one-col' : ''));
    card.appendChild(grid);
    sec.items.forEach(function(item){
      var pickWrong = null, pickFix = null;
      var box = el('div', 'item pick-item');
      if (item.label) box.appendChild(el('div', 'eq-label', item.label));
      box.appendChild(el('div', 'fix-step', '1. Chạm vào tiếng viết sai:'));
      var sylWrap = el('div', 'pick-opts');
      box.appendChild(sylWrap);
      box.appendChild(el('div', 'fix-step', '2. Chọn cách viết đúng:'));
      var optWrap = el('div', 'pick-opts');
      box.appendChild(optWrap);
      box.appendChild(el('div', 'tick', '✅ Đúng rồi!'));
      box.appendChild(el('div', 'fix'));
      grid.appendChild(box);
      var sylBtns = item.syllables.map(function(word, wi){
        var b = el('button', 'pick-opt', word);
        b.type = 'button';
        b.addEventListener('click', function(){
          if (graded) return;
          pickWrong = pickWrong === wi ? null : wi;
          paint(); updateProgress(); saveProgress();
        });
        sylWrap.appendChild(b);
        return b;
      });
      var optBtns = item.options.map(function(text, oi){
        var b = el('button', 'pick-opt', text);
        b.type = 'button';
        b.addEventListener('click', function(){
          if (graded) return;
          pickFix = pickFix === oi ? null : oi;
          paint(); updateProgress(); saveProgress();
        });
        optWrap.appendChild(b);
        return b;
      });
      function paint(){
        sylBtns.forEach(function(b, wi){ b.classList.toggle('selected', wi === pickWrong); });
        optBtns.forEach(function(b, oi){ b.classList.toggle('selected', oi === pickFix); });
      }
      function isCorrect(){ return pickWrong === item.wrong && pickFix === item.answer; }
      controllers.push({
        get: function(){ return [pickWrong, pickFix]; },
        set: function(v){
          pickWrong = (Array.isArray(v) && typeof v[0] === 'number'
            && v[0] >= 0 && v[0] < item.syllables.length) ? v[0] : null;
          pickFix = (Array.isArray(v) && typeof v[1] === 'number'
            && v[1] >= 0 && v[1] < item.options.length) ? v[1] : null;
          paint();
        },
        done: function(){ return pickWrong !== null && pickFix !== null; },
        correct: isCorrect,
        show: function(){
          var ok = isCorrect();
          box.classList.add(ok ? 'correct' : 'wrong');
          sylBtns.forEach(function(b, wi){
            b.disabled = true; b.classList.remove('selected');
            if (wi === item.wrong) b.classList.add('is-answer');
            else if (wi === pickWrong) b.classList.add('is-wrong-pick');
          });
          optBtns.forEach(function(b, oi){
            b.disabled = true; b.classList.remove('selected');
            if (oi === item.answer) b.classList.add('is-answer');
            else if (oi === pickFix) b.classList.add('is-wrong-pick');
          });
          if (!ok) box.querySelector('.fix').textContent =
            '❌ Chưa đúng. Tiếng viết sai là “' + stripTags(item.syllables[item.wrong])
            + '”, viết đúng là “' + stripTags(item.options[item.answer]) + '”.';
        },
        reset: function(){
          pickWrong = null; pickFix = null;
          box.classList.remove('correct', 'wrong');
          sylBtns.concat(optBtns).forEach(function(b){
            b.disabled = false;
            b.classList.remove('selected', 'is-answer', 'is-wrong-pick');
          });
          paint();
        }
      });
    });
  }

  /* Xếp thẻ từ thành câu: item {label, chips:[...], answers:[[chỉ số...],...]}
     answers chứa mọi thứ tự câu hợp lệ. */
  function renderSortWords(sec, card){
    sec.items.forEach(function(item){
      var picks = [];
      var box = el('div', 'item sort-item');
      if (item.label) box.appendChild(el('div', 'eq-label', item.label));
      var slotsWrap = el('div', 'sort-slots sentence-slots');
      var chipsWrap = el('div', 'sort-chips');
      box.appendChild(slotsWrap);
      box.appendChild(chipsWrap);
      box.appendChild(el('div', 'tick', '✅ Đúng rồi!'));
      box.appendChild(el('div', 'fix'));
      card.appendChild(box);
      var slotEls = item.chips.map(function(){
        var sl = el('div', 'sort-slot word-slot', '·');
        slotsWrap.appendChild(sl);
        return sl;
      });
      var chipEls = item.chips.map(function(word, ci){
        var chip = el('button', 'sort-chip word-chip', word);
        chip.type = 'button';
        chip.addEventListener('click', function(){
          if (graded) return;
          var at = picks.indexOf(ci);
          if (at !== -1) picks.splice(at, 1);
          else if (picks.length < item.chips.length) picks.push(ci);
          paint(); updateProgress(); saveProgress();
        });
        chipsWrap.appendChild(chip);
        return chip;
      });
      function paint(){
        slotEls.forEach(function(sl, i){
          sl.textContent = picks[i] === undefined ? '·' : stripTags(item.chips[picks[i]]);
          sl.classList.toggle('filled', picks[i] !== undefined);
        });
        chipEls.forEach(function(chip, ci){
          chip.classList.toggle('used', picks.indexOf(ci) !== -1);
          chip.disabled = graded;
        });
      }
      function isCorrect(){
        return item.answers.some(function(ans){
          return ans.length === picks.length
            && ans.every(function(ci, i){ return picks[i] === ci; });
        });
      }
      controllers.push({
        get: function(){ return picks.slice(); },
        set: function(v){
          picks = [];
          if (Array.isArray(v)) v.forEach(function(ci){
            if (typeof ci === 'number' && ci >= 0 && ci < item.chips.length
                && picks.indexOf(ci) === -1 && picks.length < item.chips.length) picks.push(ci);
          });
          paint();
        },
        done: function(){ return picks.length === item.chips.length; },
        correct: isCorrect,
        show: function(){
          var ok = isCorrect();
          box.classList.add(ok ? 'correct' : 'wrong');
          paint();
          if (!ok) box.querySelector('.fix').textContent =
            '❌ Chưa đúng. Câu đúng là: '
            + item.answers.map(function(ans){
                return ans.map(function(ci){ return stripTags(item.chips[ci]); }).join(' ');
              }).join(' / ');
        },
        reset: function(){
          picks = [];
          box.classList.remove('correct', 'wrong');
          paint();
        }
      });
      paint();
    });
  }

  function renderSection(sec, num, sound, wrapId){
    var wrap = document.getElementById(wrapId);
    wrap.innerHTML = '';
    var card = sectionCard(sec, num, sound);
    wrap.appendChild(card);
    if (sec.type === 'fill') renderFill(sec, card);
    else if (sec.type === 'chain') renderChain(sec, card);
    else if (sec.type === 'chains') sec.chains.forEach(function(c){ renderChain(c, card); });
    else if (sec.type === 'match') renderMatch(sec, card);
    else if (sec.type === 'matchExpr') renderMatchExpr(sec, card);
    else if (sec.type === 'color') renderColor(sec, card);
    else if (sec.type === 'equation') renderEquation(sec, card);
    else if (sec.type === 'makeEq') renderMakeEq(sec, card);
    else if (sec.type === 'opsign') renderOpsign(sec, card);
    else if (sec.type === 'sort') renderSort(sec, card);
    else if (sec.type === 'tower') renderTower(sec, card);
    else if (sec.type === 'cross') renderCross(sec, card);
    else if (sec.type === 'stars') renderStars(sec, card);
    else if (sec.type === 'sequence') renderSequence(sec, card);
    else if (sec.type === 'pick') renderPick(sec, card);
    else if (sec.type === 'words') renderWords(sec, card);
    else if (sec.type === 'sortWords') renderSortWords(sec, card);
    else if (sec.type === 'matchText') renderMatchExpr(sec, card);
    else if (sec.type === 'fixWord') renderFixWord(sec, card);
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
    if (currentExam) clearProgress(currentExam, currentPage);
    document.getElementById('resultBox').classList.remove('show');
    updateProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------------- Menu + điều hướng hash ---------------- */
  var menuItems = document.getElementById('menuItems');
  var menuNav = document.querySelector('.menu');
  var menuToggle = document.getElementById('menuToggle');
  var menuCurrent = document.getElementById('menuCurrent');
  function setMenuCompact(compact){
    menuNav.classList.toggle('compact', compact);
    document.body.classList.toggle('menu-compact', compact);
    if (!compact) menuNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', String(!compact || menuNav.classList.contains('open')));
  }
  menuToggle.addEventListener('click', function(){
    menuNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(menuNav.classList.contains('open')));
  });
  menuItems.addEventListener('click', function(){ menuNav.classList.remove('open'); });
  var menuTicking = false;
  window.addEventListener('scroll', function(){
    if (menuTicking) return;
    menuTicking = true;
    requestAnimationFrame(function(){
      menuTicking = false;
      var y = window.scrollY || 0;
      if (y > 220) setMenuCompact(true);
      else if (y < 80) setMenuCompact(false);
    });
  }, { passive: true });
  function updateMenuCurrent(){
    menuCurrent.textContent = currentExam
      ? 'Đề ' + currentExam + ' · ' + examShortTitle(currentExam) + ' · Trang ' + currentPage
      : 'Chọn đề';
  }
  var examCards = document.getElementById('examCards');
  Object.keys(EXAMS).forEach(function(key){
    var n = Number(key);
    var a = el('a', null, '<span class="menu-name">Đề ' + n + '<small> '
      + examSubject(n) + '</small></span>'
      + '<span class="menu-status" data-menu-status="' + n + '"></span>');
    a.href = '#de-' + n;
    a.dataset.exam = n;
    menuItems.appendChild(a);

    var card = el('div', 'exam-card',
      '<div class="icon">' + EXAM_ICONS[n] + '</div>'
      + '<div class="name">Đề ' + n + ' · ' + examShortTitle(n) + '</div>'
      + '<div class="page-links">'
      + '<a class="page-link" href="#de-' + n + '">📄 Trang 1'
      + '<span class="status" data-status="' + n + '-1"></span></a>'
      + '<a class="page-link" href="#de-' + n + '-trang-2">📄 Trang 2'
      + '<span class="status" data-status="' + n + '-2"></span></a>'
      + '</div>');
    examCards.appendChild(card);
  });

  function statusText(st){
    if (st.graded && st.score !== null) return '⭐ Đã chấm: ' + st.score + '/' + st.total;
    if (st.done > 0) return '✏️ Đang làm dở ' + st.done + '/' + st.total;
    return 'Chưa làm · ' + st.total + ' ý';
  }
  function refreshMenuProgress(){
    Object.keys(EXAMS).forEach(function(key){
      var n = Number(key);
      [1, 2].forEach(function(page){
        var st = examStatus(n, page);
        document.querySelectorAll('[data-status="' + n + '-' + page + '"]').forEach(function(elm){
          elm.textContent = statusText(st);
          elm.classList.toggle('has-progress', st.done > 0 || st.graded);
        });
      });
      var st1 = examStatus(n, 1), st2 = examStatus(n, 2);
      function short(st){
        if (st.graded && st.score !== null) return '⭐' + st.score + '/' + st.total;
        if (st.done > 0) return st.done + '/' + st.total;
        return '–';
      }
      document.querySelectorAll('[data-menu-status="' + n + '"]').forEach(function(elm){
        elm.textContent = 'T1 ' + short(st1) + ' · T2 ' + short(st2);
      });
      if (n === currentExam){
        document.querySelectorAll('[data-tab-status]').forEach(function(elm){
          var page = Number(elm.dataset.tabStatus);
          elm.textContent = statusText(examStatus(n, page));
        });
      }
    });
  }

  var greetBtn = document.getElementById('greetBtn');
  greetBtn.innerHTML = SPEAKER + '<span>Nghe cô giáo chào</span>';
  greetBtn.addEventListener('click', function(){
    if (currentExam) playFile(EXAMS[currentExam].audio + 'chao.mp3', greetBtn);
  });

  function showHome(){
    currentExam = null;
    touchLastExam(null, 1);
    refreshMenuProgress();
    document.getElementById('homeView').hidden = false;
    document.getElementById('examView').hidden = true;
    document.title = 'Ôn tập cuối học kì I – Toán và Tiếng Việt lớp 1';
    menuItems.querySelectorAll('a').forEach(function(a){ a.classList.remove('active'); });
    updateMenuCurrent();
    closePad();
    window.scrollTo(0, 0);
  }

  function showExam(n, page){
    var ex = EXAMS[n];
    if (!ex){ showHome(); return; }
    page = page === 2 ? 2 : 1;
    currentExam = n;
    currentPage = page;
    currentAudio = page === 2 ? ex.trang2.audio : ex.audio;
    graded = false;
    controllers = [];
    document.getElementById('homeView').hidden = true;
    document.getElementById('examView').hidden = false;
    document.getElementById('examTitle').textContent =
      (ex.title || ('TOÁN – SỐ ' + n)) + ' · TRANG ' + page;
    document.title = 'Ôn tập cuối học kì I – Đề ' + n + ' ' + examShortTitle(n)
      + ' trang ' + page;
    document.getElementById('resultBox').classList.remove('show');
    menuItems.querySelectorAll('a').forEach(function(a){
      a.classList.toggle('active', Number(a.dataset.exam) === n);
    });
    updateMenuCurrent();
    var tabs = document.getElementById('pageTabs');
    tabs.innerHTML = '';
    [1, 2].forEach(function(pg){
      var t = el('a', 'page-tab' + (pg === page ? ' active' : ''),
        '📄 Trang ' + pg + '<span class="tab-status" data-tab-status="' + pg + '"></span>');
      t.href = pg === 1 ? '#de-' + n : '#de-' + n + '-trang-2';
      tabs.appendChild(t);
    });
    var other = document.getElementById('otherPageLink');
    other.href = page === 1 ? '#de-' + n + '-trang-2' : '#de-' + n;
    other.textContent = page === 1 ? '📄 Làm tiếp Trang 2' : '📄 Về Trang 1';
    document.getElementById('part1Wrap').hidden = page !== 1 || !!ex.trang1;
    document.getElementById('readingWrap').hidden = !(page === 1 && ex.reading);
    if (page === 1 && ex.reading) renderReading(ex);
    document.getElementById('part2Title').textContent = page === 2
      ? (ex.part2Title || 'PHẦN II: TỰ LUẬN (tiếp)')
      : (ex.trang1 ? (ex.part1Title || 'I. Đọc thành tiếng') : 'PHẦN II: TỰ LUẬN');
    var sectionsWrap = document.getElementById('sectionsWrap');
    sectionsWrap.innerHTML = '';
    if (page === 1 && ex.trang1){
      document.getElementById('mcqList').innerHTML = '';
      ex.trang1.sections.forEach(function(sec, i){
        var holder = el('div');
        holder.id = 'secWrap' + i;
        sectionsWrap.appendChild(holder);
        if (sec.type === 'mcqList'){
          holder.innerHTML = '<div id="mcqListTV"></div>';
          renderMCQInto(sec, document.getElementById('mcqListTV'));
        } else {
          renderSection(sec, sec.num, sec.sound || ('bai' + sec.num), holder.id);
        }
      });
    } else if (page === 1){
      renderMCQ(ex);
      [ex.bai1, ex.bai2].forEach(function(sec, i){
        var holder = el('div');
        holder.id = 'secWrap' + i;
        sectionsWrap.appendChild(holder);
        renderSection(sec, i + 1, 'bai' + (i + 1), holder.id);
      });
    } else {
      document.getElementById('mcqList').innerHTML = '';
      ex.trang2.sections.forEach(function(sec, i){
        var holder = el('div');
        holder.id = 'secWrap' + i;
        sectionsWrap.appendChild(holder);
        renderSection(sec, sec.num, 'bai' + sec.num, holder.id);
      });
    }
    /* Khôi phục bài đang làm dở / kết quả đã chấm của trang này */
    restoring = true;
    var rec = savedExam(n, page);
    if (rec){
      controllers.forEach(function(c, i){ c.set(rec.picks[i]); });
    }
    restoring = false;
    touchLastExam(n, page);
    updateProgress();
    if (rec && rec.graded) grade({ silent: true });
    refreshMenuProgress();
    closePad();
    window.scrollTo(0, 0);
  }

  function parseHash(){
    var m = /^#de-([1-9]\d*)(-trang-2)?$/.exec(location.hash || '');
    if (m && EXAMS[Number(m[1])]) return { exam: Number(m[1]), page: m[2] ? 2 : 1 };
    return null;
  }
  function route(){
    var r = parseHash();
    if (r) showExam(r.exam, r.page);
    else showHome();
  }
  window.addEventListener('hashchange', route);
  (function init(){
    var r = parseHash();
    if (r){ showExam(r.exam, r.page); return; }
    if (!location.hash){
      /* Load lại trang: quay về đề/trang bé đang làm gần nhất */
      var store = loadStore();
      if (store.lastExam && EXAMS[store.lastExam]){
        var page = store.lastPage === 2 ? 2 : 1;
        try {
          history.replaceState(null, '',
            '#de-' + store.lastExam + (page === 2 ? '-trang-2' : ''));
        } catch (e) {}
        showExam(store.lastExam, page);
        return;
      }
    }
    showHome();
  })();
})();
