interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
}

export function BrandMark({ size = 'md', variant = 'dark' }: BrandMarkProps) {
  const dimensions =
    size === 'sm'
      ? 'w-11 h-11 rounded-xl'
      : size === 'lg'
        ? 'w-16 h-16 rounded-xl'
        : 'w-12 h-12 sm:w-14 sm:h-14 rounded-xl';

  const bg =
    variant === 'light'
      ? 'bg-[#181818] border-[#F00606] text-white'
      : 'bg-[#242424] border-[#F00606] text-white';

  return (
    <span
      className={`inline-flex flex-col items-center justify-center ${dimensions} ${bg} border-2 shadow-sm shrink-0 select-none relative overflow-hidden`}
      aria-hidden="true"
    >
      <span
        className={`h-0.5 rounded-full bg-[#F00606] mb-0.5 ${
          size === 'sm' ? 'w-4' : size === 'lg' ? 'w-7' : 'w-5'
        }`}
      />
      <span
        className={`font-display font-extrabold leading-none tracking-tight ${
          size === 'sm' ? 'text-[10px]' : size === 'lg' ? 'text-sm' : 'text-xs'
        }`}
      >
        A&amp;E
      </span>
    </span>
  );
}
