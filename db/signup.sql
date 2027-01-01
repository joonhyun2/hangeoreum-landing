-- 사전 신청 테이블. Supabase의 SQL Editor에 붙여 넣고 한 번 실행한다.
create table public.signup (
  id bigint generated always as identity primary key,
  email text not null unique check (email = lower(email)),
  offer_answer text not null check (offer_answer in ('yes', 'no')),
  offer_price integer not null,
  utm_source text,
  utm_campaign text,
  utm_content text,
  created_at timestamptz not null default now()
);

-- 브라우저에서는 아무도 읽거나 쓸 수 없고, 우리 서버만 저장할 수 있다.
alter table public.signup enable row level security;
revoke all on public.signup from anon, authenticated;
grant select, insert, update on public.signup to service_role;
