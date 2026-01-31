import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronRight, ChevronLeft, Music, Quote, Gift, Flame, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useStore, Product } from '@/contexts/StoreContext';
import MoodFilter, { MoodCategory } from '@/components/MoodFilter';

import candle1 from '@/assets/candle-1.jpg';
import candle2 from '@/assets/candle-2.jpg';
import candle3 from '@/assets/candle-3.jpg';
import candle4 from '@/assets/candle-4.jpg';

const QUOTES_PRICE = 99;
const MAX_QUOTE_LENGTH = 200;

const suggestedQuotes = [
  "You light up my darkest days.",
  "Every flame reminds me of you.",
  "For moments that deserve warmth.",
  "Burning bright, just like our love.",
];

const CustomizeJourney = () => {
  const navigate = useNavigate();
  const { products, addToCart, wishlist } = useStore();
  const [currentStep, setCurrentStep] = useState(0);
  const [showSplash, setShowSplash] = useState(true);
  const [selectedMood, setSelectedMood] = useState<MoodCategory>('all');
  
  // Selections
  const [selectedCandle, setSelectedCandle] = useState<Product | null>(null);
  const [selectedBox, setSelectedBox] = useState<{ id: string; name: string; price: number; image: string } | null>(null);
  const [selectedSpotify, setSelectedSpotify] = useState<{ id: string; name: string; price: number } | null>(null);
  const [customQuote, setCustomQuote] = useState('');
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  // Filter products by mood (including wishlist)
  const filteredProducts = useMemo(() => {
    if (selectedMood === 'wishlist') {
      return wishlist;
    }
    if (selectedMood === 'all') return products;
    return products.filter((p) => p.mood === selectedMood);
  }, [products, selectedMood, wishlist]);

  // Auto-transition from splash
  useEffect(() => {
    if (showSplash) {
      const timer = setTimeout(() => {
        setShowSplash(false);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [showSplash]);

  const premiumBoxes = [
    { id: 'box1', name: 'Classic Gold Box', price: 199, image: candle1 },
    { id: 'box2', name: 'Velvet Noir Box', price: 299, image: candle2 },
    { id: 'box3', name: 'Royal Marble Box', price: 399, image: candle3 },
    { id: 'box4', name: 'Crystal Elegance Box', price: 499, image: candle4 },
  ];

  const spotifyCards = [
    { id: 'spotify1', name: 'Romantic Playlist Card', price: 149 },
    { id: 'spotify2', name: 'Calm Vibes Card', price: 149 },
    { id: 'spotify3', name: 'Happy Beats Card', price: 149 },
    { id: 'spotify4', name: 'Custom Playlist Card', price: 199 },
  ];

  const calculateTotal = () => {
    let total = 0;
    if (selectedCandle) total += selectedCandle.price;
    if (selectedBox) total += selectedBox.price;
    if (selectedSpotify) total += selectedSpotify.price;
    if (quoteSubmitted && customQuote.trim()) total += QUOTES_PRICE;
    return total;
  };

  const handleSubmitQuote = () => {
    if (customQuote.trim()) {
      setQuoteSubmitted(true);
    }
  };

  const handleAddToCart = () => {
    if (selectedCandle) {
      // Create a customized product with all selections
      const customizations = [];
      if (selectedBox) customizations.push({ type: 'box', name: selectedBox.name, price: selectedBox.price });
      if (selectedSpotify) customizations.push({ type: 'spotify', name: selectedSpotify.name, price: selectedSpotify.price });
      if (quoteSubmitted && customQuote.trim()) {
        customizations.push({ type: 'quotes', name: 'Personalized Message', price: QUOTES_PRICE, message: customQuote.trim() });
      }
      
      // Store customization data in localStorage for cart
      const existingCustomizations = JSON.parse(localStorage.getItem('candlesngiggles-customizations') || '{}');
      existingCustomizations[selectedCandle.id] = customizations;
      localStorage.setItem('candlesngiggles-customizations', JSON.stringify(existingCustomizations));
      
      addToCart(selectedCandle);
      navigate('/cart');
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: return !!selectedCandle;
      case 1: return !!selectedBox;
      case 2: return !!selectedSpotify;
      case 3: return quoteSubmitted && !!customQuote.trim();
      default: return true;
    }
  };

  const steps = ['Select Candle', 'Select Box', 'Spotify Card', 'Quotes Card', 'Review'];

  // Splash Screen
  if (showSplash) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="text-center"
        >
          {/* 3D Candle Animation */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="relative w-40 h-56 mx-auto mb-12"
          >
            {/* Candle Body */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-40 bg-gradient-to-b from-ivory/90 to-ivory/70 rounded-t-lg shadow-2xl" />
            
            {/* Candle Wick */}
            <div className="absolute top-12 left-1/2 -translate-x-1/2 w-1 h-6 bg-charcoal-light" />
            
            {/* Animated Flame */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ 
                opacity: [0.8, 1, 0.8],
                scale: [1, 1.1, 1],
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 1
              }}
              className="absolute top-2 left-1/2 -translate-x-1/2"
            >
              <Flame className="w-12 h-12 text-primary fill-primary/80 drop-shadow-[0_0_20px_hsl(43_45%_59%_/_0.8)]" />
            </motion.div>

            {/* Glow Effect */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full bg-primary/20 blur-3xl"
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="text-3xl md:text-4xl font-light tracking-[0.15em] text-primary text-shadow-gold"
          >
            Let's start the customization journey
          </motion.h1>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5 }}
            onClick={() => setShowSplash(false)}
            className="mt-12 text-foreground/50 hover:text-primary transition-colors duration-300 tracking-widest uppercase text-sm"
          >
            Tap to begin
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Progress Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-primary/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => currentStep > 0 ? setCurrentStep(currentStep - 1) : navigate('/')}
              className="flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors"
            >
              <ChevronLeft size={20} />
              <span className="text-sm tracking-wide">Back</span>
            </button>
            
            <div className="flex items-center gap-2">
              {steps.map((step, index) => (
                <div key={step} className="flex items-center">
                  <div 
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs transition-all duration-300 ${
                      index < currentStep 
                        ? 'bg-primary text-primary-foreground' 
                        : index === currentStep 
                          ? 'border-2 border-primary text-primary' 
                          : 'border border-foreground/20 text-foreground/40'
                    }`}
                  >
                    {index < currentStep ? <Check size={14} /> : index + 1}
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-8 h-[1px] ${index < currentStep ? 'bg-primary' : 'bg-foreground/20'}`} />
                  )}
                </div>
              ))}
            </div>

            <div className="text-right">
              <p className="text-xs text-foreground/50 uppercase tracking-wider">Total</p>
              <p className="text-primary font-light text-lg">₹{calculateTotal().toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="pt-24 pb-32 px-6">
        <div className="container mx-auto max-w-6xl">
          <AnimatePresence mode="wait">
            {/* Step 1: Select Candle */}
            {currentStep === 0 && (
              <motion.div
                key="step-candle"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
              >
                <div className="text-center mb-8">
                  <h2 className="text-3xl md:text-4xl font-light tracking-[0.15em] text-primary mb-4">
                    Select Your Candle
                  </h2>
                  <p className="text-foreground/60 font-light">Choose the perfect fragrance for your gift</p>
                </div>

                {/* Mood Filter with Wishlist */}
                <MoodFilter selectedMood={selectedMood} onMoodChange={setSelectedMood} showWishlist={true} />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedMood}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="mt-6"
                  >
                    {selectedMood === 'wishlist' && filteredProducts.length === 0 ? (
                      <div className="text-center py-16">
                        <Star className="w-16 h-16 text-primary/30 mx-auto mb-6" />
                        <h3 className="text-xl font-light text-primary mb-3">
                          Your wishlist is empty
                        </h3>
                        <p className="text-foreground/60 mb-6 max-w-md mx-auto">
                          Save candles to personalize your gift.
                        </p>
                        <Button
                          variant="outline"
                          onClick={() => navigate('/shop')}
                          className="border-primary/30 text-primary hover:bg-primary/10"
                        >
                          Browse Candles
                        </Button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {filteredProducts.map((product) => (
                          <motion.div
                            key={product.id}
                            whileHover={{ scale: 1.02 }}
                            onClick={() => setSelectedCandle(product)}
                            className={`cursor-pointer group relative overflow-hidden rounded-sm transition-all duration-500 ${
                              selectedCandle?.id === product.id 
                                ? 'ring-2 ring-primary shadow-[0_0_30px_hsl(43_45%_59%_/_0.3)]' 
                                : 'hover:shadow-lg'
                            }`}
                          >
                            <div className="aspect-square overflow-hidden">
                              <img 
                                src={product.image} 
                                alt={product.name}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                              />
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                            <div className="absolute bottom-0 left-0 right-0 p-4">
                              <h3 className="text-lg font-light tracking-wide text-primary">{product.name}</h3>
                              <p className="text-sm text-foreground/60">{product.fragrance}</p>
                            </div>
                            {selectedCandle?.id === product.id && (
                              <div className="absolute top-3 right-3 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                                <Check size={16} className="text-primary-foreground" />
                              </div>
                            )}
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {selectedCandle && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-8 text-center"
                  >
                    <p className="text-foreground/60 mb-2">Selected: <span className="text-primary">{selectedCandle.name}</span></p>
                    <p className="text-2xl text-primary font-light">₹{selectedCandle.price.toLocaleString()}</p>
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* Step 2: Select Premium Box */}
            {currentStep === 1 && (
              <motion.div
                key="step-box"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
              >
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-light tracking-[0.15em] text-primary mb-4">
                    Select Premium Box
                  </h2>
                  <p className="text-foreground/60 font-light">Choose elegant packaging for your gift</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {premiumBoxes.map((box) => (
                    <motion.div
                      key={box.id}
                      whileHover={{ scale: 1.02 }}
                      onClick={() => setSelectedBox(box)}
                      className={`cursor-pointer group relative overflow-hidden rounded-sm transition-all duration-500 ${
                        selectedBox?.id === box.id 
                          ? 'ring-2 ring-primary shadow-[0_0_30px_hsl(43_45%_59%_/_0.3)]' 
                          : 'hover:shadow-lg'
                      }`}
                    >
                      <div className="aspect-square overflow-hidden bg-charcoal-light">
                        <img 
                          src={box.image} 
                          alt={box.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Gift className="w-16 h-16 text-primary/60" />
                        </div>
                      </div>
                      <div className="p-4 bg-charcoal-light">
                        <h3 className="text-base font-light tracking-wide text-primary">{box.name}</h3>
                        <p className="text-lg text-primary/80 mt-1">+₹{box.price}</p>
                      </div>
                      {selectedBox?.id === box.id && (
                        <div className="absolute top-3 right-3 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                          <Check size={16} className="text-primary-foreground" />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 3: Select Spotify Card */}
            {currentStep === 2 && (
              <motion.div
                key="step-spotify"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
              >
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-light tracking-[0.15em] text-primary mb-4">
                    Select Spotify Card
                  </h2>
                  <p className="text-foreground/60 font-light">Add a personalized music experience</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                  {spotifyCards.map((card) => (
                    <motion.div
                      key={card.id}
                      whileHover={{ scale: 1.02 }}
                      onClick={() => setSelectedSpotify(card)}
                      className={`cursor-pointer group relative overflow-hidden rounded-sm transition-all duration-500 luxury-card ${
                        selectedSpotify?.id === card.id 
                          ? 'ring-2 ring-primary shadow-[0_0_30px_hsl(43_45%_59%_/_0.3)]' 
                          : ''
                      }`}
                    >
                      <div className="aspect-[3/4] flex flex-col items-center justify-center p-6 bg-gradient-to-b from-charcoal-light to-background">
                        <Music className="w-12 h-12 text-primary mb-4" />
                        <h3 className="text-sm font-light tracking-wide text-primary text-center">{card.name}</h3>
                        <p className="text-lg text-primary/80 mt-3">+₹{card.price}</p>
                      </div>
                      {selectedSpotify?.id === card.id && (
                        <div className="absolute top-3 right-3 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                          <Check size={16} className="text-primary-foreground" />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 4: Write Your Message */}
            {currentStep === 3 && (
              <motion.div
                key="step-quotes"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
              >
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-light tracking-[0.15em] text-primary mb-4">
                    Write a Message for Your Candle
                  </h2>
                  <p className="text-foreground/60 font-light">Add a heartfelt personalized message</p>
                </div>

                <div className="max-w-2xl mx-auto">
                  {/* Main Input Section */}
                  <div className="luxury-card p-8 mb-8">
                    <div className="relative">
                      <Textarea
                        value={customQuote}
                        onChange={(e) => {
                          if (e.target.value.length <= MAX_QUOTE_LENGTH) {
                            setCustomQuote(e.target.value);
                            setQuoteSubmitted(false);
                          }
                        }}
                        placeholder="Write something meaningful, romantic, funny, or heartfelt…"
                        className="min-h-[150px] bg-background border-primary/20 focus:border-primary text-foreground resize-none"
                      />
                      <div className="flex items-center justify-between mt-3">
                        <span className="text-xs text-foreground/40">
                          {customQuote.length}/{MAX_QUOTE_LENGTH} characters
                        </span>
                        <span className="text-sm text-primary/80">+₹{QUOTES_PRICE}</span>
                      </div>
                    </div>

                    <Button
                      variant="luxury"
                      size="lg"
                      onClick={handleSubmitQuote}
                      disabled={!customQuote.trim()}
                      className="w-full mt-6"
                    >
                      {quoteSubmitted ? (
                        <>
                          <Check size={18} className="mr-2" />
                          Message Saved
                        </>
                      ) : (
                        'Submit Quote'
                      )}
                    </Button>
                  </div>

                  {/* Suggestion Cards */}
                  <div className="space-y-4">
                    <p className="text-center text-foreground/50 text-sm uppercase tracking-wider">
                      Need inspiration? Try one of these
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {suggestedQuotes.map((quote, index) => (
                        <motion.button
                          key={index}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => {
                            setCustomQuote(quote);
                            setQuoteSubmitted(false);
                          }}
                          className="p-4 text-left luxury-card hover:border-primary/30 transition-all duration-300"
                        >
                          <Quote className="w-4 h-4 text-primary/60 mb-2" />
                          <p className="text-foreground/80 font-light italic">"{quote}"</p>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 5: Review */}
            {currentStep === 4 && (
              <motion.div
                key="step-review"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
              >
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-light tracking-[0.15em] text-primary mb-4">
                    Review Your Selection
                  </h2>
                  <p className="text-foreground/60 font-light">Your personalized gift is ready</p>
                </div>

                <div className="max-w-2xl mx-auto">
                  <div className="luxury-card p-8">
                    {/* Selected Candle */}
                    {selectedCandle && (
                      <div className="flex items-center gap-6 pb-6 border-b border-primary/10">
                        <img 
                          src={selectedCandle.image} 
                          alt={selectedCandle.name}
                          className="w-24 h-24 object-cover rounded-sm"
                        />
                        <div className="flex-1">
                          <h3 className="text-lg text-primary font-light tracking-wide">{selectedCandle.name}</h3>
                          <p className="text-sm text-foreground/60">{selectedCandle.fragrance}</p>
                        </div>
                        <p className="text-primary text-lg">₹{selectedCandle.price.toLocaleString()}</p>
                      </div>
                    )}

                    {/* Customizations */}
                    <div className="py-6 space-y-4">
                      {selectedBox && (
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Gift className="w-5 h-5 text-primary/60" />
                            <span className="text-foreground/80">{selectedBox.name}</span>
                          </div>
                          <span className="text-primary">+₹{selectedBox.price}</span>
                        </div>
                      )}
                      {selectedSpotify && (
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Music className="w-5 h-5 text-primary/60" />
                            <span className="text-foreground/80">{selectedSpotify.name}</span>
                          </div>
                          <span className="text-primary">+₹{selectedSpotify.price}</span>
                        </div>
                      )}
                      {quoteSubmitted && customQuote.trim() && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Quote className="w-5 h-5 text-primary/60" />
                              <span className="text-foreground/80">Personalized Message</span>
                            </div>
                            <span className="text-primary">+₹{QUOTES_PRICE}</span>
                          </div>
                          <div className="ml-8 p-3 bg-primary/5 border border-primary/10 rounded-sm">
                            <p className="text-primary font-light italic text-sm">"{customQuote}"</p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Total */}
                    <div className="pt-6 border-t border-primary/10">
                      <div className="flex items-center justify-between">
                        <span className="text-lg text-foreground/80 uppercase tracking-wider">Total</span>
                        <span className="text-2xl text-primary font-light">₹{calculateTotal().toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mt-8 text-center"
                  >
                    <Button 
                      variant="heroFilled" 
                      size="xl" 
                      onClick={handleAddToCart}
                      className="w-full max-w-sm"
                    >
                      Add to Cart
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Fixed Bottom Navigation */}
      {currentStep < 4 && (
        <div className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-t border-primary/10 py-4 px-6">
          <div className="container mx-auto max-w-6xl flex items-center justify-between">
            <div>
              <p className="text-xs text-foreground/50 uppercase tracking-wider">Current Total</p>
              <p className="text-xl text-primary font-light">₹{calculateTotal().toLocaleString()}</p>
            </div>
            <Button
              variant="luxury"
              size="lg"
              onClick={() => setCurrentStep(currentStep + 1)}
              disabled={!canProceed()}
              className="min-w-[160px]"
            >
              Next Step
              <ChevronRight size={18} />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomizeJourney;
