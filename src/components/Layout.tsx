import { ReactNode, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { supabase } from '@/db/supabase';
import { Button } from '@/components/ui/button';
import { useAuth } from 'miaoda-auth-react';
import { getProfile } from '@/db/api';
import type { Profile } from '@/types/types';
import {
  LayoutDashboard,
  Package,
  ClipboardList,
  PackageCheck,
  Truck,
  BarChart3,
  Settings,
  LogOut,
  Shield,
  Warehouse,
  MapPin,
  Users
} from 'lucide-react';
import { toast } from 'sonner';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    if (user?.id) {
      loadProfile();
    }
  }, [user]);

  const loadProfile = async () => {
    if (!user?.id) return;
    try {
      const data = await getProfile(user.id);
      setProfile(data);
    } catch (error) {
      console.error('Failed to load profile:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      toast.success('Logged out successfully');
      navigate('/login');
    } catch (error: any) {
      toast.error('Failed to logout');
    }
  };

  const isOpsManager = profile?.role === 'ops_manager';

  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard, roles: ['ops_manager', 'picker', 'packer', 'auditor'] },
    { path: '/inventory', label: 'Inventory', icon: Package, roles: ['ops_manager', 'picker', 'packer', 'auditor'] },
    { path: '/picklists', label: 'Picklists', icon: ClipboardList, roles: ['ops_manager', 'picker', 'auditor'] },
    { path: '/packs', label: 'Packs', icon: PackageCheck, roles: ['ops_manager', 'packer', 'auditor'] },
    { path: '/shipments', label: 'Shipments', icon: Truck, roles: ['ops_manager', 'auditor'] },
    { path: '/analytics', label: 'Analytics', icon: BarChart3, roles: ['ops_manager', 'auditor'] },
  ];

  const masterDataItems = [
    { path: '/skus', label: 'SKUs', icon: Package },
    { path: '/warehouses', label: 'Warehouses', icon: Warehouse },
    { path: '/locations', label: 'Locations', icon: MapPin },
    { path: '/carriers', label: 'Carriers', icon: Truck }
  ];

  const canAccessRoute = (roles: string[]) => {
    return roles.includes(profile?.role || '');
  };

  return (
    <div className="flex h-screen bg-background">
      <aside className="w-64 bg-sidebar-background text-sidebar-foreground border-r border-sidebar-border flex flex-col">
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-sidebar-primary rounded-lg">
              <Warehouse className="h-6 w-6 text-sidebar-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-lg">Warehouse</h1>
              <p className="text-xs text-sidebar-foreground/70">Management System</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            if (!canAccessRoute(item.roles)) return null;
            
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                    : 'hover:bg-sidebar-accent/50 text-sidebar-foreground/80 hover:text-sidebar-foreground'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}

          {isOpsManager && (
            <>
              <div className="pt-4 pb-2 px-3">
                <div className="text-xs font-semibold text-sidebar-foreground/50 uppercase">
                  Master Data
                </div>
              </div>
              {masterDataItems.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                        : 'hover:bg-sidebar-accent/50 text-sidebar-foreground/80 hover:text-sidebar-foreground'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              <div className="pt-4 pb-2 px-3">
                <div className="text-xs font-semibold text-sidebar-foreground/50 uppercase">
                  Administration
                </div>
              </div>
              <Link
                to="/admin"
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  location.pathname === '/admin'
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                    : 'hover:bg-sidebar-accent/50 text-sidebar-foreground/80 hover:text-sidebar-foreground'
                }`}
              >
                <Shield className="h-5 w-5" />
                <span>User Management</span>
              </Link>
            </>
          )}
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <div className="flex items-center gap-3 mb-3 px-3">
            <div className="p-2 bg-sidebar-accent rounded-full">
              <Users className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">{profile?.username}</div>
              <div className="text-xs text-sidebar-foreground/70 capitalize">
                {profile?.role?.replace('_', ' ')}
              </div>
            </div>
          </div>
          <Button
            variant="outline"
            className="w-full"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
