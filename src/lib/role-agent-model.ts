type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "seo-loop",
    "name": [
      "Organic page loop",
      "오거나이닉 페이지 개선 루프"
    ],
    "steps": [
      "Pull underperforming job, hire and blog pages from search data, rewrite titles and intros around one skill or question, then request indexing and track clicks.",
      "검색 데이터에서 부진한 공고·채용·블로그 페이지를 골라 제목과 도입부를 하나의 기술·질문에 맞게 고치고 색인을 요청한 뒤 클릭을 추적한다."
    ],
    "measurement": [
      "Impressions, clicks and signups from organic job and hire pages",
      "오거나이닉 공고·채용 페이지의 노출, 클릭, 가입"
    ],
    "channels": [
      "searchconsole",
      "docs",
      "analytics"
    ]
  },
  {
    "id": "paid-loop",
    "name": [
      "Paid acquisition test loop",
      "유료 유입 테스트 루프"
    ],
    "steps": [
      "Launch one small campaign per channel on a single audience, read cost per signup at a set spend, then move budget to the winner or stop it.",
      "채널마다 단일 타깃으로 소액 캠페인을 열고 정해진 지출에서 가입 단가를 읽은 뒤 이긴 쪽에 예산을 옮기거나 멈춘다."
    ],
    "measurement": [
      "Cost per signup, signup-to-activation rate and spend by channel",
      "채널별 가입 단가, 가입 후 활성화율, 지출"
    ],
    "channels": [
      "googleads",
      "analytics",
      "experiment"
    ]
  },
  {
    "id": "activation-loop",
    "name": [
      "Signup activation loop",
      "가입 활성화 루프"
    ],
    "steps": [
      "Watch new signups until their first job post or first application, test one onboarding or signup change at a time, and roll the winner out.",
      "신규 가입자가 첫 공고나 첫 지원에 이르는지 지켜보고, 온보딩이나 가입 변경을 하나씩 시험해 이긴 안을 적용한다."
    ],
    "measurement": [
      "First-week activation rate and time to first job post or application",
      "첫 주 활성화율과 첫 공고·지원까지 걸린 시간"
    ],
    "channels": [
      "analytics",
      "experiment",
      "product"
    ]
  },
  {
    "id": "lifecycle-loop",
    "name": [
      "Lifecycle email loop",
      "라이프사이클 이메일 루프"
    ],
    "steps": [
      "Segment new signups by role and send a three-step sequence, then prune steps that do not move activation.",
      "신규 가입자를 역할별로 나눠 3단계 메일을 보내고 활성화를 움직이지 못하는 단계는 덜어낸다."
    ],
    "measurement": [
      "Open, click and activation by email step",
      "이메일 단계별 오픈, 클릭, 활성화"
    ],
    "channels": [
      "hubspot",
      "gmail",
      "analytics"
    ]
  },
  {
    "id": "partner-loop",
    "name": [
      "Affiliate and community loop",
      "제휴·커뮤니티 루프"
    ],
    "steps": [
      "Find freelance communities and affiliate partners, give each a tracked link and fresh briefs, and follow up weekly on what they send.",
      "프리랜서 커뮤니티와 제휴 파트너를 찾아 추적 링크와 새 공고를 건네고, 보내온 유입을 매주 살핀다."
    ],
    "measurement": [
      "Referral visits, signups and first funded contracts by partner",
      "파트너별 추천 방문, 가입, 첫 결제"
    ],
    "channels": [
      "instagram",
      "reddit",
      "discord"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "baseline": "activation-loop",
  "seo-audit": "seo-loop",
  "fee-note": "activation-loop",
  "weekly-report": "paid-loop",
  "category-prune": "seo-loop",
  "blog-refresh": "seo-loop",
  "linkedin-paid": "paid-loop",
  "freelancer-seed": "partner-loop",
  "onboarding-email": "lifecycle-loop",
  "explainer-video": "seo-loop",
  "signup-test": "activation-loop",
  "monthly-forecast": "paid-loop",
  "activation-review": "activation-loop",
  "referral-push": "partner-loop",
  "cac-dashboard": "paid-loop",
  "googleads": "paid-loop",
  "cohort-interview": "activation-loop",
  "checkout-test": "activation-loop",
  "channel-review": "paid-loop"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
