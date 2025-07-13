import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'wouter';
import { 
  Home, 
  Cpu, 
  BookOpen, 
  Zap, 
  Menu, 
  X,
  Sparkles,
  Bot,
  Settings,
  Users
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HexagonIcon } from './polygon-card';

const navigationItems = [
  { 
    path: '/', 
    label: 'Home', 
    icon: Home,
    description: 'AI-powered workflow automation'
  },
  { 
    path: '/builder', 
    label: 'Builder', 
    icon: Cpu,
    description: 'Create automation workflows'
  },
  { 
    path: '/automation-guide', 
    label: 'Guide', 
    icon: BookOpen,
    description: 'Learn automation strategies'
  },
  { 
    path: '/what-is-n8n', 
    label: 'N8n Info', 
    icon: Bot,
    description: 'Discover N8n platform'
  }
];

export function CentralNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden lg:flex items-center justify-between w-full max-w-7xl mx-auto px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-3 group">
          <motion.div
            whileHover={{ scale: 1.05, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <HexagonIcon className="w-12 h-12" color="chrome" glow>
              <Sparkles className="text-white text-xl" />
            </HexagonIcon>
          </motion.div>
          <div>
            <h1 className="text-2xl font-bold chrome-text">N8n AI Studio</h1>
            <p className="text-xs text-gray-400">Automation Intelligence</p>
          </div>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center space-x-8">
          {navigationItems.map((item, index) => {
            const isActive = location === item.path;
            return (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={item.path}>
                  <motion.div
                    className={`
                      relative flex items-center space-x-2 px-4 py-2 rounded-xl
                      transition-all duration-300 group cursor-pointer
                      ${isActive 
                        ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' 
                        : 'text-gray-300 hover:text-white hover:bg-gray-800/50'
                      }
                    `}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                    
                    {/* Active indicator */}
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-xl border border-blue-500/20"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}

                    {/* Hover tooltip */}
                    <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 text-white text-xs px-3 py-1 rounded-lg whitespace-nowrap z-50">
                      {item.description}
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            className="border-gray-600 text-gray-300 hover:bg-gray-800"
          >
            Sign In
          </Button>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
              <Zap className="w-4 h-4 mr-2" />
              Get Started
            </Button>
          </motion.div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="lg:hidden flex items-center justify-between w-full px-4 py-3 bg-gray-900/80 backdrop-blur-md border-b border-gray-700">
        {/* Mobile Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <HexagonIcon className="w-8 h-8" color="chrome" glow>
            <Sparkles className="text-white text-sm" />
          </HexagonIcon>
          <h1 className="text-lg font-bold chrome-text">N8n AI</h1>
        </Link>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleMenu}
          className="text-gray-300 hover:text-white"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </Button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 bg-gray-900/95 backdrop-blur-md z-50"
            onClick={toggleMenu}
          >
            <motion.div
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -100, opacity: 0 }}
              transition={{ type: "spring", bounce: 0.3 }}
              className="bg-gray-800 border-b border-gray-700 p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col space-y-4">
                {navigationItems.map((item, index) => {
                  const isActive = location === item.path;
                  return (
                    <motion.div
                      key={item.path}
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link href={item.path} onClick={toggleMenu}>
                        <div className={`
                          flex items-center space-x-3 p-4 rounded-xl transition-all
                          ${isActive 
                            ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' 
                            : 'text-gray-300 hover:text-white hover:bg-gray-700/50'
                          }
                        `}>
                          <item.icon className="w-6 h-6" />
                          <div>
                            <div className="font-medium">{item.label}</div>
                            <div className="text-sm text-gray-400">{item.description}</div>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
                
                <div className="pt-4 border-t border-gray-700 space-y-3">
                  <Button
                    variant="outline"
                    className="w-full border-gray-600 text-gray-300 hover:bg-gray-700"
                    onClick={toggleMenu}
                  >
                    Sign In
                  </Button>
                  <Button 
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                    onClick={toggleMenu}
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    Get Started
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}