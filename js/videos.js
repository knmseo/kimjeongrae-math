// 강의 영상 페이지 전용
{
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { f: 'all' }; }
  renderVals() {
    const V = [
      ['g1', 'HYPER 정규반', '지수함수와 로그함수 킬러', '11.25 (수)', '48:12'],
      ['g1', 'HYPER 정규반', '삼각함수의 그래프', '11.22 (토)', '52:30'],
      ['g1', 'HYPER 정규반', '수열의 귀납적 정의', '11.18 (수)', '61:05'],
      ['g2', '수학Ⅱ 특강', '함수의 극한과 연속', '11.21 (금)', '58:22'],
      ['g2', '수학Ⅱ 특강', '미분계수와 도함수', '11.19 (수)', '74:10'],
      ['g2', '수학Ⅱ 특강', '정적분의 활용', '11.17 (월)', '66:45'],
      ['g3', '미적분 특강', '수열의 극한', '11.14 (금)', '49:58'],
      ['g3', '미적분 특강', '여러 가지 미분법', '11.12 (수)', '44:16'],
      ['g3', '미적분 특강', '치환적분과 부분적분', '11.10 (월)', '35:40']
    ];
    const TH = { g1: 'url(https://i.ytimg.com/vi/dfueELtutM8/hqdefault.jpg) center / cover', g2: 'url(https://i.ytimg.com/vi/dfueELtutM8/hqdefault.jpg) center / cover', g3: 'url(https://i.ytimg.com/vi/dfueELtutM8/hqdefault.jpg) center / cover' };
    const f = this.state.f;
    const mk = (key) => V.filter((v) => key === 'all' || v[0] === key).map(([g, cls, title, date, len]) => ({ cls, title, date, len, thumb: TH[g], play: (e) => { e.preventDefault(); if (!window.JoAuth.user()) { window.JoAuth.open('영상은 수강생만 볼 수 있어요.'); return; } this.setState({ open: { title, cls, date } }); } }));
    const list = mk(f);
    const F = [['all', '전체'], ['g1', '정규'], ['g2', '수학Ⅱ'], ['g3', '미적분']];
    const filters = F.map(([k, label]) => ({ label, on: f === k ? 'true' : 'false', pick: () => this.setState({ f: k }), style: 'min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; font: inherit; font-size: 15px; cursor: pointer; ' + (f === k ? 'background: var(--bg); color: var(--ink); font-weight: 600; box-shadow: 0 1px 3px var(--ink-a12)' : 'background: transparent; color: var(--mute)') }));
    const idx = F.findIndex(([k]) => k === f);
    const o = this.state.open;
    return { isOpen: !!o, openTitle: o ? o.title : '', openMeta: o ? o.cls + ' · ' + o.date : '', close: () => this.setState({ open: null }), stop: (e) => e.stopPropagation(), trackStyle: 'display: flex; gap: 48px; transition: transform .5s cubic-bezier(.2,.7,.2,1); transform: translateX(calc(' + (-idx * 100) + '% - ' + (idx * 48) + 'px))', panels: F.map(([k], i) => ({ hidden: i === idx ? 'false' : 'true', list: mk(k) })), filters, countLabel: '영상 ' + list.length + '개' };
  }
}
window.Component = Component;
}
