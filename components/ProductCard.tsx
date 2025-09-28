import Image from 'next/image';
import { PRODUCT_CARD_CONSTANTS } from '@/utils/constants';
import { cardType, Category, Product } from '@/utils/types';



interface ProductCardProps {
  product: Product;
  cardType?: cardType;
}

export default function ProductCard({ product, cardType: cardTypeProp = cardType.BASIC }: ProductCardProps) {
  
  const getCardSize = (cardTypeProp: cardType): string => {
    switch (cardTypeProp) {
      case cardType.BASIC:
        return 'w-72 h-128';
      case cardType.DETAILED:
        return 'w-72 h-160';
      default:
        return 'w-72 h-128';
    }
  };

 
  const getCategoryBackgroundColor = (category: Category): string => {
    switch (category) {
      case Category.MEN:
        return PRODUCT_CARD_CONSTANTS.MEN_COLOR_HEX_CODE;
      case Category.WOMEN:
        return PRODUCT_CARD_CONSTANTS.WOMEN_COLOR_HEX_CODE;
      default:
        return '#6B7280';
    }
  };

  const cardSize = getCardSize(cardTypeProp);
  const categoryBackgroundColor = getCategoryBackgroundColor(product.category);

  const displayDescription = (cardTypeProp === cardType.DETAILED)
    ? product.description
    : product.description.length > PRODUCT_CARD_CONSTANTS.MAX_DESCRIPTION_LENGTH 
      ? product.description.substring(0, PRODUCT_CARD_CONSTANTS.MAX_DESCRIPTION_LENGTH) + '...'
      : product.description;
  

  const displayTitle = (cardTypeProp === cardType.DETAILED)
    ? product.title
    : product.title.length > PRODUCT_CARD_CONSTANTS.MAX_TITLE_LENGTH 
      ? product.title.substring(0, PRODUCT_CARD_CONSTANTS.MAX_TITLE_LENGTH) + '...'
      : product.title;

  return (
    <div className={`${cardSize} bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300`}>

     <div className="px-4 py-3 min-h-[110px] bg-white">
        <h3 className="font-semibold text-lg text-center text-gray-800">
          {displayTitle}
        </h3>
      </div>
      
      <div className="bg-white p-8 flex items-center justify-center">
        <div className="relative w-48 h-48">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain"
            sizes="192px"
          />
        </div>
      </div>
      

      
      
      <div 
        className={`${cardTypeProp === cardType.BASIC ? 'min-h-[150px]' : 'min-h-[280px]'} rounded-lg px-4 py-3 flex flex-col justify-start`}
        style={{ backgroundColor: categoryBackgroundColor }}
      >
        <div className="mb-2">
          <p className={`text-xl text-center font-bold text-blue-600`}>
            Rs {product.price.toFixed(2)}
          </p>
        </div>
        <div>
          <p className="text-sm text-center text-black">
            {displayDescription}
          </p>
        </div>
      </div>
    </div>
  );
}
