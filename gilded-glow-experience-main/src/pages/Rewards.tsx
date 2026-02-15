import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Star,
  Gift,
  ShoppingBag,
  Instagram,
  User,
  Pencil,
  Zap,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/contexts/Authcontext";
import { toast } from "sonner";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useState } from "react";

const Rewards = () => {
  const { user, addRewardPoints } = useAuth();

  const rewardPoints = user?.rewardPoints || 0;

  const [showBirthdayModal, setShowBirthdayModal] = useState(false);
  const [showEventModal, setShowEventModal] = useState(false);

  const [birthdayName, setBirthdayName] = useState("");
  const [birthdayDate, setBirthdayDate] = useState<Date | null>(null);

  const [eventName, setEventName] = useState("");
  const [eventDate, setEventDate] = useState<Date | null>(null);

  const handleBirthdaySubmit = () => {
    if (!birthdayName || !birthdayDate) {
      toast.error("Please fill all fields");
      return;
    }

    addRewardPoints(200); // 👈 THIS LINE ADDED

    toast.success("Birthday saved! 200 points added 🎉");
    setShowBirthdayModal(false);
    setBirthdayName("");
    setBirthdayDate(null);
  };

  const handleEventSubmit = () => {
    if (!eventName || !eventDate) {
      toast.error("Please fill all fields");
      return;
    }

    toast.success("Important date saved ✨");
    setShowEventModal(false);
    setEventName("");
    setEventDate(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-32 pb-24 px-6">
        <div className="container mx-auto max-w-6xl">
          {/* ================= HERO SECTION ================= */}
          <section className="relative mb-24 overflow-hidden rounded-lg">
            <div className="absolute inset-0">
              <img
                src="/reward-hero.jpg"
                alt="Luxury candle background"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
            </div>

            <div className="relative z-10 py-20 px-6 text-center max-w-4xl mx-auto">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-4xl md:text-6xl font-light tracking-[0.15em] text-primary mb-6"
              >
                Join the Candlesngiggles
                <br /> Self-Care Club
              </motion.h1>

              <p className="text-foreground/70 font-light mb-10">
                Enjoy exclusive privileges, earn reward points and unlock
                premium benefits.
              </p>

              {/* Reward Points Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="inline-block luxury-card px-10 py-6 mb-10 backdrop-blur-md bg-background/40 border border-primary/30"
              >
                <div className="flex items-center justify-center gap-4">
                  <Star size={28} className="text-primary fill-primary" />
                  <span className="text-4xl font-light text-primary">
                    {rewardPoints}
                  </span>
                </div>
                <p className="text-foreground/60 text-sm mt-2 tracking-wide">
                  Your Reward Points
                </p>
              </motion.div>

              {!user && (
                <div className="flex justify-center gap-4 flex-wrap">
                  <Link to="/auth">
                    <Button variant="heroFilled">Signup</Button>
                  </Link>
                  <Link to="/auth">
                    <Button variant="luxuryOutline">Login</Button>
                  </Link>
                </div>
              )}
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
              <Link
                to="/shop"
                className="luxury-card p-6 flex gap-4 items-center hover:border-primary transition"
              >
                <Pencil className="text-primary" />
                <div>
                  <p className="text-primary font-light">Write a Review</p>
                  <p className="text-sm text-foreground/60">Get 500 Points</p>
                </div>
              </Link>

              <button
                onClick={() => setShowBirthdayModal(true)}
                className="luxury-card p-6 flex gap-4 items-center text-left hover:border-primary transition"
              >
                <User className="text-primary" />
                <div>
                  <p className="text-primary font-light">Birthday Reward</p>
                  <p className="text-sm text-foreground/60">Get 200 Points</p>
                </div>
              </button>

              <button
                onClick={() => setShowEventModal(true)}
                className="luxury-card p-6 flex gap-4 items-center text-left hover:border-primary transition"
              >
                <Zap className="text-primary" />
                <div>
                  <p className="text-primary font-light">Save Important Date</p>
                  <p className="text-sm text-foreground/60">
                    Never forget special moments
                  </p>
                </div>
              </button>

              <a
                href="https://instagram.com"
                target="_blank"
                className="luxury-card p-6 flex gap-4 items-center hover:border-primary transition"
              >
                <Instagram className="text-primary" />
                <div>
                  <p className="text-primary font-light">Follow on Instagram</p>
                  <p className="text-sm text-foreground/60">Get 250 Points</p>
                </div>
              </a>

              <Link
                to="/shop"
                className="luxury-card p-6 flex gap-4 items-center hover:border-primary transition"
              >
                <ShoppingBag className="text-primary" />
                <div>
                  <p className="text-primary font-light">Place an Order</p>
                  <p className="text-sm text-foreground/60">
                    1 pt per ₹1 spent
                  </p>
                </div>
              </Link>

              <Link
                to="/auth"
                className="luxury-card p-6 flex gap-4 items-center hover:border-primary transition"
              >
                <Gift className="text-primary" />
                <div>
                  <p className="text-primary font-light">Sign Up Reward</p>
                  <p className="text-sm text-foreground/60">Get 100 Points</p>
                </div>
              </Link>
            </div>
          </section>
        </div>
      </main>

      {/* ================= BIRTHDAY MODAL ================= */}
      {showBirthdayModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-6">
          <div className="luxury-card p-8 w-full max-w-md relative bg-background">
            <button
              onClick={() => setShowBirthdayModal(false)}
              className="absolute top-4 right-4 text-primary"
            >
              <X />
            </button>

            <h3 className="text-primary text-xl mb-6 font-light">
              Birthday Reward
            </h3>

            <input
              type="text"
              placeholder="Your Name"
              value={birthdayName}
              onChange={(e) => setBirthdayName(e.target.value)}
              className="w-full mb-4 p-3 bg-background border border-primary/30 text-foreground"
            />

            <DatePicker
              selected={birthdayDate}
              onChange={(date) => setBirthdayDate(date)}
              dateFormat="dd MMMM yyyy"
              placeholderText="Select Date"
              showMonthDropdown
              showYearDropdown
              dropdownMode="select"
              yearDropdownItemNumber={80}
              scrollableYearDropdown
              className="w-full mb-6 p-3 bg-background border border-primary/40 text-primary"
              popperClassName="z-50"
              calendarClassName="custom-calendar"
            />

            <Button onClick={handleBirthdaySubmit} className="w-full">
              Submit
            </Button>
          </div>
        </div>
      )}

      {/* ================= EVENT MODAL ================= */}
      {showEventModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-6">
          <div className="luxury-card p-8 w-full max-w-md relative bg-background">
            <button
              onClick={() => setShowEventModal(false)}
              className="absolute top-4 right-4 text-primary"
            >
              <X />
            </button>

            <h3 className="text-primary text-xl mb-6 font-light">
              Save Important Date
            </h3>

            <input
              type="text"
              placeholder="Event Name"
              value={eventName}
              onChange={(e) => setEventName(e.target.value)}
              className="w-full mb-4 p-3 bg-background border border-primary/30 text-foreground"
            />

            <DatePicker
              selected={eventDate}
              onChange={(date) => setEventDate(date)}
              dateFormat="dd MMMM yyyy"
              placeholderText="Select Date"
              className="w-full mb-6 p-3 bg-background border border-primary/30 text-foreground"
              calendarClassName="bg-background text-foreground"
            />

            <Button onClick={handleEventSubmit} className="w-full">
              Save
            </Button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Rewards;
