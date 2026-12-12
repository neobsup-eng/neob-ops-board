// NEO-B BIZ ACADEMY 실전 운영보드 데이터 — 숫자 갱신은 이 파일만 고친다 (index.html은 그대로)
// 날짜는 모두 "YYYY-MM-DD". 숫자를 못 읽은 칸은 null (화면에 "-"로 표시, 지어서 채우지 않는다)
const BOARD = {
  updated: "2026-12-12 11:42",
  office: "부동산이즈 부동산중개법인",

  // 채널 기본 정보. opened = 개설일(이 날이 D+0), 개설 전이면 null
  channels: {
    blog: { handle: "budongsanis", url: "https://blog.naver.com/budongsanis", opened: "2026-12-07" },
    ig:   { handle: "@neob_zip", url: "https://www.instagram.com/neob_zip/", opened: "2026-12-07" },
    ig2:  { handle: "@bdseasy.com_official", url: "https://www.instagram.com/bdseasy.com_official/", opened: "2026-12-12", title: "부동산이지 홍보용 · 6채널 합계 제외" },
    th:   { handle: "@neob_zip", url: "https://www.threads.com/@neob_zip", opened: "2026-12-07" },
    tt:   { handle: "@neob_zip", url: "https://www.tiktok.com/@neob_zip", opened: "2026-12-07" },
    yt:   { handle: "@neob_zip", url: "https://www.youtube.com/@neob_zip", opened: "2026-12-07", title: "조영준 l 부동산 전문가" },
    clip: { handle: "@neob_zip", url: "https://clip.naver.com/@neob_zip", opened: "2026-12-07" }
  },

  // 셋팅 체크리스트: [할 일, 완료일(안 했으면 null)] — 매뉴얼 목차와 같은 순서
  setup: {
    blog: [["네이버 단체아이디(budongsanis)로 블로그 열기", "2026-12-07"], ["블로그 이름·별명·소개글", null], ["프로필 사진·대표 이미지", null], ["카테고리 만들기", null], ["첫 글 발행", "2026-12-08"]],
    ig:   [["회사 지메일로 가입", "2026-12-07"], ["사용자 이름·프로필 사진·소개·링크", null], ["프로페셔널 계정(비즈니스)으로 전환", null], ["페이스북 페이지 연결 (성과 자동 수집용)", null], ["첫 게시물", null], ["첫 릴스", "2026-12-08"]],
    ig2:  [["부동산이지 홍보용 계정 만들기", "2026-12-12"], ["이름·소개글", "2026-12-12"], ["프로필 사진·링크(가입 주소)", null], ["프로페셔널 계정(비즈니스)으로 전환", null], ["첫 릴스", null]],
    th:   [["인스타 계정으로 스레드 가입", "2026-12-07"], ["프로필 가져오기·소개", null], ["첫 글", "2026-12-08"]],
    tt:   [["회사 지메일로 가입", "2026-12-07"], ["사용자 이름·프로필 사진·소개", null], ["비즈니스 계정으로 전환", null], ["첫 영상", "2026-12-08"]],
    yt:   [["관리자 초대 메일 수락 (회사 지메일)", "2026-12-07"], ["채널 이름·핸들 변경", "2026-12-07"], ["프로필 사진·배너", null], ["채널 설명·링크", null], ["첫 쇼츠", "2026-12-08"], ["첫 롱폼", null]],
    clip: [["neob_zip으로 클립 시작", "2026-12-07"], ["프로필 사진·소개", null], ["첫 클립", "2026-12-08"]]
  },

  // 날짜별 누적 숫자: { d: 날짜, f: 팔로워(구독자·이웃), p: 게시물 수, v: 누적 조회 }
  daily: {
    blog: [
      { d: "2026-12-07", f: 1, p: 0, v: 10 },
      { d: "2026-12-08", f: 1, p: 1, v: 14 },
      { d: "2026-12-09", f: 1, p: 2, v: 22 },
      { d: "2026-12-10", f: 1, p: 5, v: 28 },
      { d: "2026-12-11", f: 1, p: 7, v: 37 },
      { d: "2026-12-12", f: 3, p: 7, v: 52 }
    ],
    ig: [
      { d: "2026-12-07", f: 0, p: 0, v: 0 },
      { d: "2026-12-08", f: 0, p: 1, v: null },
      { d: "2026-12-09", f: 0, p: 2, v: null },
      { d: "2026-12-10", f: 7, p: 3, v: null },
      { d: "2026-12-11", f: 19, p: 4, v: null },
      { d: "2026-12-12", f: 34, p: 4, v: null }
    ],
    ig2: [
      { d: "2026-12-12", f: 0, p: 0, v: 0 }
    ],
    th: [
      { d: "2026-12-07", f: 0, p: 0, v: 0 },
      { d: "2026-12-08", f: 0, p: 1, v: null },
      { d: "2026-12-09", f: 0, p: 3, v: null },
      { d: "2026-12-10", f: 2, p: 5, v: null },
      { d: "2026-12-11", f: 2, p: 8, v: null },
      { d: "2026-12-12", f: 3, p: 10, v: null }
    ],
    tt: [
      { d: "2026-12-07", f: 0, p: 0, v: 0 },
      { d: "2026-12-08", f: 0, p: 1, v: null },
      { d: "2026-12-10", f: 8, p: 3, v: null },
      { d: "2026-12-11", f: 11, p: 4, v: null },
      { d: "2026-12-12", f: 11, p: 4, v: null }
    ],
    yt: [
      { d: "2026-12-07", f: null, p: 0, v: 0 },
      { d: "2026-12-08", f: null, p: 1, v: 4 },
      { d: "2026-12-09", f: null, p: 2, v: 1100 },
      { d: "2026-12-10", f: 1, p: 3, v: 1298 },
      { d: "2026-12-11", f: 2, p: 5, v: 3041 }
    ],
    clip: [
      { d: "2026-12-07", f: 0, p: 0, v: 0 },
      { d: "2026-12-08", f: 0, p: 1, v: null },
      { d: "2026-12-09", f: 0, p: 2, v: null },
      { d: "2026-12-10", f: 0, p: 3, v: null },
      { d: "2026-12-11", f: 0, p: 4, v: null },
      { d: "2026-12-12", f: 0, p: 4, v: null }
    ]
  },

  // 게시물별 성과: { date, title, url, views, likes, comments, type: "쇼츠"|"롱폼"|"릴스"|"게시물"|... }
  posts: {
    blog: [{ date: "2026-12-08", title: "등기부등본 보는 법, 이 단어 보이면 전세 계약 멈추세요 (근린생활시설. 가압류. 임차권 등기)", url: "https://blog.naver.com/budongsanis/224508854860", views: null, likes: null, comments: null, type: "글" }],
    ig2:  [],
    ig:   [{ date: "2026-12-08", title: "중개사가 괜찮다고 해도, 등기부에 이 단어 있으면 계약금 보내면 안 됩니다", url: "https://www.instagram.com/neob_zip/reel/DgrvUUuvWn6/", views: null, likes: 0, comments: 0, type: "릴스" }],
    th:   [{ date: "2026-12-08", title: "오늘은 공인중개사들을 대상으로 창업 강의를 다녀왔어!", url: "https://www.threads.com/@neob_zip/post/Dgrvtu1GtPV", views: null, likes: null, comments: null, type: "글" }],
    tt:   [{ date: "2026-12-08", title: "등기부에 이 단어 보이면 계약하지 마세요 (릴스와 같은 영상)", url: "https://www.tiktok.com/@neob_zip", views: null, likes: null, comments: null, type: "영상" }],
    yt:   [{ date: "2026-12-08", title: "등기부에 이 단어 보이면 절대 계약하지 마세요", url: "https://www.youtube.com/shorts/JD6cGqP_Rmk", views: 4, likes: null, comments: null, type: "쇼츠" }],
    clip: [{ date: "2026-12-08", title: "중개사가 괜찮다고 해도, 등기부에 이 단어 있으면 계약금 보내면 안 됩니다", url: "https://clip.naver.com/@neob_zip", views: null, likes: null, comments: null, type: "클립" }]
  },

  // 운영 기록(증거): log.js가 채운다 (tools/ops_log.py add --public). 여기는 비워 둔다
  log: []
};
