import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Gift, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useStore } from '@/contexts/StoreContext';
import { useAuth } from '@/contexts/Authcontext';
import { toast } from 'sonner';
import { Lock } from 'lucide-react';

import candle1 from '@/assets/candle-1.jpg';
import candle2 from '@/assets/candle-2.jpg';
import candle3 from '@/assets/candle-3.jpg';
import candle4 from '@/assets/candle-4.jpg';

const imageMap: Record<string, string> = {
  '/candle-1.jpg': candle1,
  '/candle-2.jpg': candle2,
  '/candle-3.jpg': candle3,
  '/candle-4.jpg': candle4,
};

const Rewards = () => {
  const { products, addToCart } = useStore();
  const { user, loginUser } = useAuth();

  const rewardPoints = user?.rewardPoints || 0;

  // Reward-eligible candles with points required
  const rewardCandles = products.slice(0, 6).map((product, index) => ({
    ...product,
    pointsRequired: (index + 1) * 100 + 200, // 300, 400, 500, 600, 700, 800 points
  }));

  const handleRedeem = async (candle: typeof rewardCandles[0]) => {
    if (!user) {
      toast.error("Please login to redeem rewards");
      return;
    }

    if (rewardPoints >= candle.pointsRequired) {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:5000/api/user/deduct-points", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
          },
          body: JSON.stringify({ points: candle.pointsRequired }),
        });

        if (!response.ok) {
          const errorMsg = response.status === 404
            ? "API endpoint not found. Please ensure the backend is restarted."
            : `Server error: ${response.status}`;
          toast.error(errorMsg);
          return;
        }

        const result = await response.json();

        if (result.success) {
          addToCart(candle, 0); // Add to cart with price 0
          if (result.user) loginUser(token || "", result.user); // Update local user state
          toast.success(`${candle.name} added to cart for free! ✨`);
        } else {
          toast.error(result.message || "Failed to redeem points");
        }
      } catch (error) {
        console.error("Redemption error:", error);
        toast.error("An error occurred during redemption");
      }
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-32 pb-24 px-6">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-light tracking-[0.15em] text-primary mb-4">
              Reward Points
            </h1>
            <p className="text-foreground/60 font-light tracking-wide mb-6">
              Redeem your points for exclusive candles
            </p>
            <div className="luxury-divider mt-6" />
          </motion.div>

          {/* Points Balance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="luxury-card p-8 text-center mb-16 max-w-md mx-auto"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <Star size={32} className="text-primary fill-primary" />
              <span className="text-5xl font-light text-primary">{rewardPoints}</span>
            </div>
            <p className="text-foreground/60 font-light tracking-wide">
              Your Reward Points Balance
            </p>
            {!user && (
              <p className="text-primary/60 text-sm mt-4">
                <Link to="/auth" className="underline hover:text-primary transition-colors">
                  Sign up
                </Link>{' '}
                to start earning points!
              </p>
            )}
          </motion.div>

          {/* How to Earn */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-16"
          >
            <h2 className="text-2xl font-light tracking-[0.15em] text-primary mb-8 text-center">
              How to Earn Points
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="luxury-card p-6 text-center">
                <Gift size={28} className="text-primary mx-auto mb-4" />
                <h3 className="text-foreground/80 font-light mb-2">Sign Up Bonus</h3>
                <p className="text-primary text-2xl font-light">+10 Points</p>
              </div>
              <div className="luxury-card p-6 text-center">
                <ShoppingBag size={28} className="text-primary mx-auto mb-4" />
                <h3 className="text-foreground/80 font-light mb-2">Every ₹1,000 Spent</h3>
                <p className="text-primary text-2xl font-light">+10 Points</p>
              </div>
              <div className="luxury-card p-6 text-center">
                <Star size={28} className="text-primary mx-auto mb-4" />
                <h3 className="text-foreground/80 font-light mb-2">Leave a Review</h3>
                <p className="text-primary text-2xl font-light">+25 Points</p>
              </div>
            </div>
          </motion.div>

          {/* Reward Candles Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h2 className="text-2xl font-light tracking-[0.15em] text-primary mb-8 text-center">
              Redeem Your Points
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {rewardCandles.map((candle, index) => {
                const imageSrc = imageMap[candle.image] || candle1;
                const canRedeem = rewardPoints >= candle.pointsRequired;

                return (
                  <motion.div
                    key={candle.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="luxury-card overflow-hidden group"
                  >
                    <div className="relative aspect-square overflow-hidden">
                      <Link to={`/product/${candle.id}`}>
                        <img
                          src={imageSrc}
                          alt={candle.name}
                          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${!canRedeem ? 'grayscale brightness-50' : ''}`}
                        />
                      </Link>

                      {!canRedeem && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-[2px]">
                          <Lock className="text-white/80 mb-2" size={32} />
                          <span className="text-white text-xs uppercase tracking-widest font-light">Locked</span>
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-light tracking-[0.1em] text-primary mb-2">
                        {candle.name}
                      </h3>
                      <p className="text-foreground/60 text-sm font-light mb-4 line-clamp-2">
                        {candle.description}
                      </p>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <Star size={16} className="text-primary fill-primary" />
                          <span className="text-primary font-light">
                            {candle.pointsRequired} Points
                          </span>
                        </div>
                        <span className="text-foreground/40 text-sm font-light line-through">
                          ₹{candle.price.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex gap-3">
                        <Button
                          variant={canRedeem ? 'heroFilled' : 'luxuryOutline'}
                          size="sm"
                          className="flex-1"
                          onClick={() => handleRedeem(candle)}
                          disabled={!canRedeem}
                        >
                          {canRedeem ? 'Add to Cart (Free)' : `Need ${candle.pointsRequired - rewardPoints} more pts`}
                        </Button>
                        <Link to={`/product/${candle.id}`}>
                          <Button variant="luxuryOutline" size="sm">
                            View
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Rewards;
