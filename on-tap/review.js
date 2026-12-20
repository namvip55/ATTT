const openTeacherReview = (() => {
  const root = document.getElementById('study-body');
  const nav = document.getElementById('study-nav');
  const key = 'epu_teacher_v1';
  const state = loadStorage(key, { read: {}, answers: {} });
  const chapters = {
    2: [[78,'Trojan'],[83,'Virus'],[92,'Tràn bộ đệm'],[93,'Social engineering'],[107,'XSS'],[110,'SQL injection'],[111,'Rootkit'],[113,'Metasploit Framework'],[117,'Flash cookie'],[118,'Tấn công phát lại'],[124,'Câu hỏi tổng hợp']],
    3: [[67,'Mã hóa bất đối xứng'],[70,'Khóa công khai'],[79,'Chứng chỉ số'],[80,'Lưu trữ khóa'],[92,'SHA'],[94,'HMAC'],[100,'Chữ ký điện tử'],[101,'Chữ ký số'],[107,'Playfair · Câu 1–2'],[109,'Playfair · Câu 3–4'],[110,'Playfair · Câu 5'],[111,'Playfair · Bài 1'],[112,'Playfair · Bài 2'],[113,'AES'],[114,'Vigenère, Hill và MD5'],[115,'RSA'],[116,'Bài tập RSA'],[117,'Bài tập Hill 3×3']]
  };
  const exercises = ([ch,n]) => ch===3 && [0,111,112,116,117].includes(n);
  const sections = ['Dặn dò', ...[2,3,4,5].map(ch =>
    'C'+ch+' · '+teacherQuiz.filter(q=>q[0]===ch).length+' câu'), 'Bài tập','Bảng để in'];
  const files = ['on tap chuong 2_d19.pdf','ontapchuong 3 _d19.pdf','slide Chuong4 ontap.pdf','slide chuong 5 ontap.pdf'];
  const button = (parent, label, action, active = false) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.textContent = label;
    el.onclick = action;
    if (active) el.classList.add('chosen');
    parent.append(el);
    return el;
  };
  function update() {
    saveStorage(key,state);
    const correct = teacherQuiz.filter((q,i) => state.answers[i] === q[4]).length;
    document.getElementById('study-score').textContent =
      'Đã làm ' + Object.keys(state.answers).length + '/' + teacherQuiz.length + ' câu  ·  Đúng ' + correct;
  }
  function show(section) {
    [...nav.children].forEach((el,i) => el.classList.toggle('chosen',i===section));
    root.replaceChildren();
    if (section === 0) {
      root.innerHTML = '<h3>Nội dung cô gửi</h3><ol></ol><h3>Tài liệu gốc trên máy</h3><div class="study-row"></div>';
      teacherNotes.forEach(note => {
        const li = document.createElement('li');
        li.textContent = note.replace(/^\d+\.\s*/, '').replace(/,(?=\d)/g, ', ');
        root.querySelector('ol').append(li);
      });
      files.forEach((file,i) => {
        const a = document.createElement('a');
        a.textContent = 'Chương ' + (i+2) + ' ↗';
        a.href = 'pdf cô gửi/' + file;
        a.target = '_blank';
        a.rel = 'noopener';
        root.lastChild.append(a);
      });
    } else if (section <= 4) quiz(section+1);
    else if (section === 5) quiz(3,true);
    else tables();
  }
  function picture(ch,n,title) {
    const link = document.createElement('a');
    link.href = 'on-tap/'+ch+'-'+n+'.webp';
    link.target = '_blank';
    link.rel = 'noopener';
    link.title = 'Mở ảnh kích thước đầy đủ';
    const img = new Image();
    img.alt = 'Chương '+ch+' · Slide '+n+' · '+title;
    img.src = link.href;
    link.append(img);
    return link;
  }
  function slides(ch,i) {
    const items = chapters[ch], [n,title] = items[i];
    const id = ch+'-'+n;
    root.innerHTML = '<div class="study-row numbers"></div><h3></h3><div class="study-row controls"></div>';
    items.forEach(([num,name],j) => {
      const el = button(root.firstChild,(state.read[ch+'-'+num]?'✓ ':'')+num,()=>slides(ch,j),i===j);
      el.title = name;
    });
    root.querySelector('h3').textContent = 'Slide '+n+' · '+title;
    const controls = root.lastChild;
    button(controls,'← Trước',()=>slides(ch,i-1)).disabled = !i;
    button(controls,state.read[id]?'✓ Đã đọc':'Đánh dấu đã đọc',()=>{
      if (state.read[id]) delete state.read[id]; else state.read[id] = true;
      update();
      slides(ch,i);
    },!!state.read[id]);
    button(controls,'Sau →',()=>slides(ch,i+1)).disabled = i===items.length-1;
    root.append(picture(ch,n,title));
    button(root,'Quay lại trắc nghiệm',()=>quiz(ch,false,n));
  }
  function quiz(ch, onlyExercises=false, startSlide=null) {
    const ids = teacherQuiz.map((q,i)=>i).filter(i=>onlyExercises ? exercises(teacherQuiz[i]) : teacherQuiz[i][0]===ch);
    let list = ids;
    function draw(i, graded=false) {
      root.innerHTML = '<details><summary>Bộ lọc và danh sách câu</summary><div class="study-row filters"></div><div class="study-row numbers"></div></details><div class="study-row controls"></div><h3></h3><div class="choices"></div><p role="status"></p><details><summary>Xem slide gốc</summary></details>';
      const filters = root.querySelector('.filters');
      const wrong = ids.filter(k=>state.answers[k]!=null && state.answers[k]!==teacherQuiz[k][4]);
      button(filters,'Tất cả',()=>{list=ids;draw(0)},list===ids);
      button(filters,'Ôn câu sai ('+wrong.length+')',()=>{list=wrong;draw(0)},list!==ids).disabled=!wrong.length;
      if (ch<=3 && !onlyExercises) button(filters,'Đọc slide',()=>slides(ch,0));
      if (onlyExercises) button(filters,'Xem đề và đáp án',practice);
      const scope = onlyExercises ? 'bài tập' : 'chương '+ch;
      button(filters,'Làm lại '+scope,()=>{
        if (!confirm('Xóa lượt làm '+scope+' trong tab Trọng tâm?')) return;
        ids.forEach(k=>delete state.answers[k]);
        list=ids; update(); draw(0);
      });
      const id = list[i], [,n,question,opts,answer,source = 168+id] = teacherQuiz[id];
      list.forEach((k,j)=>{
        const el=button(root.querySelector('.numbers'),ids.indexOf(k)+1,()=>draw(j),j===i);
        if(state.answers[k]!=null) el.classList.add(state.answers[k]===teacherQuiz[k][4]?'right':'miss');
      });
      const controls=root.querySelector('.controls');
      button(controls,'← Trước',()=>draw(i-1)).disabled=!i;
      controls.append((n?'Slide '+n:'Luyện thêm')+' · Câu '+(ids.indexOf(id)+1));
      button(controls,'Sau →',()=>draw(i+1)).disabled=i===list.length-1;
      root.querySelector('h3').textContent=question;
      let selected=graded ? state.answers[id] : null;
      const check=button(controls,'Kiểm tra',()=>{
        if (selected==null) return;
        state.answers[id]=selected; update(); draw(i,true);
      });
      check.hidden=true;
      opts.forEach((opt,k)=>{
        const el=button(root.querySelector('.choices'),'ABCD'[k]+'. '+opt,()=>{
          if (graded) return;
          selected=k;
          root.querySelectorAll('.choices button').forEach((choice,index)=>{
            choice.classList.toggle('chosen',index===k);
            choice.setAttribute('aria-pressed',String(index===k));
          });
          check.hidden=false;
          root.querySelector('p').textContent='Nhấn Kiểm tra để xem đáp án.';
        });
        el.disabled=graded;
        if(graded && (k===answer || k===selected)){
          el.classList.add(k===answer?'right':'miss');
          el.textContent=(k===answer?'✓ ':'✗ ')+el.textContent;
        }
      });
      root.querySelector('p').textContent=(selected==null?'Chọn một phương án. ':selected===answer?'Đúng. ':'Chưa đúng. Đáp án '+ 'ABCD'[answer]+'. ')+(source ? 'Tham khảo ngân hàng 349 câu, câu '+source+'.' : 'Biên soạn theo slide '+n+'.');
      if (n) root.lastElementChild.append(picture(ch,n,question));
      else root.lastElementChild.remove();
    }
    const first = ids.findIndex(k=>startSlide===null ? state.answers[k]==null : teacherQuiz[k][1]===startSlide);
    draw(Math.max(0,first));
  }
  function practice() {
    root.innerHTML='<h3>Bài tập chương 3</h3><p>Mở đề gốc để tự làm, sau đó đối chiếu với các câu tương ứng trong ngân hàng 349 câu.</p>';
    button(root,'Quay lại làm bài',()=>quiz(3,true));
    for(const [n,label,nums] of [[111,'Playfair · Mã hóa',[45]],[112,'Playfair · Giải mã',[44]],[116,'RSA · 4 bài',[305,335,306,316]],[117,'Hill 3×3 · BHD, QTA, SOS',[295,299]],[0,'Luyện thêm · Vigenère và Caesar',[5,6,16,157]]]){
      const block=document.createElement('details');
      block.innerHTML='<summary>'+(n?'Slide '+n+' · ':'')+label+'</summary>';
      if(n) block.append(picture(3,n,label));
      if(n===116) block.insertAdjacentHTML('beforeend','<p>Bài 3 có nhiều cách chọn e. Bài 4 thiếu e trong đề gốc. Câu 316 giả sử e = 7.</p>');
      if(n===117) block.insertAdjacentHTML('beforeend','<details><summary>BHD · Bài bổ sung theo đề gốc</summary><p>Với A = 0, BHD tương ứng với cột (1, 7, 3). Nhân K với cột này được (151, 210, 73). Lấy phần dư khi chia từng số cho 26 được (21, 2, 21), tức VCV.</p></details>');
      for (const num of nums) {
        const q=QUESTIONS_DATABASE.find(q=>q.num===num);
        const task=document.createElement('details');
        const summary=document.createElement('summary');
        summary.textContent='Câu '+num+' · '+q.question;
        const p=document.createElement('p');
        p.textContent='Đáp án tham khảo: '+q.options[q.correct];
        task.append(summary,p);
        block.append(task);
      }
      root.append(block);
    }
  }
  function tables() {
    root.innerHTML='<div class="study-row"></div><div id="study-print"><h3>Bảng chữ cái Hill</h3></div>';
    button(root.firstChild,'In hai bảng trên giấy A4',()=>window.print());
    const area=root.lastChild;
    const abc=Array.from('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
    function make(rows) {
      const table=document.createElement('table');
      rows.forEach((row,i)=>{
        const tr=table.insertRow();
        row.forEach((x,j)=>{
          const cell=document.createElement(!i||!j?'th':'td');
          cell.textContent=x;tr.append(cell);
        });
      });
      area.append(table);
    }
    make([['X',...abc],['N',...abc.keys()]]);
    area.insertAdjacentHTML('beforeend','<h3>Bảng Vigenère</h3><p>Chọn hàng theo chữ khóa và cột theo chữ bản rõ.</p>');
    make([['',...abc],...abc.map((a,i)=>[a,...abc.map((_,j)=>abc[(i+j)%26])])]);
  }
  return () => {
    if(nav.childElementCount) return;
    sections.forEach((name,i)=>button(nav,name,()=>show(i)));
    update(); show(1);
  };
})();

