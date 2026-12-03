import { LEVELS, TOPICS } from '@/lib/topics';
export function CourseFields({ c }) {
  return <><div className="field"><label htmlFor="t">Title</label><input id="t" type="text" name="title" required minLength={4} maxLength={90} defaultValue={c?.title} /></div><div className="field"><label htmlFor="d">Description</label><textarea id="d" name="summary" required minLength={20} maxLength={600} defaultValue={c?.summary} /></div><div className="two"><div className="field"><label htmlFor="tp">Topic</label><select id="tp" name="topic" defaultValue={c?.topic}>{Object.entries(TOPICS).map(([k, t]) => <option key={k} value={k}>{t.name}</option>)}</select></div><div className="field"><label htmlFor="lv">Level</label><select id="lv" name="level" defaultValue={c?.level}>{Object.entries(LEVELS).map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select></div></div></>;
}
export function ModulePick({ modules, value = 0, final }) {
  if (!modules.length) return null;
  return <div className="field"><label>{final ? 'Which quiz?' : 'Module'}<select name="module" defaultValue={value}><option value="0">{final ? 'Final quiz' : 'No module'}</option>{modules.map((m) => <option key={m.id} value={m.id}>{m.title}</option>)}</select></label></div>;
}
export function QuestionFields({ q, ids }) {
  const at = (x) => (ids ? x : undefined);
  return <><div className="field"><label>Question<input id={at('qp')} type="text" name="prompt" required maxLength={300} defaultValue={q?.prompt} /></label></div><div className="two">{[0, 1, 2, 3].map((i) => <div className="field" key={i}><label>Option {i + 1}{i > 1 ? <span className="hint">Optional</span> : null}<input id={at(`o${i}`)} type="text" name={`o${i}`} required={i < 2} maxLength={160} defaultValue={q?.options[i]} /></label></div>)}</div><div className="two"><div className="field"><label>Correct option<select id={at('qa')} name="answer" defaultValue={q?.answer}>{[0, 1, 2, 3].map((i) => <option key={i} value={i}>Option {i + 1}</option>)}</select></label></div><div className="field"><label>Why <span className="hint">Optional</span><input type="text" name="explanation" maxLength={300} defaultValue={q?.explanation} /></label></div></div></>;
}
