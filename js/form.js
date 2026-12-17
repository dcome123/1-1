// 문의 폼 (연습용, 실제 전송 없음)
// 흐름: 이벤트 → state 변경 → render

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 입력 중에는 해당 칸의 오류만 지우고(input 이벤트), 제출할 때는 모든 칸을 한꺼번에 검사합니다(submit 이벤트).
const formState = {
  values: { name: '', email: '', message: '' },
  errors: { name: '', email: '', message: '' },
  submitted: false
};

const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
const fieldIds = { name: 'f-name', email: 'f-email', message: 'f-message' };

function validateField(name, value) {
  const text = value.trim();
  if (!text) {
    const labels = { name: '이름', email: '이메일', message: '메시지' };
    return `${labels[name]}을(를) 입력해 주세요.`;
  }
  if (name === 'email' && !EMAIL_PATTERN.test(text)) {
    return '이메일 형식이 올바르지 않아요. 예: name@example.com';
  }
  return '';
}

function renderForm() {
  Object.keys(fieldIds).forEach((name) => {
    const input = document.getElementById(fieldIds[name]);
    const error = document.getElementById(`err-${name}`);
    const message = formState.errors[name];
    error.textContent = message;
    input.classList.toggle('invalid', Boolean(message));
    input.setAttribute('aria-invalid', String(Boolean(message)));
  });
  formStatus.classList.toggle('ok', formState.submitted);
  formStatus.textContent = formState.submitted
    ? '연습용 폼이라 실제로 전송되지는 않았어요. 검증을 모두 통과했습니다.'
    : '';
}

// 입력할 때마다 해당 칸의 오류를 지웁니다.
contactForm.addEventListener('input', (event) => {
  const field = event.target.name;
  if (!(field in formState.values)) {
    return;
  }
  formState.values[field] = event.target.value;
  formState.errors[field] = '';
  formState.submitted = false;
  renderForm();
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  let firstInvalid = '';
  Object.keys(fieldIds).forEach((name) => {
    const value = document.getElementById(fieldIds[name]).value;
    formState.values[name] = value;
    formState.errors[name] = validateField(name, value);
    if (formState.errors[name] && !firstInvalid) {
      firstInvalid = name;
    }
  });

  formState.submitted = !firstInvalid;
  if (formState.submitted) {
    contactForm.reset();
    formState.values = { name: '', email: '', message: '' };
  }
  renderForm();
  if (firstInvalid) {
    document.getElementById(fieldIds[firstInvalid]).focus();
  }
});

// ---------- 시작 (app.js에서 호출) ----------
function initForm() {
  renderForm();
}
