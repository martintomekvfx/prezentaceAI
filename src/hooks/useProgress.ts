export function useProgress(current: number, total: number) {
  return total > 1 ? (current / (total - 1)) * 100 : 0
}
