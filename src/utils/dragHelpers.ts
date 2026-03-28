export const checkOverlap = (point: { x: number; y: number }, target: HTMLElement) => {
  const rect = target.getBoundingClientRect();
  return (
    point.x >= rect.left &&
    point.x <= rect.right &&
    point.y >= rect.top &&
    point.y <= rect.bottom
  );
};
