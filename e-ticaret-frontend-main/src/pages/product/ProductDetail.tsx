import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/Button';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { addToCart } from '@/store/slices/cartSlice';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchProductById } from '@/services/products';
import { fetchReviewsByProductId, createReview, updateReview, deleteReview } from '@/services/reviews';
import { QUERY_KEYS } from '@/constants/queryKeys';
import { ROUTE_PATHS } from '@/constants/routes';
import { Skeleton } from '@/components/ui/skeleton';
import { extractErrorMessage } from '@/lib/error-handler';
import { toast } from '@/lib/toast';
import type { ReviewSchema } from '@/types/schemas';
import { ProductGallery } from '@/components/product/ProductGallery';
import { PricingCard } from '@/components/product/PricingCard';
import { ProductTabs } from '@/components/product/ProductTabs';

export const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const productId = Number(id);
  const queryClient = useQueryClient();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const cartItems = useAppSelector((state) => state.cart.items);

  const { data: product, isLoading: isProductLoading, isError: isProductError } = useQuery({
    queryKey: QUERY_KEYS.product(productId),
    queryFn: () => fetchProductById(productId),
    enabled: !!productId,
  });

  const { data: reviews = [], isLoading: isReviewsLoading } = useQuery({
    queryKey: QUERY_KEYS.reviews(productId),
    queryFn: () => fetchReviewsByProductId(productId),
    enabled: !!productId,
  });

  const [submitError, setSubmitError] = useState<string | null>(null);

  const createReviewMutation = useMutation({
    mutationFn: (data: ReviewSchema) => createReview(productId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.reviews(productId) });
      setSubmitError(null);
    },
    onError: (error) => {
      setSubmitError(extractErrorMessage(error));
    },
  });

  const deleteReviewMutation = useMutation({
    mutationFn: deleteReview,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.reviews(productId) });
    },
    onError: (error) => {
      toast.error(extractErrorMessage(error, 'Unable to delete review.'));
    },
  });

  const updateReviewMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: ReviewSchema }) =>
      updateReview(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.reviews(productId) });
    },
    onError: (error) => {
      toast.error(extractErrorMessage(error, 'Unable to update review.'));
    },
  });

  const highestRatedReview = React.useMemo(() => {
    if (!reviews || reviews.length === 0) return null;
    return reviews.reduce((prev, current) => (prev.rating > current.rating ? prev : current), reviews[0]);
  }, [reviews]);

  const handleReviewSubmit = (data: ReviewSchema) => {
    createReviewMutation.mutate(data);
  };

  const handleReviewEdit = (id: number, data: { rating: number; content: string }) => {
    updateReviewMutation.mutate({ id, data });
  };

  const handleReviewDelete = (id: number) => {
    deleteReviewMutation.mutate(id);
  };

  const handleAddToCart = () => {
    if (!product) return;
    
    if (!isAuthenticated) {
      navigate(ROUTE_PATHS.login);
      return;
    }
    
    // Check if product already exists in cart
    const existingItem = cartItems.find(item => item.id === product.id);
    
    if (existingItem) {
      toast.warning('This product is already in your cart!');
      return;
    }
    
    const cartProduct = {
      id: product.id,
      title: product.title,
      category: product.category,
      price: product.price,
      discount_price: product.discount_price,
      image: product.images[0],
      short_description: product.short_description,
    };
    dispatch(addToCart(cartProduct));
    toast.success('Product added to cart!');
  };

  const handleReadDocs = () => {
    if (!product) return;
    navigate(`${ROUTE_PATHS.docs}?productId=${product.id}`);
  };

  if (isProductLoading) {
    return (
      <div className="container mx-auto px-4 py-12 min-h-screen">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-7 space-y-8">
            <Skeleton className="w-full aspect-video rounded-3xl" />
            <div className="flex gap-4">
              <Skeleton className="w-24 h-24 rounded-xl" />
              <Skeleton className="w-24 h-24 rounded-xl" />
              <Skeleton className="w-24 h-24 rounded-xl" />
            </div>
            <div className="space-y-4">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-40 w-full" />
            </div>
          </div>
          <div className="lg:col-span-5">
            <Skeleton className="h-[600px] w-full rounded-3xl" />
          </div>
        </div>
      </div>
    );
  }

  if (isProductError || !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-gray-900 dark:text-white">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Button onClick={() => navigate(ROUTE_PATHS.products)}>Back to Products</Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 pb-12 pt-6 min-h-screen">
      <Button
        variant="ghost"
        onClick={() => navigate(ROUTE_PATHS.products)}
        className="mb-6 pl-0 hover:bg-transparent hover:text-indigo-600 dark:hover:text-indigo-400"
      >
        <ArrowRight size={16} className="rotate-180 mr-2" /> Back to Products
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Content: Gallery & Tabs */}
        <div className="lg:col-span-7">
          <ProductGallery images={product.images} title={product.title} />
          
          <ProductTabs 
            product={product}
            reviews={reviews}
            isReviewsLoading={isReviewsLoading}
            isAuthenticated={isAuthenticated}
            user={user}
            highestRatedReview={highestRatedReview}
            onReviewSubmit={handleReviewSubmit}
            isReviewSubmitting={createReviewMutation.isPending}
            reviewSubmitError={submitError}
            onReviewEdit={handleReviewEdit}
            onReviewDelete={handleReviewDelete}
          />
        </div>

        {/* Right Purchase Area */}
        <div className="lg:col-span-5">
          <PricingCard product={product} onAddToCart={handleAddToCart} onReadDocs={handleReadDocs} />
        </div>
      </div>
    </div>
  );
};