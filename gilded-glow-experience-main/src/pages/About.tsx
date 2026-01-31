import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Flame, Heart, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import heroImage from "@/assets/hero-candle.jpg";
import ceoImage from "@/assets/ceo-portrait.jpg";
import cooImage from "@/assets/coo-portrait.jpg";

const About = () => {
  const craftFeatures = [
    {
      icon: Flame,
      title: "Hand-Poured",
      description: "Every candle is carefully poured by skilled artisans.",
    },
    {
      icon: Heart,
      title: "Premium Wax",
      description: "We use only the finest natural soy wax for a clean burn.",
    },
    {
      icon: Gift,
      title: "Gift-Ready",
      description: "Designed for gifting with elegant packaging.",
    },
  ];

  const leadership = [
    {
      name: "Akib Suhail",
      role: "Chief Executive Officer",
      image: ceoImage,
      description:
        "With over 15 years in luxury retail, Arjun brings a passion for craftsmanship and emotional storytelling to every candle we create.",
    },
    {
      name: "Faheem Khan",
      role: "Chief Operating Officer",
      image: cooImage,
      description:
        "Priya ensures every aspect of our operations reflects our commitment to quality, sustainability, and customer delight.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="About candlesngiggles"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-background/70" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="relative z-10 text-center px-6 max-w-3xl"
        >
          <h1 className="text-5xl md:text-7xl font-light tracking-[0.15em] text-primary text-shadow-gold mb-6">
            Where emotions meet fragrance
          </h1>
        </motion.div>
      </section>

      {/* Brand Story */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-light tracking-[0.15em] text-primary mb-8">
              Our Story
            </h2>
            <div className="luxury-divider mb-12" />
            <div className="space-y-6 text-foreground/70 font-light leading-relaxed text-lg">
              <p>
                candlesngiggles was born from a simple belief: that fragrance
                has the power to transform moments into memories. We believe
                every flicker of flame carries an emotion, every scent tells a
                story.
              </p>
              <p>
                Our journey began with a passion for creating more than just
                candles — we create experiences. Each fragrance is carefully
                crafted to evoke specific emotions, whether it's the warmth of
                love, the joy of celebration, or the peace of solitude.
              </p>
              <p>
                We pour our hearts into every candle, knowing that it might
                light up a romantic dinner, comfort someone on a difficult day,
                or become the centerpiece of a cherished celebration.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Craft */}
      <section className="py-24 px-6 bg-charcoal-light">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-light tracking-[0.15em] text-primary mb-4">
              Our Craft
            </h2>
            <div className="luxury-divider mt-6" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {craftFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="text-center p-8 luxury-card hover-glow"
              >
                <div className="w-16 h-16 mx-auto mb-6 border border-primary/30 rounded-full flex items-center justify-center">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-light tracking-[0.1em] text-primary mb-3">
                  {feature.title}
                </h3>
                <p className="text-foreground/60 font-light text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-light tracking-[0.15em] text-primary mb-4">
              Meet Our Leaders
            </h2>
            <div className="luxury-divider mt-6" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {leadership.map((leader, index) => (
              <motion.div
                key={leader.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center luxury-card p-8 hover-glow"
              >
                <div className="w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-2 border-primary/30">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-light tracking-[0.1em] text-primary mb-2">
                  {leader.name}
                </h3>
                <p className="text-sm text-primary/70 uppercase tracking-widest mb-4">
                  {leader.role}
                </p>
                <p className="text-foreground/60 font-light text-sm leading-relaxed">
                  {leader.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why We Exist */}
      <section className="py-24 px-6 bg-charcoal-light">
        <div className="container mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-light tracking-[0.15em] text-primary mb-8">
              Why We Exist
            </h2>
            <div className="luxury-divider mb-12" />
            <p className="text-xl md:text-2xl text-foreground/60 font-light leading-relaxed italic">
              "We exist to add warmth to your world — one flame, one fragrance,
              one emotion at a time. Because in a world that moves so fast,
              everyone deserves a moment of pause, wrapped in the gentle glow of
              candlelight."
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-3xl font-light tracking-[0.1em] text-primary mb-8">
              Find the perfect candle
            </h2>
            <Link to="/quiz">
              <Button variant="hero" size="xl">
                Take the Quiz
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
