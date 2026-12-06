// 시간표 페이지 전용
{
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { f: 'all' }; }
  renderVals() {
    const DAYS = ['월', '화', '수', '목', '금', '토', '일'];
    const C = [
      { g: 'g1', name: '오전 클리닉', days: [0, 1, 2, 3, 4], time: '10:00–13:00', slot: '오전', subject: '20문항 테스트 · 자습' },
      { g: 'g2', name: 'HYPER 정규반', days: [2, 5], time: '18:00–22:00', slot: '저녁', subject: '수학Ⅰ (+ 2월 기하 개념)' },
      { g: 'g3', name: '겨울 특강', days: [0, 2, 4], time: '14:00–17:00', slot: '오후', subject: '1월 수학Ⅱ · 2월 미적분' }
    ];
    const COL = { g1: ['var(--acc-soft-2)', 'var(--acc-deep)'], g2: ['var(--acc)', 'var(--bg)'], g3: ['var(--ink)', 'var(--bg)'] };
    const H0 = 10, PX = 60;
    const toH = (t) => { const [h, m] = t.split(':').map(Number); return h + m / 60; };
    const f = this.state.f;
    const cols = DAYS.map((_, di) => ({ blocks: C.filter((c) => c.days.includes(di)).map((c) => {
      const [a, b] = c.time.split('–').map(toH); const dim = f !== 'all' && f !== c.g;
      return { name: c.name, time: c.time, slot: c.slot, subject: c.subject, style: 'position: absolute; left: 6px; right: 6px; top: ' + ((a - H0) * PX + 3) + 'px; height: ' + ((b - a) * PX - 6) + 'px; border-radius: 12px; padding: 10px 12px; box-sizing: border-box; display: flex; flex-direction: column; gap: 2px; overflow: hidden; transition: opacity .3s, transform .3s; transform: scale(' + (dim ? 0.96 : 1) + '); animation: rise .5s cubic-bezier(.2,.7,.2,1) ' + (0.15 + di * 0.05) + 's backwards; background: ' + COL[c.g][0] + '; color: ' + COL[c.g][1] + '; opacity: ' + (dim ? 0.15 : 1) };
    }) }));
    const hours = Array.from({ length: 13 }, (_, i) => ({ label: String(H0 + i).padStart(2, '0') + ':00', style: 'position: absolute; right: 10px; top: ' + (i * PX - 8) + 'px; font-size: 12px; color: var(--mute-3)' }));
    const F = [['all', '전체'], ['g1', '클리닉'], ['g2', '정규'], ['g3', '특강']];
    const filters = F.map(([k, label]) => ({ label, on: f === k ? 'true' : 'false', pick: () => this.setState({ f: k }), style: 'min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; font: inherit; font-size: 15px; cursor: pointer; ' + (f === k ? 'background: var(--bg); color: var(--ink); font-weight: 600; box-shadow: 0 1px 3px var(--ink-a12)' : 'background: transparent; color: var(--mute)') }));
    const mk = (key) => C.filter((c) => key === 'all' || c.g === key).map((c) => ({ ...c, daysLabel: c.days.map((d) => DAYS[d]).join(' · ') }));
    const idx = F.findIndex(([k]) => k === f);
    const panels = F.map(([k], i) => ({ hidden: i === idx ? 'false' : 'true', classes: mk(k) }));
    const trackStyle = 'display: flex; gap: 48px; align-items: flex-start; transition: transform .5s cubic-bezier(.2,.7,.2,1); transform: translateX(calc(' + (-idx * 100) + '% - ' + (idx * 48) + 'px))';
    return { days: DAYS, cols, hours, filters, panels, trackStyle };
  }
}
window.Component = Component;
}
