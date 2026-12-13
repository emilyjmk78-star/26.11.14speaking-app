-- EJ English 진단 테스트 데이터베이스 표
-- Cloudflare D1 콘솔에 이 내용을 통째로 붙여 넣고 실행하세요.
CREATE TABLE IF NOT EXISTS codes (
  code          TEXT PRIMARY KEY,   -- EJ-4827
  memo          TEXT,               -- 관리자 메모 (예: 인스타 아이디)
  created_at    TEXT NOT NULL,
  used_at       TEXT,               -- 제출 시각. 비어 있으면 '미사용'
  student_name  TEXT,
  student_grade TEXT,
  answers       TEXT,               -- [3,1,2,...] 25개
  score         INTEGER,
  level         INTEGER
);
CREATE TABLE IF NOT EXISTS attempts (
  key TEXT NOT NULL,                -- 잘못 입력한 기록 (무작위 대입 막기)
  ts  INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_attempts ON attempts (key, ts);
