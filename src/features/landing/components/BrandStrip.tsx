import { BoltIcon } from '@/components/ui';
import { STRIP_ITEMS } from '../data/content';

export const BrandStrip = () => (
  <div className="bg-brand-blue py-4 text-white">
    <ul className="mx-auto grid w-[min(1180px,92%)] grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:justify-between">
      {STRIP_ITEMS.map((item) => (
        <li key={item} className="flex items-center gap-2 text-xs font-bold tracking-wide">
          <BoltIcon className="size-3.5 shrink-0 text-[#FF6B70]" />
          {item}
        </li>
      ))}
    </ul>
  </div>
);
