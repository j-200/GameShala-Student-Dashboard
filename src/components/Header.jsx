import { Link, useLocation } from 'wouter';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../components/ui/dropdown-menu';
import { useProgress } from '../context/ProgressContext';
import { Bell, Globe, Menu, User, GraduationCap } from 'lucide-react';

export default function Header() {
  const [location] = useLocation();
  const { state } = useProgress();

  const navItems = [
    { path: '/', label: 'Home', icon: 'fas fa-home' },
    { path: '/classes', label: 'Classes', icon: 'fas fa-book' },
    { path: '/dashboard', label: 'Dashboard', icon: 'fas fa-chart-bar' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center space-x-3 cursor-pointer" data-testid="header-logo">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent animate-pulse-glow">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  EduQuest
                </h1>
                <p className="text-xs text-muted-foreground">Learn. Play. Achieve.</p>
              </div>
            </div>
          </Link>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <span
                  className={`text-sm font-medium transition-colors cursor-pointer ${
                    location === item.path
                      ? 'text-primary'
                      : 'text-muted-foreground hover:text-primary'
                  }`}
                  data-testid={`nav-${item.label.toLowerCase()}`}
                >
                  <i className={`${item.icon} mr-2`}></i>
                  {item.label}
                </span>
              </Link>
            ))}
          </nav>

          {/* User Controls */}
          <div className="flex items-center space-x-4">
            {/* Language Toggle */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="secondary" 
                  size="sm" 
                  className="hidden sm:flex"
                  data-testid="language-toggle"
                >
                  <Globe className="h-4 w-4 mr-2 text-primary" />
                  EN
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>English</DropdownMenuItem>
                <DropdownMenuItem>हिंदी (Hindi)</DropdownMenuItem>
                <DropdownMenuItem>ଓଡ଼ିଆ (Odia)</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Notifications */}
            <Button 
              variant="secondary" 
              size="sm" 
              className="relative"
              data-testid="notifications"
            >
              <Bell className="h-4 w-4 text-muted-foreground" />
              <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 text-xs bg-destructive">
                3
              </Badge>
            </Button>

            {/* Profile */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="secondary" 
                  className="flex items-center space-x-3"
                  data-testid="profile-menu"
                >
                  <img
                    src="https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=80&h=80"
                    alt="Student avatar"
                    className="h-8 w-8 rounded-full object-cover"
                  />
                  <span className="hidden sm:block text-sm font-medium">
                    {state.currentStudent?.name || 'Student'}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>
                  <Link href="/dashboard">My Dashboard</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/teacher">Teacher View</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuItem>Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile Menu */}
            <Button 
              variant="secondary" 
              size="sm" 
              className="md:hidden"
              data-testid="mobile-menu"
            >
              <Menu className="h-4 w-4 text-muted-foreground" />
            </Button>
          </div>
        </div>
      </div>

      {/* Offline Status Banner */}
      {state.isOffline && (
        <div className="bg-yellow-600/20 border-b border-yellow-600/30 px-4 py-2">
          <div className="container mx-auto">
            <p className="text-sm text-yellow-200 text-center">
              <i className="fas fa-wifi-slash mr-2"></i>
              You're offline. Some features may be limited.
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
