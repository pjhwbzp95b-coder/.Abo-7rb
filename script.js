const $ = (id) => document.getElementById(id);
const editor = $('editor'), output = $('output'), feedback = $('feedback');
$('year').textContent = new Date().getFullYear();

function showResult(value, message = 'تمت العملية بنجاح.') {
  output.textContent = value;
  feedback.textContent = message;
}
function runAction(action) {
  const value = editor.value;
  try {
    let result;
    switch (action) {
      case 'json': result = JSON.stringify(JSON.parse(value), null, 2); break;
      case 'minify': result = JSON.stringify(JSON.parse(value)); break;
      case 'upper': result = value.toUpperCase(); break;
      case 'lower': result = value.toLowerCase(); break;
      case 'base64encode': result = btoa(unescape(encodeURIComponent(value))); break;
      case 'base64decode': result = decodeURIComponent(escape(atob(value.trim()))); break;
      default: result = 'اختر عملية صحيحة.';
    }
    showResult(result);
  } catch (error) {
    showResult('خطأ: ' + error.message, 'تعذر تنفيذ العملية. تحقق من المدخلات.');
  }
}
$('runBtn').addEventListener('click', () => runAction($('actionSelect').value));
$('clearBtn').addEventListener('click', () => {
  editor.value = ''; output.textContent = 'ستظهر النتيجة هنا...'; feedback.textContent = '';
});
$('copyBtn').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(output.textContent);
    feedback.textContent = 'تم نسخ النتيجة.';
  } catch {
    feedback.textContent = 'تعذر النسخ تلقائياً؛ حدد النتيجة وانسخها يدوياً.';
  }
});

document.querySelectorAll('.tool-card').forEach(card => {
  card.addEventListener('click', () => {
    const tool = card.dataset.tool;
    $('workspace').scrollIntoView({ behavior: 'smooth' });
    const actions = { json: 'json', counter: 'counter', base64: 'base64encode', timestamp: 'timestamp', snippet: 'snippet', planner: 'planner' };
    if (['json', 'base64encode'].includes(actions[tool])) $('actionSelect').value = actions[tool];
    if (tool === 'counter') {
      const text = editor.value;
      showResult(`الحروف: ${text.length}\nالكلمات: ${(text.trim().match(/\S+/g) || []).length}\nالأسطر: ${text ? text.split(/\r\n|\r|\n/).length : 0}`, 'تم تحليل النص الحالي.');
    } else if (tool === 'timestamp') {
      showResult(`Unix (seconds): ${Math.floor(Date.now()/1000)}\nUnix (milliseconds): ${Date.now()}\nLocal: ${new Date().toLocaleString()}`, 'تم إنشاء الطابع الزمني الحالي.');
    } else if (tool === 'snippet') {
      showResult('<!DOCTYPE html>\n<html lang="ar">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>My Project</title>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n  <h1>Hello World</h1>\n  <script src="script.js"><\\/script>\n</body>\n</html>', 'قالب HTML أساسي جاهز للنسخ.');
    } else if (tool === 'planner') {
      showResult('my-project/\\n├── index.html\\n├── style.css\\n├── script.js\\n└── assets/\\n    ├── images/\\n    └── icons/', 'هيكل مقترح لمشروع واجهة أمامية.');
    } else if (tool === 'json' || tool === 'base64') {
      feedback.textContent = 'أدخل النص في المحرر ثم اضغط تشغيل الأداة.';
    }
  });
});

$('menuToggle').addEventListener('click', () => $('mainNav').classList.toggle('open'));
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.nav-link').forEach(item => item.classList.remove('active'));
    link.classList.add('active');
    $('mainNav').classList.remove('open');
  });
});

const terminalMessages = ['Workspace initialized', 'All tools ready', 'Build something great'];
let terminalIndex = 0;
setInterval(() => {
  terminalIndex = (terminalIndex + 1) % terminalMessages.length;
  $('terminalText').textContent = terminalMessages[terminalIndex];
}, 3200);
