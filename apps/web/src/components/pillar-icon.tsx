/* eslint-disable @next/next/no-img-element */
export function PillarIcon({ icon, size = 56 }: { icon: string; size?: number }) {
  return <img src={`/img/pillars/${icon}.svg`} alt="" width={size} height={size} style={{ width: size, height: size }} />;
}
