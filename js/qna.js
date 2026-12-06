// Q&A 페이지 전용
{
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { tab: 'all', q: '', open: 0, composing: false, cls: 'HYPER 정규반', title: '', body: '', err: '', sending: false, mine: (() => { try { return JSON.parse(localStorage.getItem('kjrmath_demo_qna') || '[]'); } catch (e) { return []; } })() };
  }
  renderVals() {
    const s = this.state;
    const BASE = [
      { title: '기하는 방학 때 따로 들어야 하나요?', cls: 'HYPER 정규반', date: '11.26', who: '박**', body: '학교에서 2학년 때 기하를 해서 방학에 특강을 들어야 할지 고민이에요.', answer: '방학에 기하는 하지 마세요. 2월 중순부터 정규 수업에서 하루 40분씩 다섯 번 기하 개념을 설명할 거예요.\n학교 기하 시험은 교과서·프린트와 최근 3년 모의고사·수능 기출을 숫자만 바꿔 내는 경우가 많아서, 학기 중 대비로 충분해요.' },
      { title: '4ˣ − 3·2ˣ + 2 = 0 치환할 때 범위를 꼭 써야 하나요?', cls: 'HYPER 정규반', date: '11.25', who: '김**', body: '2ˣ = t 로 놓고 풀었는데 해설에 t > 0 조건이 있어서요.', answer: '' },
      { title: '미적분이랑 확통 중 뭘 골라야 할까요?', cls: 'HYPER 정규반', date: '11.24', who: '이**', body: '지금 모의고사는 2등급 정도 나와요.', answer: '모의고사 1등급, 내신 2–3등급 안이면 망설이지 말고 미적분이에요. 같은 원점수여도 표준점수 차이가 커요.\n내신 4등급 이하, 모의고사 3등급 이하가 계속되면 확통에서 만점에 가깝게 받는 쪽이 전략적으로 유리해요. 지금은 미적분을 해 보고 판단해도 늦지 않아요.' },
      { title: '미적분을 한 번도 안 했는데 특강 들어도 되나요?', cls: '미적분 특강', date: '11.22', who: '최**', body: '중학교 때 잠깐 보고 기억이 거의 없어요.', answer: '네, 미적분 특강은 노베이스 기준으로 가요. 지금 반 상위권 친구들도 미적분 개념은 기억 못 한다고 생각하고 처음부터 가르칠 거예요.' },
      { title: '수학Ⅱ를 한 번밖에 안 했는데 특강 따라갈 수 있을까요?', cls: '수학Ⅱ 특강', date: '11.20', who: '정**', body: '1월 수학Ⅱ 특강을 듣고 싶어요.', answer: '수학Ⅱ 특강은 고3 수준 심화를 다뤄서 두 번 이상 공부했어야 편해요.\n기말 끝나고 2주 반 정도 시간이 있으니, 그때 인강으로 개념을 한 번 더 보고 오면 따라올 수 있어요.' },
      { title: '수열의 귀납적 정의에서 aₙ₊₁ = 2aₙ + 1 일반항 구하기', cls: 'HYPER 정규반', date: '11.19', who: '윤**', body: '양변에 1을 더하는 이유를 모르겠어요.', answer: '' }
    ];
    const all = s.mine.concat(BASE);
    const q = (s.q || '').trim();
    const list = all.filter((x) => (s.tab === 'all' || (s.tab === 'done' ? !!x.answer : !x.answer)) && (!q || (x.title + x.body).indexOf(q) >= 0));
    const tabStyle = (on) => 'min-height: 40px; padding: 0 18px; border: 0; border-radius: 999px; font: inherit; font-size: 14px; cursor: pointer; ' + (on ? 'background: var(--bg); color: var(--ink); font-weight: 700; box-shadow: 0 1px 3px var(--ink-a12)' : 'background: transparent; color: var(--mute)');
    const waitingN = all.filter((x) => !x.answer).length;
    const tabs = [['all', '전체 ' + all.length], ['wait', '답변 대기 ' + waitingN], ['done', '답변 완료 ' + (all.length - waitingN)]].map(([k, label]) => ({ label, on: s.tab === k ? 'true' : 'false', style: tabStyle(s.tab === k), pick: () => this.setState({ tab: k, open: -1 }) }));
    const items = list.map((x, i) => ({ ...x, answered: !!x.answer, waiting: !x.answer, status: x.answer ? '답변 완료' : '답변 대기',
      isOpen: s.open === i, open: s.open === i ? 'true' : 'false', toggle: () => this.setState({ open: this.state.open === i ? -1 : i }),
      badge: 'justify-self: start; font-size: 12px; font-weight: 700; padding: 5px 10px; border-radius: 999px; ' + (x.answer ? 'background: var(--acc-soft); color: var(--acc-dark)' : 'background: var(--warn-soft-2); color: var(--warn-dark)'),
      chev: 'display: flex; justify-content: center; transition: transform .3s cubic-bezier(.2,.7,.2,1); transform: rotate(' + (s.open === i ? 180 : 0) + 'deg)' }));
    const field = (err) => 'width: 100%; box-sizing: border-box; padding: 14px 16px; border-radius: 12px; background: var(--bg); font: inherit; font-size: 15px; border: 1px solid ' + (err ? 'var(--warn)' : 'var(--line-2)');
    const opt = (on) => 'min-height: 38px; padding: 0 14px; border-radius: 999px; font: inherit; font-size: 13px; cursor: pointer; ' + (on ? 'background: var(--ink); color: var(--bg); font-weight: 700; border: 1px solid var(--ink)' : 'background: var(--bg); color: var(--ink-6); border: 1px solid var(--line-2)');
    const submit = () => {
      if (this.state.sending) return;
      const t = (this.state.title || '').trim(), b = (this.state.body || '').trim();
      if (!t || !b) { this.setState({ err: !t ? '질문 제목을 적어 주세요.' : '질문 내용을 적어 주세요.' }); return; }
      this.setState({ sending: true, err: '' });
      setTimeout(() => {
        const d = new Date(); const date = String(d.getMonth() + 1).padStart(2, '0') + '.' + String(d.getDate()).padStart(2, '0');
        this.setState({ sending: false, composing: false, title: '', body: '', tab: 'all', q: '', open: 0, mine: [{ title: t, cls: this.state.cls, date, who: '나', body: b, answer: '' }].concat(this.state.mine) }); try { localStorage.setItem('kjrmath_demo_qna', JSON.stringify(this.state.mine)); } catch (e) {}
      }, 800);
    };
    return {
      tabs, items, empty: items.length === 0, q: s.q, onQ: (e) => this.setState({ q: e.target.value, open: -1 }),
      composing: s.composing,
      toggleAsk: () => { if (!this.state.composing && !window.JoAuth.user()) { window.JoAuth.open('질문은 수강생만 남길 수 있어요.'); return; } this.setState({ composing: !this.state.composing, err: '' }); },
      askBtnLabel: s.composing ? '취소' : '질문하기',
      askBtnStyle: 'min-height: 48px; padding: 0 22px; border-radius: 999px; font: inherit; font-size: 15px; font-weight: 700; cursor: pointer; ' + (s.composing ? 'background: var(--bg); color: var(--ink); border: 1px solid var(--line-2)' : 'background: var(--ink); color: var(--bg); border: 1px solid var(--ink)'),
      classOpts: ['HYPER 정규반', '수학Ⅱ 특강', '미적분 특강', '오전 클리닉'].map((c) => ({ label: c, on: s.cls === c ? 'true' : 'false', style: opt(s.cls === c), pick: () => this.setState({ cls: c }) })),
      title: s.title, body: s.body, bodyCount: (s.body || '').length,
      onTitle: (e) => this.setState({ title: e.target.value, err: '' }),
      onBody: (e) => this.setState({ body: e.target.value, err: '' }),
      titleStyle: field(s.err && !(s.title || '').trim()), bodyStyle: field(s.err && (s.title || '').trim() && !(s.body || '').trim()) + '; resize: vertical; line-height: 1.6',
      hasErr: !!s.err, err: s.err, submit, sending: s.sending, submitLabel: s.sending ? '등록하는 중…' : '질문 등록'
    };
  }
}
window.Component = Component;
}
