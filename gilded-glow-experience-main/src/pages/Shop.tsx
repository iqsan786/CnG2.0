import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import MoodFilter, { MoodCategory } from '@/components/MoodFilter';
import { useStore } from '@/contexts/StoreContext';

const Shop = () => {
  const [searchParams] = useSearchParams();
  const { products } = useStore();
  const [selectedMood, setSelectedMood] = useState<MoodCategory>('all');
  
  const moodFilter = searchParams.get('mood');
  const bestsellerFilter = searchParams.get('filter') === 'bestseller';

  // Initialize mood from URL params
  useMemo(() => {
    if (moodFilter && ['happy', 'sad', 'romantic', 'angry'].includes(moodFilter)) {
      setSelectedMood(moodFilter as MoodCategory);
    }
  }, [moodFilter]);

  const filteredProducts = useMemo(() => {
    let filtered = products;
    
    if (bestsellerFilter) {
      filtered = products.filter((p) => p.isBestSeller);
    } else if (selectedMood !== 'all') {
      filtered = products.filter((p) => p.mood === selectedMood);
    }
    
    return filtered;
  }, [products, selectedMood, bestsellerFilter]);

  const moodNames: Record<string, string> = {
    happy: 'Happy',
    sad: 'Calm',
    romantic: 'Romantic',
    angry: 'Bold',
  };

  let pageTitle = 'All Candles';
  let pageDescription = 'Explore our collection of handcrafted luxury candles';

  if (selectedMood !== 'all') {
    pageTitle = `${moodNames[selectedMood]} Collection`;
    pageDescription = `Candles crafted to evoke ${moodNames[selectedMood]?.toLowerCase()} feelings`;
  } else if (bestsellerFilter) {
    pageTitle = 'Best Sellers';
    pageDescription = 'Our most loved fragrances, chosen by our community';
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-32 pb-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-light tracking-[0.15em] text-primary mb-4">
              {pageTitle}
            </h1>
            <p className="text-foreground/60 font-light tracking-wide">
              {pageDescription}
            </p>
            <div className="luxury-divider mt-6" />
          </motion.div>

          {/* Category Filter */}
          {!bestsellerFilter && (
            <MoodFilter selectedMood={selectedMood} onMoodChange={setSelectedMood} />
          )}

          <AnimatePresence mode="wait">
            {filteredProducts.length > 0 ? (
              <motion.div
                key={selectedMood}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8"
              >
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="text-center py-16"
              >
                <p className="text-foreground/60 font-light text-lg">
                  No candles found in this collection.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Shop;
