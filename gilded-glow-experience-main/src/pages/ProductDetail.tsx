import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Heart,
  ShoppingBag,
  Clock,
  Flame,
  ArrowLeft,
  Music,
  Quote,
  Gift,
  Check,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useStore } from "@/contexts/StoreContext";
import { toast } from "sonner";
import { useState, useEffect } from "react";

const customizationOptions = [
  {
    id: "spotify",
    name: "Spotify Card",
    description: "Add a personalized Spotify playlist card",
    price: 149,
    icon: Music,
  },
  {
    id: "quotes",
    name: "Quotes Card",
    description: "Include a beautiful quote card",
    price: 99,
    icon: Quote,
  },
  {
    id: "giftbox",
    name: "Premium Gift Box",
    description: "Luxury packaging with ribbon",
    price: 199,
    icon: Gift,
  },
];

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const {
    products,
    addToCart,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  } = useStore();

  const product = products.find((p) => p.id === id);

  const [selectedFragrance, setSelectedFragrance] = useState("");
  const [selectedCustomizations, setSelectedCustomizations] = useState<
    string[]
  >([]);

  useEffect(() => {
    if (product?.fragrance) {
      setSelectedFragrance(product.fragrance);
    }
  }, [product]);

  if (!product)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Product not found
      </div>
    );

  const toggleCustomization = (id: string) => {
    setSelectedCustomizations((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
    );
  };

  const customizationsTotal = selectedCustomizations.reduce((total, cid) => {
    const opt = customizationOptions.find((o) => o.id === cid);
    return total + (opt?.price || 0);
  }, 0);

  const totalPrice = product.price + customizationsTotal;

  const handleAddToCart = () => {
    if (!selectedFragrance) {
      toast.error("Please select a fragrance");
      return;
    }

    addToCart({
      ...product,
      selectedFragrance,
      customizations: selectedCustomizations,
      customizationsTotal,
    });

    toast.success("Added to cart ✨");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-32 pb-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <Link to="/shop" className="flex items-center gap-2 mb-12">
            <ArrowLeft size={16} /> Back to Shop
          </Link>

          <div className="grid lg:grid-cols-2 gap-16">
            <motion.img
              src={product.image}
              alt={product.name}
              className="w-full aspect-square object-cover rounded-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />

            <div>
              {/* FRAGRANCE */}
              <div className="mb-6">
                <label className="block mb-2 text-sm">Select Fragrance</label>
                <div className="relative">
                  <select
                    value={selectedFragrance}
                    onChange={(e) => setSelectedFragrance(e.target.value)}
                    className="w-full border rounded px-4 py-3 appearance-none bg-background"
                  >
                    <option value="">Choose a fragrance</option>
                    <option value="Citrus & Bergamot">Citrus & Bergamot</option>
                    <option value="Rose & Musk">Rose & Musk</option>
                    <option value="Oud & Black Pepper">
                      Oud & Black Pepper
                    </option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <p className="text-2xl mb-6">₹{totalPrice}</p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-3 border p-4 rounded">
                  <Flame size={18} /> {selectedFragrance}
                </div>
                <div className="flex items-center gap-3 border p-4 rounded">
                  <Clock size={18} /> {product.burnTime}
                </div>
              </div>

              {/* CUSTOMIZATION */}
              <h3 className="mb-4 text-lg">Customize</h3>

              <div className="space-y-3 mb-8">
                {customizationOptions.map((opt) => {
                  const Icon = opt.icon;
                  const active = selectedCustomizations.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      onClick={() => toggleCustomization(opt.id)}
                      className={`w-full flex items-center gap-4 p-4 border rounded transition ${
                        active ? "border-primary bg-primary/10" : ""
                      }`}
                    >
                      {active ? <Check /> : <Icon />}
                      <div className="flex-1 text-left">
                        <p>{opt.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {opt.description}
                        </p>
                      </div>
                      <span>+₹{opt.price}</span>
                    </button>
                  );
                })}
              </div>

              <Button className="w-full" onClick={handleAddToCart}>
                <ShoppingBag size={18} /> Add to Cart
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetail;
