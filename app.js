function load(key) {
  return JSON.parse(localStorage.getItem(key) || '[]');
}
function save(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

let students = load('students');
let notices = load('notices');
let routines = load('routines');

function esc(t) {
  const d = document.createElement('div');
  d.textContent = t;
  return d.innerHTML;
}

function showPage(name) {
  ['students', 'notice', 'routine'].forEach(p => {
    document.getElementById(p).classList.toggle('show', p === name);
    document.getElementById('btn-' + p).classList.toggle('active', p === name);
  });
}

// ---------- Students ----------
function addStudent() {
  const input = document.getElementById('name');
  const name = input.value.trim();
  if (!name) return;
  students.push(name);
  input.value = '';
  save('students', students);
  renderStudents();
}
function deleteStudent(i) {
  students.splice(i, 1);
  save('students', students);
  renderStudents();
}
function renderStudents() {
  const q = document.getElementById('search').value.toLowerCase();
  document.getElementById('list').innerHTML = students
    .map((s, i) => ({ s, i }))
    .filter(x => x.s.toLowerCase().includes(q))
    .map(x => `<li>${esc(x.s)} <button class="del" onclick="deleteStudent(${x.i})">Delete</button></li>`)
    .join('');
}

// ---------- Notice ----------
function addNotice() {
  const t = document.getElementById('noticeTitle');
  const d = document.getElementById('noticeText');
  if (!t.value.trim()) return;
  notices.push({ title: t.value.trim(), text: d.value.trim(), date: new Date().toLocaleDateString() });
  t.value = '';
  d.value = '';
  save('notices', notices);
  renderNotices();
}
function deleteNotice(i) {
  notices.splice(i, 1);
  save('notices', notices);
  renderNotices();
}
function renderNotices() {
  document.getElementById('noticeList').innerHTML = notices
    .map((n, i) => `<li><b>${esc(n.title)}</b> (${n.date})<br>${esc(n.text)} <button class="del" onclick="deleteNotice(${i})">Delete</button></li>`)
    .join('');
}

// ---------- Routine ----------
function addRoutine() {
  const day = document.getElementById('day').value;
  const subject = document.getElementById('subject');
  const time = document.getElementById('time');
  if (!subject.value.trim()) return;
  routines.push({ day, subject: subject.value.trim(), time: time.value.trim() });
  subject.value = '';
  time.value = '';
  save('routines', routines);
  renderRoutines();
}
function deleteRoutine(i) {
  routines.splice(i, 1);
  save('routines', routines);
  renderRoutines();
}
function renderRoutines() {
  document.getElementById('routineList').innerHTML = routines
    .map((r, i) => `<tr><td>${r.day}</td><td>${esc(r.subject)}</td><td>${esc(r.time)}</td><td><button class="del" onclick="deleteRoutine(${i})">Delete</button></td></tr>`)
    .join('');
}

renderStudents();
renderNotices();
renderRoutines();
showPage('students');