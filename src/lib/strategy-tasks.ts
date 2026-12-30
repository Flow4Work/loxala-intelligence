export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation",
    "초기 세팅"
  ],
  [
    "Acquisition",
    "유입 확대"
  ],
  [
    "Conversion & retention",
    "전환 및 재방문"
  ],
  [
    "Growth operations",
    "성과 관리"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Tour the hiring flow",
    "ko": "채용 흐름 직접 써 보기",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Post a test job and apply as a freelancer.",
      "List every friction point in a short notes doc."
    ],
    "stepsKo": [
      "테스트 공고를 올리고 프리랜서로 지원해 본다.",
      "막히는 지점을 짧은 메모로 정리한다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "baseline",
    "phase": 0,
    "start": 2,
    "end": 9,
    "kind": "analytics",
    "en": "Instrument the signup funnel",
    "ko": "가입 퍼널 계측 세팅",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Track landing, signup and first job post in PostHog.",
      "Define core events with product and capture UTM tags."
    ],
    "stepsKo": [
      "랜딩·가입·첫 공고를 PostHog 이벤트로 남긴다.",
      "제품팀과 핵심 이벤트를 정하고 UTM도 저장한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "seo-audit",
    "phase": 0,
    "start": 3,
    "end": 12,
    "kind": "research",
    "en": "Audit job and hire pages",
    "ko": "공고·채용 페이지 점검",
    "channels": [
      "searchconsole",
      "docs"
    ],
    "steps": [
      "Check 533 hire pages and 89 job pages for gaps.",
      "Flag duplicate titles and mismatched skills."
    ],
    "stepsKo": [
      "채용 533개와 직무 89개 페이지를 훑어 본다.",
      "중복 제목과 맞지 않는 기술 태그를 표시한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "fee-note",
    "phase": 0,
    "start": 4,
    "end": 11,
    "kind": "documentation",
    "en": "Write fee and escrow answers",
    "ko": "수수료·에스크로 응대 문서 정리",
    "channels": [
      "docs",
      "chatgpt"
    ],
    "steps": [
      "Collect common questions about fees and escrow.",
      "Draft plain answers for help pages and ads."
    ],
    "stepsKo": [
      "수수료와 에스크로 관련 자주 묻는 질문을 모은다.",
      "도움말과 광고에 쓸 쉬운 답변을 만든다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "weekly-report",
    "phase": 3,
    "start": 12,
    "end": 90,
    "kind": "analytics",
    "en": "Review funnel metrics weekly",
    "ko": "매주 퍼널 지표 리뷰",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Share signups, activation and cost per signup every Monday.",
      "Note one decision and one test for next week."
    ],
    "stepsKo": [
      "매주 월요일 가입·활성화·가입 단가를 공유한다.",
      "다음 주 결정 하나와 실험 하나를 적는다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline"
    ],
    "repeatEvery": 7
  },
  {
    "id": "category-prune",
    "phase": 1,
    "start": 8,
    "end": 22,
    "kind": "building",
    "en": "Tighten job category pages",
    "ko": "직무 카테고리 페이지 정리",
    "channels": [
      "product",
      "searchconsole"
    ],
    "steps": [
      "Show only matching-skill jobs on each category page.",
      "Rewrite the React page around React briefs."
    ],
    "stepsKo": [
      "카테고리별로 맞는 직무 공고만 보이게 고친다.",
      "리액트 페이지는 리액트 공고 중심으로 다시 쓴다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "seo-audit"
    ]
  },
  {
    "id": "blog-refresh",
    "phase": 1,
    "start": 8,
    "end": 24,
    "kind": "seeding",
    "en": "Refresh five old blog guides",
    "ko": "묵은 블로그 가이드 5편 갱신",
    "channels": [
      "docs",
      "chatgpt"
    ],
    "steps": [
      "Update the five oldest hiring guides with current data.",
      "Add internal links to matching hire pages."
    ],
    "stepsKo": [
      "가장 오래된 채용 가이드 5편을 최신 내용으로 고친다.",
      "맞는 채용 페이지로 내부 링크를 건다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "seo-audit"
    ]
  },
  {
    "id": "linkedin-paid",
    "phase": 1,
    "start": 10,
    "end": 35,
    "kind": "campaign",
    "en": "Test LinkedIn ads for clients",
    "ko": "고객 유입 링크드인 광고 테스트",
    "channels": [
      "analytics"
    ],
    "steps": [
      "Run two short LinkedIn tests aimed at small teams.",
      "Pause the weaker variant at the first read."
    ],
    "stepsKo": [
      "소규모 팀을 겨냥한 링크드인 광고 2안을 돌린다.",
      "첫 결과에서 약한 안을 멈춘다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline"
    ]
  },
  {
    "id": "freelancer-seed",
    "phase": 1,
    "start": 10,
    "end": 30,
    "kind": "seeding",
    "en": "Post jobs in freelance communities",
    "ko": "프리랜서 커뮤니티에 공고 알리기",
    "channels": [
      "reddit",
      "discord"
    ],
    "steps": [
      "Share three fresh briefs a week in two communities.",
      "Reply to every question within a day."
    ],
    "stepsKo": [
      "매주 새 공고 3건을 커뮤니티 두 곳에 공유한다.",
      "질문에는 하루 안에 답한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ],
    "repeatEvery": 7
  },
  {
    "id": "onboarding-email",
    "phase": 2,
    "start": 30,
    "end": 55,
    "kind": "conversion",
    "en": "Send three onboarding emails",
    "ko": "온보딩 이메일 3단계 보내기",
    "channels": [
      "gmail"
    ],
    "steps": [
      "Draft welcome, first-apply and first-hire emails.",
      "Send them to new signups over ten days."
    ],
    "stepsKo": [
      "환영, 첫 지원, 첫 채용 안내 메일을 만든다.",
      "새 가입자에게 열흘에 걸쳐 보낸다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline"
    ]
  },
  {
    "id": "explainer-video",
    "phase": 1,
    "start": 22,
    "end": 40,
    "kind": "video",
    "en": "Post a short escrow walkthrough",
    "ko": "에스크로 설명 짧은 영상 게시",
    "channels": [
      "youtube"
    ],
    "steps": [
      "Film a two-minute escrow and payout walkthrough.",
      "Cut three short clips for social and ads."
    ],
    "stepsKo": [
      "에스크로와 출금 과정을 2분 영상으로 만든다.",
      "소셜과 광고용 짧은 클립 세 개를 자른다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "signup-test",
    "phase": 2,
    "start": 24,
    "end": 48,
    "kind": "testing",
    "en": "Test a shorter signup form",
    "ko": "짧은 가입 폼 A/B 테스트",
    "channels": [],
    "steps": [
      "Try a three-field signup against the current form.",
      "Run until each side has enough signups."
    ],
    "stepsKo": [
      "3개 항목 가입 폼을 기존 폼과 비교해 본다.",
      "양쪽 가입자가 충분해질 때까지 돌린다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline"
    ]
  },
  {
    "id": "monthly-forecast",
    "phase": 3,
    "start": 20,
    "end": 88,
    "kind": "planning",
    "en": "Set next month's growth plan",
    "ko": "다음 달 성장 계획 세우기",
    "channels": [
      "docs",
      "analytics"
    ],
    "steps": [
      "Pick next month's channels and one big bet.",
      "Share targets and owners with the team."
    ],
    "stepsKo": [
      "다음 달 채널과 가장 큰 실험 하나를 정한다.",
      "목표와 담당자를 팀에 공유한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "weekly-report"
    ],
    "repeatEvery": 30
  },
  {
    "id": "activation-review",
    "phase": 2,
    "start": 30,
    "end": 45,
    "kind": "monitoring",
    "en": "Watch first-week activation",
    "ko": "첫 주 활성화율 지켜보기",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Check signups that post a job or apply in week one.",
      "Alert the team when the rate drops."
    ],
    "stepsKo": [
      "가입 후 첫 주에 공고나 지원을 한 비율을 본다.",
      "비율이 떨어지면 팀에 알린다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline"
    ],
    "repeatEvery": 7
  },
  {
    "id": "referral-push",
    "phase": 2,
    "start": 36,
    "end": 58,
    "kind": "growth",
    "en": "Promote the affiliate program",
    "ko": "제휴 프로그램 홍보하기",
    "channels": [
      "instagram",
      "gmail"
    ],
    "steps": [
      "Recruit ten freelance writers and career coaches.",
      "Give each partner a tracked link and one-pager."
    ],
    "stepsKo": [
      "프리랜서 작가와 커리어 코치 10명을 섭외한다.",
      "각 제휴자에게 추적 링크와 소개서를 준다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "freelancer-seed"
    ]
  },
  {
    "id": "cac-dashboard",
    "phase": 3,
    "start": 40,
    "end": 70,
    "kind": "monitoring",
    "en": "Track cost per signup by channel",
    "ko": "채널별 가입 단가 추적",
    "channels": [
      "analytics",
      "googleads"
    ],
    "steps": [
      "Put a cost-per-signup row next to each channel.",
      "Compare paid, organic and referral side by side."
    ],
    "stepsKo": [
      "채널마다 가입 단가를 한 줄로 정리한다.",
      "유료·검색·추천 유입을 나란히 비교한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "googleads",
      "baseline"
    ]
  },
  {
    "id": "googleads",
    "phase": 1,
    "start": 17,
    "end": 45,
    "kind": "conversion",
    "en": "Cap search ad spend per signup",
    "ko": "가입 단가 기준 검색 광고 조정",
    "channels": [
      "googleads",
      "analytics"
    ],
    "steps": [
      "Move budget to keywords that sign up clients.",
      "Cut any keyword above the target cost per signup."
    ],
    "stepsKo": [
      "가입으로 이어지는 검색어에 예산을 옮긴다.",
      "목표 가입 단가를 넘는 검색어는 줄인다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline"
    ],
    "repeatEvery": 14
  },
  {
    "id": "cohort-interview",
    "phase": 2,
    "start": 45,
    "end": 60,
    "kind": "research",
    "en": "Interview ten new freelancers",
    "ko": "신규 프리랜서 10명 인터뷰",
    "channels": [
      "gmail",
      "slack"
    ],
    "steps": [
      "Ask ten new freelancers why their first apply stalled.",
      "Sort answers into themes the team can act on."
    ],
    "stepsKo": [
      "신규 프리랜서 10명에게 첫 지원이 막힌 이유를 묻는다.",
      "답을 팀이 실행할 주제로 묶는다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "activation-review"
    ]
  },
  {
    "id": "checkout-test",
    "phase": 2,
    "start": 48,
    "end": 66,
    "kind": "experiment",
    "en": "Test fee wording at checkout",
    "ko": "결제 단계 수수료 문구 테스트",
    "channels": [],
    "steps": [
      "Show the 4.2% fee earlier on the payment screen.",
      "Split the payment screen 50/50 for two weeks."
    ],
    "stepsKo": [
      "결제 화면에서 4.2% 수수료를 더 앞에 보여 준다.",
      "결제 화면을 2주간 반반으로 나눠 비교한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "fee-note",
      "baseline"
    ]
  },
  {
    "id": "channel-review",
    "phase": 3,
    "start": 60,
    "end": 85,
    "kind": "planning",
    "en": "Review the ninety-day channel mix",
    "ko": "90일 채널 성과 돌아보기",
    "channels": [
      "docs",
      "analytics"
    ],
    "steps": [
      "Rank every channel by activated signups and cost.",
      "Name the three channels to double down on."
    ],
    "stepsKo": [
      "모든 채널을 활성화 가입과 비용 순으로 비교한다.",
      "집중할 채널 세 개를 고른다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "cac-dashboard",
      "weekly-report"
    ]
  }
];

const roadmapVersion = "20261229-loxala-v1";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'loxala-growth-strategy-v1';
    const revisionKey = 'loxala-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Complete one end-to-end cycle on both sides of Loxala so later decisions rest on first-hand product knowledge.",
    "briefKo": "고객과 프리랜서 양쪽으로 로잘라를 한 바퀴 써 보며 이후 판단의 바탕을 만든다.",
    "kpi": "One test job posted and one freelancer application submitted",
    "kpiKo": "테스트 공고 1건 게시와 프리랜서 지원 1건 완료",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "baseline": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Add PostHog events for landing, signup, first job post and first application, then agree event names with product.",
    "briefKo": "랜딩, 가입, 첫 공고, 첫 지원 이벤트를 PostHog에 심고 제품팀과 이름을 맞춘다.",
    "kpi": "Core funnel events live and capturing UTM tags",
    "kpiKo": "핵심 퍼널 이벤트가 UTM과 함께 수집됨",
    "gate": "Needs analytics access from the engineering team.",
    "gateKo": "엔지니어링 팀의 분석 도구 접근 권한이 필요하다.",
    "url": "/"
  },
  "seo-audit": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Crawl the public sitemap (533 hire pages, 139 blog posts, 89 freelance-jobs pages) and log thin copy, duplicate titles and skill mismatches.",
    "briefKo": "공개 사이트맵(채용 533, 블로그 139, 직무 89)을 훑어 빈약한 문구, 중복 제목, 기술 불일치를 기록한다.",
    "kpi": "Audit sheet covering hire, freelance-jobs and blog pages",
    "kpiKo": "채용·직무·블로그 페이지를 모두 담은 점검표",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "fee-note": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn the 4.2% client service fee, 0% freelancer commission and $5.00 withdrawal fee into short answers for clients and freelancers.",
    "briefKo": "고객 4.2% 서비스 수수료, 프리랜서 0%, 5달러 출금 수수료를 짧은 문답으로 정리한다.",
    "kpi": "One approved FAQ covering fees, escrow and withdrawals",
    "kpiKo": "수수료·에스크로·출금을 다룬 승인된 FAQ 1건",
    "gate": "",
    "gateKo": "",
    "url": "/reviews"
  },
  "weekly-report": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Send a Monday note with signups, activation and cost per signup, plus what is working and what the team will test next.",
    "briefKo": "월요일마다 가입, 활성화, 가입 단가와 다음 실험을 짧게 공유한다.",
    "kpi": "Twelve weekly reviews posted with funnel and campaign results",
    "kpiKo": "퍼널과 캠페인 결과를 담은 주간 리뷰 12회 게시",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "category-prune": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The public React jobs page lists 60 jobs but only 8 are React-titled while Vue.js, Angular and Node.js briefs fill the rest; make each category page show only matching-skill jobs and rewrite its intro around that skill.",
    "briefKo": "공개 리액트 공고 페이지 60건 중 리액트 제목은 8건뿐이고 뷰·앵귤러·노드 공고가 섞여 있다. 카테고리 페이지가 맞는 기술 공고만 보여 주도록 고치고 소개 문구를 다시 쓴다.",
    "kpi": "Category pages list only jobs that match the page skill",
    "kpiKo": "카테고리 페이지에 맞는 기술 공고만 노출됨",
    "gate": "Needs a developer or CMS hand-off to change listing filters.",
    "gateKo": "노출 필터를 바꾸려면 개발 또는 CMS 권한이 필요하다.",
    "url": "/market-research/search"
  },
  "blog-refresh": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Refresh the oldest hiring guides (the editor's pick is dated Jun 2, 2026) with current fee and escrow facts, then link them to matching hire pages.",
    "briefKo": "가장 오래된 채용 가이드(에디터 픽 2026년 6월 2일)를 최신 수수료·에스크로 내용으로 고치고 채용 페이지와 연결한다.",
    "kpi": "Five refreshed guides with new examples and internal links",
    "kpiKo": "새 예시와 내부 링크를 넣은 가이드 5편 갱신",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "linkedin-paid": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The posting asks for paid campaigns on LinkedIn and Google with cost per acquisition in check; start with two small LinkedIn tests aimed at teams hiring freelancers.",
    "briefKo": "공고는 링크드인·구글 유료 캠페인과 유입 단가 관리를 요구한다. 프리랜서를 뽑는 팀을 겨냥한 소액 링크드인 테스트 두 건으로 시작한다.",
    "kpi": "Cost per client signup below the target agreed with finance",
    "kpiKo": "재무와 정한 목표보다 낮은 고객 가입 단가",
    "gate": "Needs an ad budget and a LinkedIn ad account.",
    "gateKo": "광고 예산과 링크드인 광고 계정이 필요하다.",
    "url": "/market-research/channels"
  },
  "freelancer-seed": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Bring skilled freelancers in by sharing fresh briefs in two freelance communities and answering questions the same day.",
    "briefKo": "프리랜서 커뮤니티 두 곳에 새 공고를 공유하고 당일 답변하며 숙련 프리랜서 유입을 만든다.",
    "kpi": "Referral visits and freelancer signups from community posts",
    "kpiKo": "커뮤니티 게시글에서 나온 방문과 프리랜서 가입",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/communities"
  },
  "onboarding-email": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Write a three-step sequence for new signups on both sides and send it over ten days to move them to a first job post or first application.",
    "briefKo": "양쪽 신규 가입자에게 열흘간 보낼 3단계 메일을 만들어 첫 공고나 첫 지원으로 이끈다.",
    "kpi": "Activation rate of new signups against the baseline",
    "kpiKo": "기준선 대비 신규 가입자 활성화율",
    "gate": "Needs sending access and signup consent data.",
    "gateKo": "메일 발송 권한과 가입 동의 데이터가 필요하다.",
    "url": "/"
  },
  "explainer-video": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Publish a two-minute walkthrough of escrow and payouts that answers the fee questions in writing, then cut three clips for social and ads.",
    "briefKo": "에스크로와 출금 과정을 2분 영상으로 만들어 수수료 질문에 답하고, 소셜·광고용 클립 세 개를 자른다.",
    "kpi": "Watch-through rate and signups from video viewers",
    "kpiKo": "영상 시청 지속률과 시청자 유입 가입",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "signup-test": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Test whether a three-field signup form lifts completion without hurting first-week activation.",
    "briefKo": "3개 항목 가입 폼이 첫 주 활성화를 해치지 않으면서 가입 완료율을 올리는지 본다.",
    "kpi": "Signup completion lift with activation held flat",
    "kpiKo": "활성화율을 유지한 가입 완료율 상승",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "monthly-forecast": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Each month pick the channels and one big bet for the next 30 days and share targets and owners.",
    "briefKo": "매달 다음 30일의 채널과 가장 큰 실험 하나를 정하고 목표와 담당자를 공유한다.",
    "kpi": "Monthly plan with a target for each channel",
    "kpiKo": "채널별 목표를 담은 월간 계획",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "activation-review": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Check what share of new signups post a job or apply in their first week and alert the team when it dips.",
    "briefKo": "신규 가입자가 첫 주에 공고를 올리거나 지원하는 비율을 보고, 떨어지면 팀에 알린다.",
    "kpi": "Weekly activation rate for new clients and freelancers",
    "kpiKo": "신규 고객·프리랜서의 주간 활성화율",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "referral-push": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Recruit ten freelance writers and career coaches into the affiliate program, which advertises up to 70% commission and $5,000 in milestone bonuses.",
    "briefKo": "최대 70% 커미션과 5천 달러 마일스톤 보너스를 내건 제휴 프로그램에 프리랜서 작가·커리어 코치 10명을 모집한다.",
    "kpi": "Affiliate-attributed signups and first funded contracts",
    "kpiKo": "제휴 링크로 들어온 가입과 첫 에스크로 결제",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "cac-dashboard": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Put cost per signup next to every channel so paid, organic and referral can be compared on one screen.",
    "briefKo": "채널마다 가입 단가를 붙여 유료·검색·추천 유입을 한 화면에서 비교한다.",
    "kpi": "One view of cost per signup and activation by channel",
    "kpiKo": "채널별 가입 단가와 활성화를 보여 주는 화면",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "googleads": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Move search budget toward keywords that produce client signups and pause keywords above the target cost per signup.",
    "briefKo": "고객 가입이 나오는 검색어로 예산을 옮기고 목표 가입 단가를 넘는 검색어를 줄인다.",
    "kpi": "Cost per client signup from search below target",
    "kpiKo": "검색 유입 고객 가입 단가가 목표 이하",
    "gate": "Needs Google Ads access and a PostHog conversion import.",
    "gateKo": "구글 광고 접근 권한과 PostHog 전환 연동이 필요하다.",
    "url": "/market-research/search"
  },
  "cohort-interview": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Talk to ten freelancers who signed up recently to learn what stalled their first application, then code the answers into three themes.",
    "briefKo": "최근 가입한 프리랜서 10명과 통화해 첫 지원이 막힌 이유를 듣고 세 가지 주제로 정리한다.",
    "kpi": "Ten interviews coded into three or fewer themes",
    "kpiKo": "인터뷰 10건을 3개 이하 주제로 정리",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/communities"
  },
  "checkout-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Show the 4.2% client service fee earlier on the payment screen and split traffic 50/50 for two weeks to see whether clarity reduces drop-off.",
    "briefKo": "결제 화면에서 4.2% 고객 서비스 수수료를 더 앞에 노출하고 2주간 반반으로 나눠 이탈 감소를 본다.",
    "kpi": "Payment completion rate and fee-related support contacts",
    "kpiKo": "결제 완료율과 수수료 관련 문의 건수",
    "gate": "Needs front-end change access and enough weekly payments for a read.",
    "gateKo": "프론트엔드 수정 권한과 판독할 만큼의 주간 결제량이 필요하다.",
    "url": "/reviews"
  },
  "channel-review": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "At day 60 rank every channel by activated signups and cost, then name the three to double down on for the next quarter.",
    "briefKo": "60일째에 모든 채널을 활성화 가입과 비용으로 줄 세우고 다음 분기에 집중할 세 채널을 정한다.",
    "kpi": "A ranked channel list and next-quarter budget split",
    "kpiKo": "채널 순위표와 다음 분기 예산 배분",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  }
};
