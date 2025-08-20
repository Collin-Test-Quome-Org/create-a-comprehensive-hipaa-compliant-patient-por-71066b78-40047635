import { Link, useLocation } from 'react-router-dom';
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from '@/components/ui/navigation-menu';
import { navigationMenuTriggerStyle } from '@/components/ui/navigation-menu';
import { Button } from '@/components/ui/button';
import { ShieldCheck } from 'lucide-react';

const navLinks = [
  { name: 'Home', to: '/' },
  { name: 'Features', to: '/features' },
  { name: 'Pricing', to: '/pricing' },
  { name: 'Login', to: '/login' },
  { name: 'Sign Up', to: '/signup' },
];

export function Navigation() {
  const location = useLocation();
  return (
    <nav className="w-full bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-20">
        <NavigationMenu>
          <NavigationMenuList className="flex items-center gap-2">
            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle() + ' px-3 py-2'}>
                <Link to="/" aria-label="Home" className="flex items-center gap-2">
                  <img src="/branding/assets/logo-0.png" className="h-7 w-7" />
                  <span className="text-xl font-bold tracking-tight" style={{ fontFamily: 'Nunito, sans-serif' }}>SecureBridge</span>
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle() + (location.pathname === '/features' ? ' bg-blue-100' : '')}>
                <Link to="/features" id="nav-features">Features</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink asChild className={navigationMenuTriggerStyle() + (location.pathname === '/pricing' ? ' bg-blue-100' : '')}>
                <Link to="/pricing" id="nav-pricing">Pricing</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        <div className="flex items-center gap-2">
          <Button variant="ghost" asChild id="nav-login" className="font-semibold text-blue-700 hover:bg-blue-50">
            <Link to="/login">Login</Link>
          </Button>
          <Button asChild id="nav-signup" className="bg-blue-600 text-white hover:bg-blue-700">
            <Link to="/signup">Sign Up</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
