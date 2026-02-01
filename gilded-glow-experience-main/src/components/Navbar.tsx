import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingBag, Menu, X, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/contexts/StoreContext";
import { useAuth } from "@/contexts/Authcontext";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";


const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false);
  const location = useLocation();
  const { cartCount, wishlist } = useStore();
  const { user, logout } = useAuth();
  const rewardPoints = user?.rewardPoints ?? 0;

  // Get user reward points from localStorage

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Best Seller", path: "/shop?filter=bestseller" },
  ];

  const rightLinks = [
    { name: "Quiz", path: "/quiz" },
    { name: "About", path: "/about" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${isScrolled
          ? "navbar-glass border-b border-primary/10"
          : "bg-transparent"
          }`}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="grid grid-cols-3 items-center">
            {/* Left Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm uppercase tracking-[0.2em] text-foreground/80 hover:text-primary transition-colors duration-500 font-light"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-primary p-2"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

            {/* Center Logo */}
            <div className="flex justify-center">
              <Link to="/" className="group">
                <img
                  src="/logo/candlesngiggles-logo.png"
                  alt="candlesngiggles logo"
                  className="
         h-20
    md:h-20
    w-25
    transition-all 
    duration-500
    group-hover:scale-105
      "
                />
              </Link>
            </div>

            {/* Right Links & Icons */}
            <div className="hidden md:flex items-center justify-end gap-6">
              {rightLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm uppercase tracking-[0.2em] text-foreground/80 hover:text-primary transition-colors duration-500 font-light"
                >
                  {link.name}
                </Link>
              ))}
              {user && (
                <Link
                  to="/rewards"
                  className="relative group flex items-center gap-1"
                >
                  <Star
                    size={20}
                    className="text-primary fill-primary group-hover:scale-110 transition-transform duration-300"
                  />
                  <span className="text-sm text-primary font-light">
                    {rewardPoints}
                  </span>
                </Link>
              )}

              <Link to="/wishlist" className="relative group">
                <Heart
                  size={20}
                  className="text-foreground/80 group-hover:text-primary transition-colors duration-500"
                />
                {wishlist.length > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 bg-primary text-primary-foreground text-[10px] rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <Link to="/cart" className="relative group">
                <ShoppingBag
                  size={20}
                  className="text-foreground/80 group-hover:text-primary transition-colors duration-500"
                />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 bg-primary text-primary-foreground text-[10px] rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              {user ? (
                <Button
                  variant="nav"
                  size="sm"
                  onClick={() => {
                    setIsLogoutDialogOpen(true);
                  }}
                >
                  Logout
                </Button>
              ) : (
                <Link to="/auth">
                  <Button variant="nav" size="sm">
                    Sign Up
                  </Button>
                </Link>
              )}
            </div>

            {/* Mobile Icons */}
            <div className="flex md:hidden items-center justify-end gap-3">
              {user && (
                <Link to="/rewards" className="relative flex items-center gap-1">
                  <Star size={18} className="text-primary fill-primary" />
                  <span className="text-xs text-primary font-light">
                    {rewardPoints}
                  </span>
                </Link>
              )}
              <Link to="/wishlist" className="relative">
                <Heart size={20} className="text-foreground/80" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 bg-primary text-primary-foreground text-[10px] rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>
              <Link to="/cart" className="relative">
                <ShoppingBag size={20} className="text-foreground/80" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 bg-primary text-primary-foreground text-[10px] rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5 }}
              className="md:hidden navbar-glass border-t border-primary/10"
            >
              <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
                {[...navLinks, ...rightLinks].map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="text-sm uppercase tracking-[0.2em] text-foreground/80 hover:text-primary transition-colors duration-500 font-light py-2"
                  >
                    {link.name}
                  </Link>
                ))}
                {user && (
                  <Link
                    to="/rewards"
                    className="text-sm uppercase tracking-[0.2em] text-foreground/80 hover:text-primary transition-colors duration-500 font-light py-2 flex items-center gap-2"
                  >
                    <Star size={16} className="text-primary fill-primary" />
                    Rewards ({rewardPoints} pts)
                  </Link>
                )}
                {user ? (
                  <Button
                    variant="luxuryOutline"
                    className="w-full mt-4"
                    onClick={() => {
                      setIsLogoutDialogOpen(true);
                    }}
                  >
                    Logout
                  </Button>
                ) : (
                  <Link to="/auth" className="mt-4">
                    <Button variant="luxuryOutline" className="w-full">
                      Sign Up
                    </Button>
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <AlertDialog open={isLogoutDialogOpen} onOpenChange={setIsLogoutDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Log out or not now</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to log out of your account?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Not now</AlertDialogCancel>
            <AlertDialogAction onClick={() => logout()}>Log out</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default Navbar;
