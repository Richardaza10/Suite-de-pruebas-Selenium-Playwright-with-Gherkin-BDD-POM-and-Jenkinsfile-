export function buildRandomUser(prefix = 'qa_user') {
  const unique = `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  const suffix = Math.random().toString(36).slice(2, 8);
  return {
    username: `${prefix}_${unique}`,
    password: `Pass!${suffix}9`,
  };
}
