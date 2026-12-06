// 공지 페이지 전용
{
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { open: 0 }; }
  renderVals() {
    const N = [
      ['수업', '겨울방학 오전 클리닉 운영 안내', '11.27', '월–금 오전에 입실 체크 후 그날의 20문항 테스트를 보고, 이어서 자기 공부를 합니다. 두 달 동안 40회, 800문항입니다.\n같이 풀면 효과가 큰 문제는 나란히, 배운 개념은 며칠 뒤 다시, 요즘 수능 킬러와 이어지는 문제는 이틀 간격으로 배치했습니다.\n정규반은 필참입니다. 사정상 매일 오기 어려우면 요일을 정해 참여하고, 오지 않는 요일의 시험지는 따로 드리지 않습니다.'],
      ['특강', '겨울방학 특강: 1월 수학Ⅱ, 2월 미적분', '11.20', '특강은 월·수·금 오후에 진행합니다.\n1월 수학Ⅱ는 고3 수준의 심화 개념과 킬러를 다룹니다. 수학Ⅱ를 두 번 이상 공부한 학생에게 맞춰 진행하니, 한 번만 했다면 기말 이후 인강으로 개념을 한 번 더 보고 와 주세요.\n2월 미적분은 처음 배우는 학생 기준으로 진행합니다. 올해는 미적분에 3주 반을 씁니다.'],
      ['수업', '과제와 보강 규정 안내', '11.13', '과제는 학기 중 수업당 100문제 이상, 방학 중 40문제 안팎입니다. 다 하지 못한 과제는 남아서 마칩니다.\n풀이 없이 답만 맞혔거나, 다시 물었을 때 설명하지 못하면 과제로 인정하지 않습니다.\n보강은 영상으로 진행하며, 결석한 다음 수업에서 밀린 과제를 검사합니다.'],
      ['시험', '확률과 통계 내신 대비 안내', '11.06', '확률과 통계는 방학에는 인강 하나로 충분합니다.\n학기 중 시험 4–5주 전부터 주 1회 따로 모아 내신을 대비합니다.'],
      ['수업', '기하 개념 수업 안내', '10.30', '방학에 기하 특강은 따로 듣지 않으셔도 됩니다.\n2월 중순부터 정규 수업에서 하루 40분씩, 다섯 번에 걸쳐 기하 개념을 설명합니다. 학교 기하 시험은 교과서·프린트와 최근 3년 모의고사·수능 기출 변형으로 나와 학기 중 대비로 충분합니다.']
    ];
    const TAG = { '수업': ['var(--panel)', 'var(--ink-6)'], '특강': ['var(--acc-soft-3)', 'var(--acc-dark)'], '시험': ['var(--warn-soft)', 'var(--warn-dark-2)'] };
    const o = this.state.open;
    const items = N.map(([tag, title, date, body], i) => ({ tag, title, date, body, isOpen: o === i, open: o === i ? 'true' : 'false', chev: 'display: flex; justify-content: center; transition: transform .3s cubic-bezier(.2,.7,.2,1); transform: rotate(' + (o === i ? 180 : 0) + 'deg)',
      toggle: () => this.setState({ open: this.state.open === i ? -1 : i }),
      tagStyle: 'justify-self: start; font-size: 13px; font-weight: 600; padding: 5px 10px; border-radius: 999px; background: ' + TAG[tag][0] + '; color: ' + TAG[tag][1] }));
    return { items };
  }
}
window.Component = Component;
}
