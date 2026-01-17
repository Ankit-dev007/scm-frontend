import Link from 'next/link';

interface ProductCardProps {
  product: {
    _id: string;
    name: string;
    slug: string;
    price: number;
    mrp?: number;
    images: string[];
    category: {
        name: string;
    };
  };
}

const ProductCard = ({ product }: ProductCardProps) => {
  const discount = product.mrp && product.mrp > product.price 
    ? Math.round(((product.mrp - product.price) / product.mrp) * 100) 
    : 0;

  return (
    <Link href={`/product/${product.slug}`} className="block group">
      <div className="flex flex-col bg-white rounded-2xl overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-shadow hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)]">
        
        {/* Image Container */}
        <div className="relative aspect-[3/4] w-full bg-gray-50 overflow-hidden">
          {product.images?.[0] ? (
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    const fallback = 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=400&auto=format&fit=crop';
                    if (target.src !== fallback) {
                        target.src = fallback;
                    }
                }}
              />
          ) : (
              <div className="flex items-center justify-center h-full bg-gray-50">
                  <span className="text-gray-300 text-xs">No Image</span>
              </div>
          )}
          
          {/* Discount Badge */}
           {discount > 0 && (
             <div className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-md shadow-sm">
                 {discount}% OFF
             </div>
            )}
        </div>
        
        {/* Content */}
        <div className="p-3.5">
          {/* Product Name */}
          <h3 className="text-[13px] text-gray-800 leading-snug mb-2 font-medium line-clamp-2 min-h-[2.6em]">
            {product.name}
          </h3>
          
          {/* Price Block */}
          <div className="flex items-center gap-2">
            <span className="text-base font-bold text-gray-900">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.mrp && product.mrp > product.price && (
                <span className="text-xs text-gray-400 line-through">
                    ₹{product.mrp.toLocaleString('en-IN')}
                </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
