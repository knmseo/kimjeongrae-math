// 커리큘럼 페이지 전용
{
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { grade: 'g1' }; }
  renderVals() {
    const s = this.state;
    const ROAD = {
      g1: [
        { season: '겨울방학', months: '12–2월', title: '수학Ⅰ 완성', topics: ['수학Ⅰ 킬러', '기하 개념 5회'], body: '수학Ⅰ을 학기 전에 끝냅니다. 2월 중순부터는 하루 40분씩 기하 개념을 봅니다.' },
        { season: '1학기', months: '3–7월', title: '수학Ⅰ 내신', topics: ['학교별 내신', '수학Ⅰ 킬러'], body: '겨울에 다 풀어 본 유형이라 학기 중 처음 보는 킬러가 없습니다.' },
        { season: '여름방학', months: '7–8월', title: '수학Ⅱ', topics: ['수학Ⅱ 개념', '수학Ⅱ 킬러'], body: '정규반은 수학Ⅱ로 넘어갑니다.' },
        { season: '2학기', months: '9–12월', title: '수학Ⅱ 내신', topics: ['학교별 내신', '수능 기출'], body: '수능은 수학Ⅱ에서 갈립니다. 3학년에 확통을 고르면 이때 반을 옮깁니다.' }
      ],
      g2: [
        { season: '겨울방학', months: '1월', title: '수학Ⅱ 특강', topics: ['고3 수준 심화', '킬러 해석'], body: '수학Ⅱ를 두 번 이상 공부한 학생 대상입니다.' },
        { season: '겨울방학', months: '2월', title: '미적분 특강', topics: ['노베이스 기준', '3주 반'], body: '처음 배우는 학생 기준으로 진행합니다.' },
        { season: '1학기', months: '시험 4–5주 전', title: '확률과 통계 내신', topics: ['주 1회', '내신 대비'], body: '방학엔 인강 하나면 충분합니다.' },
        { season: '여름방학', months: '7–8월', title: '미적분 · 수학Ⅱ 심화 문풀', topics: ['미적분 주 3회 · 10회', '수학Ⅱ 킬러 주 2회'], body: '오전에는 킬러만 푸는 수학Ⅱ 심화 문풀을 엽니다.' }
      ]
    };
    const LABEL = { g1: '정규반', g2: '특강' };
    const keys = ['g1', 'g2'];
    const tab = (on) => 'min-height: 44px; padding: 0 22px; border: 0; border-radius: 999px; font: inherit; font-size: 15px; cursor: pointer; ' + (on ? 'background: var(--bg); color: var(--ink); font-weight: 600; box-shadow: 0 1px 3px var(--ink-a12)' : 'background: transparent; color: var(--mute)');
    const grades = keys.map((k) => ({
      label: LABEL[k], on: s.grade === k ? 'true' : 'false', style: tab(s.grade === k),
      pick: () => {
        if (this.state.grade === k) return;
        this.setState({ grade: k });
      }
    }));
    
    const steps = [
      { n: 1, title: '오전 클리닉', body: '입실 체크 후 그날의 20문항 테스트를 봅니다.' },
      { n: 2, title: '자기 공부', body: '테스트가 끝나면 그 자리에서 자기 공부를 이어 갑니다.' },
      { n: 3, title: '정규 · 특강 수업', body: '같은 킬러도 한 가지 해석으로 일관되게 풉니다.' },
      { n: 4, title: '과제', body: '수업당 100문제, 방학엔 40문제. 못 끝내면 남아서 끝냅니다.' }
    ];
    const deco = (r, i) => {
        const now = i === 0;
        return { ...r, now,
          labelColor: now ? 'var(--acc)' : 'var(--ink)',
          barStyle: 'height: 8px; border-radius: 999px; transform-origin: left; animation: grow .7s cubic-bezier(.2,.7,.2,1) ' + (0.1 + i * 0.12) + 's both; background: ' + (now ? 'var(--acc)' : ['var(--acc-light-2)', 'var(--acc-soft-2)', 'var(--acc-soft-4)'][i - 1]),
          cardStyle: 'display: flex; flex-direction: column; gap: 14px; padding: 24px; border-radius: 20px; box-sizing: border-box; ' + (now ? 'background: var(--ink); color: var(--bg)' : 'background: var(--bg); color: var(--ink)'),
          chipStyle: 'font-size: 13px; padding: 5px 10px; border-radius: 999px; ' + (now ? 'background: var(--ink-4); color: var(--line-4)' : 'background: var(--panel); color: var(--ink-6)'),
          bodyColor: now ? 'var(--faint)' : 'var(--mute)' };
      };
    const idx = keys.indexOf(s.grade);
    return {
      grades, steps,
      trackStyle: 'display: flex; gap: 48px; transition: transform .5s cubic-bezier(.2,.7,.2,1); transform: translateX(calc(' + (-idx * 100) + '% - ' + (idx * 48) + 'px))',
      panels: keys.map((k, gi) => ({ hidden: gi === idx ? 'false' : 'true', road: ROAD[k].map(deco) }))
    };
  }
}
window.Component = Component;
}
