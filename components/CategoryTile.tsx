import Link from 'next/link';
import { PRODUCT_CARD_CONSTANTS } from '@/utils/constants';
import { CategoryType } from '@/utils/types';

interface CategoryTileProps {
  title: string;
  href: string;
  type: CategoryType;
}

export default function CategoryTile({ title, href, type }: CategoryTileProps) {
  const getBackgroundColor = (categoryType: CategoryType): string => {
    switch (categoryType) {
      case CategoryType.MEN:
        return PRODUCT_CARD_CONSTANTS.MEN_COLOR_HEX_CODE;
      case CategoryType.WOMEN:
        return PRODUCT_CARD_CONSTANTS.WOMEN_COLOR_HEX_CODE;
      default:
        return PRODUCT_CARD_CONSTANTS.MEN_COLOR_HEX_CODE;
    }
  };

  const backgroundColor = getBackgroundColor(type);

  return (
    <Link 
      href={href}
      className="text-white text-xl font-semibold px-8 py-12 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center min-h-[120px] hover:opacity-90"
      style={{ backgroundColor }}
    >
      {title}
    </Link>
  );
}
