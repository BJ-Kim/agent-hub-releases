import { teams, roles, engines, commands } from './teams.mjs';
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
const locale = Number(document.documentElement.lang === 'ko');
const t = (en, ko) => (locale ? ko : en);
const localized = (pair) => pair[locale];
const roleLabel = (role) =>
  locale
    ? {
        manager: '매니저',
        developer: '개발자',
        planner: '기획자',
        reviewer: '검토자',
        designer: '디자이너',
        marketer: '마케터',
      }[role]
    : role[0].toUpperCase() + role.slice(1);
let route = 0;
const channels = $$('[data-project]');
let projectIndex = 0;

function renderChat(next) {
  route = next;
  const team = teams[projectIndex];
  channels.forEach((button, i) => button.setAttribute('aria-pressed', i === projectIndex));
  const names = [t('Manager', '매니저'), ...team.names];
  $$('.roster div').forEach((person, i) => {
    person.querySelector('b').textContent = names[i];
    person.querySelector('small').textContent = i
      ? roleLabel(team.roles[i - 1])
      : t('Routes work', '업무 배정');
    person.classList.toggle('active', i === (route ? 2 : 1));
  });
  $$('[data-route]').forEach((btn, i) => btn.setAttribute('aria-pressed', i === route));
  const flow = [
    [
      [-1, team.task],
      [0, team.assignment],
      [1, team.result],
    ],
    [
      [-1, team.direct],
      [2, team.reply],
    ],
    [
      [2, team.reply],
      [-1, team.follow],
      [2, team.answer],
    ],
  ][route];
  const node = $('#chat');
  node.replaceChildren();
  for (const [index, text] of flow) {
    const row = document.createElement('div');
    row.className = 'msg actor' + index;
    const label = document.createElement('b');
    label.textContent = index < 0 ? t('You', '나') : names[index];
    const body = document.createElement('span');
    body.textContent = localized(text);
    row.append(label, body);
    node.append(row);
  }
  $('#next').textContent =
    [
      t(`Try @${names[2]} directly`, `@${names[2]} 직접 부르기`),
      t('Reply in this thread', '스레드로 질문 이어가기'),
      t('Try another project', '다른 프로젝트로 전환'),
    ][route] + '  →';
}
$$('[data-route]').forEach((btn, i) => (btn.onclick = () => renderChat(i)));
channels.forEach((button, i) => {
  button.onclick = () => {
    projectIndex = i;
    renderChat(0);
  };
});
$('#next').onclick = () => {
  if (route === 2) projectIndex = (projectIndex + 1) % teams.length;
  renderChat((route + 1) % 3);
};
renderChat(0);

// A shared URL contains preset IDs and enum values only. No prompts, local paths or tokens.
const rows = $$('.agent');
const fields = $$('.agent select');
let selected = 0;
function updateCommands() {
  const setup = rows.map((row) => Array.from(row.querySelectorAll('select'), (s) => s.value));
  commands(teams[selected], setup).forEach((line, i) => ($('#command' + i).textContent = line));
  $('#status').textContent = '';
}
function preset(index, values = []) {
  selected = index;
  const team = teams[index];
  $$('[data-team]').forEach((button, i) => button.setAttribute('aria-pressed', i === index));
  rows.forEach((row, i) => {
    row.querySelector('b').textContent = team.names[i];
    const [role, engine] = row.querySelectorAll('select');
    for (const option of role.options) option.textContent = roleLabel(option.value);
    role.value = roles.includes(values[2 * i]) ? values[2 * i] : team.roles[i];
    engine.value = engines.includes(values[2 * i + 1]) ? values[2 * i + 1] : 'codex';
  });
  updateCommands();
}
function readTemplate() {
  const parts = new URLSearchParams(location.search);
  const index = teams.findIndex((team) => team.id === parts.get('team'));
  preset(index < 0 ? 0 : index, (parts.get('config') || '').split('.'));
}
function teamLink() {
  const url = new URL(location.href);
  url.search = new URLSearchParams({ team: teams[selected].id, config: fields.map((s) => s.value).join('.') });
  url.hash = 'teams';
  return url.href;
}
fields.forEach((field) => (field.onchange = updateCommands));
$$('[data-team]').forEach((button, i) => (button.onclick = () => preset(i)));
readTemplate();
const language = $('#locale');
language.href += location.search + location.hash;
async function copy(value, btn) {
  try {
    await navigator.clipboard.writeText(value);
    const label = btn.textContent;
    btn.disabled = true;
    btn.textContent = t('Copied', '복사 완료');
    setTimeout(() => {
      btn.disabled = false;
      btn.textContent = label;
    }, 1600);
  } catch {
    window.prompt(t('Copy this text', '아래 내용을 복사하세요'), value);
  }
}
$('#share').onclick = (event) => copy(teamLink(), event.currentTarget);
$$('[data-copy]').forEach(
  (btn) => (btn.onclick = () => copy(document.getElementById(btn.dataset.copy).textContent, btn)),
);
const dialog = $('#cinema');
const video = $('video');
function play(btn) {
  $$('[data-clip]').forEach((b) => b.setAttribute('aria-pressed', btn === b));
  video.src = btn.dataset.clip;
  video.play().catch(() => {}); // Native controls remain available if autoplay is disabled.
}
$$('[data-clip]').forEach((btn) => (btn.onclick = () => play(btn)));
$('#watch').onclick = () => {
  dialog.showModal();
  play($('[data-clip]'));
};
dialog.onclose = () => video.pause();
