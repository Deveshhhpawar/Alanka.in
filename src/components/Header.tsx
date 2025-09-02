import { useState, useEffect } from "react";
import { Menu, X, Search, ShoppingBag, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    "Collections",
    "Rings",
    "Necklaces",
    "Earrings",
    "Bracelets",
    "Our Story",
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <>
      {/* HEADER */}
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md shadow-soft"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <div>
              <h1 className="text-2xl md:text-3xl font-heading font-bold text-secondary">
                ALANKAA.IN JEWELRY
              </h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {menuItems.map((item, index) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  className={`text-secondary hover:text-primary transition-colors duration-300 font-body font-medium`}
                >
                  {item}
                </a>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center space-x-4">
              <Button variant="ghost" size="icon">
                <Search className="h-5 w-5" />
              </Button>

              {/* Profile Drawer Trigger */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsProfileOpen(true)}
              >
                <User className="h-5 w-5" />
              </Button>

              <Button variant="ghost" size="icon">
                <ShoppingBag className="h-5 w-5" />
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          <div
            className={`lg:hidden transition-all duration-300 ease-out ${
              isMenuOpen
                ? "max-h-96 opacity-100"
                : "max-h-0 opacity-0 overflow-hidden"
            }`}
          >
            <nav className="py-4 space-y-4 border-t border-border/50">
              {menuItems.map((item, index) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  className={`block text-secondary hover:text-primary transition-colors duration-300 font-body py-2`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <div className="flex items-center space-x-4 pt-4 border-t border-border/50">
                <Button variant="ghost" size="icon">
                  <Search className="h-5 w-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsProfileOpen(true)}
                >
                  <User className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <ShoppingBag className="h-5 w-5" />
                </Button>
              </div>
            </nav>
          </div>
        </div>
      </motion.header>

      {/* PROFILE DRAWER WITH GLASSMORPHISM */}
      {isProfileOpen && (
        <motion.div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsProfileOpen(false)}
        />
      )}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: isProfileOpen ? "0%" : "100%" }}
        transition={{ type: "spring", stiffness: 90, damping: 20 }}
        className="fixed top-0 right-0 h-full w-80 z-50"
      >
        <div className="h-full bg-white/20 backdrop-blur-xl border-l border-white/30 shadow-2xl flex flex-col font-heading">
          {/* Drawer Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/20">
            <h2 className="text-lg font-semibold text-white">Your Profile</h2>
            <button onClick={() => setIsProfileOpen(false)}>
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Drawer Content with animations */}
          <motion.div
            className="p-6 text-white space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate={isProfileOpen ? "show" : "hidden"}
          >
            {/* Profile Info */}
            <motion.div
              className="flex flex-col items-center"
              variants={itemVariants}
            >
              <img
                src="https://static.vecteezy.com/system/resources/thumbnails/039/844/996/small_2x/profile-photo-illustration-isolated-on-white-background-male-person-default-profile-gray-photo-picture-avatar-man-silhouette-placeholder-user-symbol-free-vector.jpg"
                alt="profile"
                className="w-24 h-24 rounded-full border-4 border-white/40 shadow-lg"
              />
              <h3 className="mt-3 text-xl font-bold">Devesh Pawar</h3>
              <p className="text-sm opacity-80">devesh1pawar@gmail.com</p>
            </motion.div>

            {/* Buttons */}
            <motion.div className="space-y-3" variants={itemVariants}>
              <Button className="w-full bg-white/20 hover:bg-white/30 text-white">
                View Orders
              </Button>
              <Button
                variant="outline"
                className="w-full bg-white/20 hover:bg-white/30 text-white"
              >
                Account Settings
              </Button>
              <Button
                variant="outline"
                className="w-full border-red-400 text-red-300 hover:bg-red-500/30"
              >
                Logout
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
};

export default Header;

