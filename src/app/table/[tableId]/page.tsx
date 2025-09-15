import { Suspense } from 'react';
import { FoodItemCard } from '@/components/menu/FoodItemCard';
import { getCategories, getMenuItems } from '@/lib/data';
import { PageHeader } from '@/components/layout/PageHeader';
import { CategoryTabs } from '@/components/menu/CategoryTabs';
import { Skeleton } from '@/components/ui/skeleton';
import { RecommendationDialog } from '@/components/ai/RecommendationDialog';

export default function TableOrderPage({
  params,
  searchParams,
}: {
  params: { tableId: string };
  searchParams?: { category?: string };
}) {
  const categories = getCategories();
  const currentCategory = searchParams?.category;

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader title="Chai Nashta Wala" />
      <main className="flex-1">
        <section className="py-8 md:py-12">
          <div className="container mx-auto px-4">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
              <div className="text-center sm:text-left">
                <h1 className="text-4xl font-headline font-bold">
                  Order for Table {params.tableId}
                </h1>
                <p className="text-muted-foreground">Browse the menu and add items to your cart.</p>
              </div>
              <RecommendationDialog />
            </div>
            <Suspense fallback={<p>Loading categories...</p>}>
              <CategoryTabs categories={categories} />
            </Suspense>
          </div>
        </section>

        <section className="pb-12 md:pb-24">
          <div className="container mx-auto px-4">
            <Suspense fallback={<MenuGridSkeleton />}>
              <MenuGrid category={currentCategory} />
            </Suspense>
          </div>
        </section>
      </main>
    </div>
  );
}

function MenuGrid({ category }: { category?: string }) {
  const items = getMenuItems(category);

  if (items.length === 0) {
    return <p>No items found in this category.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 fade-in">
      {items.map((item) => (
        <FoodItemCard key={item.id} item={item} />
      ))}
    </div>
  );
}

function MenuGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="flex flex-col space-y-3">
          <Skeleton className="h-[200px] w-full rounded-xl" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-[250px]" />
            <Skeleton className="h-4 w-[200px]" />
          </div>
        </div>
      ))}
    </div>
  );
}
