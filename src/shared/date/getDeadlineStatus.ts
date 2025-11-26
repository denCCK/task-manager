export function getDeadlineStatus(dateString: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const deadline = new Date(dateString);
  deadline.setHours(0, 0, 0, 0);

  const diffMs = deadline.getTime() - today.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  return diffDays;
}
