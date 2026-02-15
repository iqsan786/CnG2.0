import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Star,
  Gift,
  ShoppingBag,
  Lock,
  Instagram,
  Youtube,
  User,
  Pencil,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useStore } from "@/contexts/StoreContext";
import { useAuth } from "@/contexts/Authcontext";
import { toast } from "sonner";

const Rewards = () => {
  const { products, addToCart } = useStore();
  const { user } = useAuth();

  const rewardPoints = user?.rewardPoints || 0;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-32 pb-24 px-6">
        <div className="container mx-auto max-w-6xl">
          {/* ================= HERO SECTION ================= */}
          <section className="grid lg:grid-cols-2 gap-12 items-center mb-24">
            <div>
              <h1 className="text-4xl md:text-5xl font-light tracking-[0.15em] text-primary mb-6">
                Join the Candlesngiggles
                <br /> Self-Care Club
              </h1>
              <p className="text-foreground/60 font-light mb-8">
                Enjoy exclusive privileges, earn reward points and unlock
                premium benefits as you shop.
              </p>

              <div className="flex gap-4">
                <Link to="/auth">
                  <Button variant="heroFilled">Signup</Button>
                </Link>
                <Link to="/auth">
                  <Button variant="luxuryOutline">Login</Button>
                </Link>
              </div>
            </div>

            <div className="luxury-card p-10 text-center">
              <Star
                size={40}
                className="text-primary fill-primary mx-auto mb-4"
              />
              <h3 className="text-3xl text-primary font-light">
                {rewardPoints}
              </h3>
              <p className="text-foreground/60 text-sm mt-2">
                Your Current Points
              </p>
            </div>
          </section>

          {/* ================= HOW IT WORKS ================= */}
          <section className="text-center mb-24">
            <h2 className="text-3xl tracking-[0.2em] text-primary font-light mb-4">
              HOW IT WORKS
            </h2>
            <p className="text-foreground/60 mb-12">
              Earn reward points with every purchase
            </p>

            <div className="grid md:grid-cols-3 gap-12">
              {[
                {
                  step: 1,
                  title: "Sign Up",
                  text: "Create an account with us.",
                },
                {
                  step: 2,
                  title: "Earn Points",
                  text: "Shop and collect reward points.",
                },
                {
                  step: 3,
                  title: "Redeem",
                  text: "Use your points to enjoy discounts.",
                },
              ].map((item) => (
                <div key={item.step}>
                  <div className="w-16 h-16 rounded-full bg-primary text-background flex items-center justify-center mx-auto text-xl mb-6">
                    {item.step}
                  </div>
                  <h3 className="tracking-[0.15em] text-primary font-light mb-2">
                    {item.title}
                  </h3>
                  <p className="text-foreground/60 text-sm">{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ================= VIP PROGRAM ================= */}
          <section className="text-center mb-24">
            <h2 className="text-3xl tracking-[0.2em] text-primary font-light mb-4">
              VIP PROGRAM
            </h2>
            <p className="text-foreground/60 mb-12">
              Unlock more discounts & offers by leveling up
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  level: "Level 1",
                  title: "INSIDER",
                  spend: "Spend ₹5,000",
                  benefits: [
                    "100 pts per ₹100",
                    "Birthday bonus",
                    "Dedicated support",
                  ],
                },
                {
                  level: "Level 2",
                  title: "PRESTIGE",
                  spend: "Spend ₹20,000",
                  benefits: [
                    "150 pts per ₹100",
                    "1.5x rewards events",
                    "Exclusive sales",
                  ],
                },
                {
                  level: "Level 3",
                  title: "ELITE",
                  spend: "Spend ₹50,000",
                  benefits: [
                    "175 pts per ₹100",
                    "1.75x rewards",
                    "VIP selfcare events",
                  ],
                },
              ].map((tier) => (
                <div key={tier.title} className="luxury-card p-8 text-left">
                  <p className="text-sm text-primary/60 mb-2">{tier.level}</p>
                  <h3 className="text-2xl tracking-[0.15em] text-primary mb-4">
                    {tier.title}
                  </h3>
                  <p className="text-foreground/60 mb-4">{tier.spend}</p>
                  <ul className="space-y-2 text-sm text-foreground/70">
                    {tier.benefits.map((b) => (
                      <li key={b}>• {b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* ================= WAYS TO EARN ================= */}
          <section className="text-center mb-24">
            <h2 className="text-3xl tracking-[0.2em] text-primary font-light mb-4">
              WAYS TO EARN
            </h2>
            <p className="text-foreground/60 mb-12">
              Simple steps to earn more reward points.
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: Pencil,
                  title: "Write a Review",
                  pts: "Get 500 Points",
                },
                { icon: User, title: "Birthday Reward", pts: "Get 200 Points" },
                {
                  icon: Youtube,
                  title: "Subscribe on YouTube",
                  pts: "Get 250 Points",
                },
                {
                  icon: Instagram,
                  title: "Follow on Instagram",
                  pts: "Get 250 Points",
                },
                {
                  icon: Zap,
                  title: "Place an Order",
                  pts: "1 pt per ₹1 spent",
                },
                { icon: Gift, title: "Sign Up Reward", pts: "Get 500 Points" },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    className="luxury-card p-6 text-left flex gap-4 items-center"
                  >
                    <Icon className="text-primary" />
                    <div>
                      <p className="text-primary font-light">{item.title}</p>
                      <p className="text-sm text-foreground/60">{item.pts}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* ================= WAYS TO REDEEM ================= */}
          <section className="text-center">
            <h2 className="text-3xl tracking-[0.2em] text-primary font-light mb-4">
              WAYS TO REDEEM
            </h2>
            <p className="text-foreground/60 mb-12">
              Spend your reward points and enjoy exclusive discounts.
            </p>

            <div className="luxury-card p-8 max-w-xl mx-auto text-left">
              <div className="flex items-center gap-4">
                <Gift className="text-primary" />
                <div>
                  <h3 className="text-primary font-light">
                    Every 100 Points = ₹5 Off
                  </h3>
                  <p className="text-sm text-foreground/60">
                    No minimum cart amount required. Maximum ₹100 discount.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Rewards;
