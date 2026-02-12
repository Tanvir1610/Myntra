/**
 * EXAMPLE: How to integrate Recently Viewed tracking
 * 
 * This example shows how to add a product to the recently viewed list
 * when the user views a product detail page.
 * 
 * The Recently Viewed feature:
 * - Tracks products when users open the detail view
 * - Stores data locally in AsyncStorage for offline access
 * - Prevents duplicate entries automatically
 * - Shows most recently viewed items first
 * - Limits storage to 20 items max
 * - Displays in horizontal carousel on home screen
 */

import React, { useEffect } from 'react';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed';

// Example of a Product Detail Screen
export const ProductDetailExample = ({ productId }: { productId: string }) => {
  const { addProduct } = useRecentlyViewed();

  // Example product data (would normally come from API)
  const productData = {
    _id: productId,
    name: 'Premium Cotton T-Shirt',
    price: 599,
    image: 'https://example.com/image.jpg',
    rating: 4.5,
    discount: 20,
  };

  // Track product view when component mounts
  // The product will be:
  // - Added to recently viewed storage
  // - Moved to the top if already exists (no duplicates)
  // - Timestamped with current time
  useEffect(() => {
    const trackProductView = async () => {
      await addProduct({
        _id: productData._id,
        name: productData.name,
        price: productData.price,
        image: productData.image,
        rating: productData.rating,
        discount: productData.discount,
      });
    };

    trackProductView();
  }, [productId, addProduct]);

  return (
    // Your product detail UI here
    null
  );
};

/**
 * INTEGRATION GUIDE:
 * 
 * 1. In your product detail/product page component, import the hook:
 *    import { useRecentlyViewed } from '../hooks/useRecentlyViewed';
 * 
 * 2. Call the hook to get available functions:
 *    const { addProduct, removeProduct, items, isLoading, clear } = useRecentlyViewed();
 * 
 * 3. When the product details are loaded, track the view:
 *    useEffect(() => {
 *      if (product) {
 *        addProduct({
 *          _id: product._id,
 *          name: product.name,
 *          price: product.price,
 *          image: product.image,
 *          rating: product.rating,        // optional
 *          discount: product.discount,    // optional
 *        });
 *      }
 *    }, [product._id, addProduct]);
 * 
 * 4. Optional - Add remove button (view on home page):
 *    <TouchableOpacity onPress={() => removeProduct(productId)}>
 *      <Icon name="close" />
 *    </TouchableOpacity>
 * 
 * AVAILABLE HOOK FUNCTIONS:
 * - addProduct(product): Add a product to recently viewed
 * - removeProduct(productId): Remove a specific product
 * - clear(): Clear all recently viewed items
 * - items: Array of recently viewed products (sorted by most recent first)
 * - isLoading: Boolean indicating if items are loading
 * 
 * FEATURES:
 * ✓ Automatic duplicate prevention - re-viewing moves item to top
 * ✓ Chronological ordering - most recent always first
 * ✓ Local persistence - works offline with AsyncStorage
 * ✓ Storage limit - keeps only 20 most recent items
 * ✓ Horizontal carousel - displays beautifully on home screen
 * ✓ Remove functionality - users can delete items individually
 */
