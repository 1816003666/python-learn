-- 诊断 signUp 失败：列出 auth.users 和 profiles 状态
select 'auth.users' as source, count(*) as cnt from auth.users
union all
select 'profiles', count(*) from public.profiles;

-- 看具体内容（看是否有残留 / username 长度问题）
select
  au.id,
  au.email,
  au.created_at,
  p.username as profile_username
from auth.users au
left join public.profiles p on p.id = au.id
order by au.created_at desc
limit 20;
