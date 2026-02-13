export function getDisplayName(user) {
  if (!user) return "Unknown";
  const first = user.firstName ?? "";
  const last = user.lastName ?? "";
  const full = [first, last].filter(Boolean).join(" ").trim();
  if (full) return full;
  if (user.username) return user.username;
  if (user.email) return user.email;
  return "Unknown";
}
