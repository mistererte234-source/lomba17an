'use client';

import { useCountdown } from '@/hooks/use-countdown';

interface CountdownProps {
  targetDate: string;
}

export function Countdown({ targetDate }: CountdownProps) {
  const { days, hours, minutes, seconds } = useCountdown(targetDate);

  const timeUnits = [
    { label: 'Hari', value: days },
    { label: 'Jam', value: hours },
    { label: 'Menit', value: minutes },
    { label: 'Detik', value: seconds },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {timeUnits.map((unit, idx) => (
        <div key={idx} className="flex flex-col items-center justify-center p-4 bg-zinc-900 rounded-2xl shadow-inner">
          <span className="text-4xl md:text-5xl font-black text-white tabular-nums tracking-tighter">
            {unit.value.toString().padStart(2, '0')}
          </span>
          <span className="text-sm font-medium text-zinc-400 mt-2 uppercase tracking-wider">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
