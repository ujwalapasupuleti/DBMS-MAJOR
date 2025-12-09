import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { getInventory, getPicklists, getShipments, getStockouts, getLocationUtilization } from '@/db/api';
import { Package, TrendingUp, AlertTriangle, MapPin, BarChart3, Warehouse } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalInventory: 0,
    activePicklists: 0,
    todayShipments: 0,
    stockouts: 0,
    nearCapacityLocations: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [inventory, picklists, shipments, stockouts, locations] = await Promise.all([
        getInventory(),
        getPicklists(),
        getShipments(),
        getStockouts(),
        getLocationUtilization()
      ]);

      const totalInventory = inventory.reduce((sum, item) => sum + item.on_hand, 0);
      const activePicklists = picklists.filter(p => p.status !== 'completed').length;
      
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayShipments = shipments.filter(s => {
        const shipDate = new Date(s.created_at);
        shipDate.setHours(0, 0, 0, 0);
        return shipDate.getTime() === today.getTime();
      }).length;

      setStats({
        totalInventory,
        activePicklists,
        todayShipments,
        stockouts: stockouts.length,
        nearCapacityLocations: locations.length
      });
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Inventory',
      value: stats.totalInventory.toLocaleString(),
      description: 'Units on hand',
      icon: Package,
      color: 'text-primary'
    },
    {
      title: 'Active Picklists',
      value: stats.activePicklists,
      description: 'In progress',
      icon: TrendingUp,
      color: 'text-chart-2'
    },
    {
      title: "Today's Shipments",
      value: stats.todayShipments,
      description: 'Orders shipped',
      icon: Warehouse,
      color: 'text-chart-3'
    },
    {
      title: 'Stockouts',
      value: stats.stockouts,
      description: 'Last 7 days',
      icon: AlertTriangle,
      color: 'text-destructive'
    },
    {
      title: 'Near Capacity',
      value: stats.nearCapacityLocations,
      description: 'Locations ≥90%',
      icon: MapPin,
      color: 'text-warning'
    }
  ];

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary rounded-lg">
          <BarChart3 className="h-6 w-6 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Warehouse operations overview</p>
        </div>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-5">
          {[...Array(5)].map((_, i) => (
            <Card key={i}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Loading...</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-8 bg-muted animate-pulse rounded" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-5">
          {statCards.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common warehouse operations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <a href="/inbound" className="block p-3 rounded-lg border hover:bg-muted transition-colors">
              <div className="font-medium">Receive Inbound Order</div>
              <div className="text-sm text-muted-foreground">Process incoming inventory</div>
            </a>
            <a href="/picklists" className="block p-3 rounded-lg border hover:bg-muted transition-colors">
              <div className="font-medium">Create Picklist</div>
              <div className="text-sm text-muted-foreground">Generate new pick orders</div>
            </a>
            <a href="/shipments" className="block p-3 rounded-lg border hover:bg-muted transition-colors">
              <div className="font-medium">Process Shipment</div>
              <div className="text-sm text-muted-foreground">Ship packed orders</div>
            </a>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Alerts</CardTitle>
            <CardDescription>Important notifications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {stats.stockouts > 0 && (
              <div className="flex items-start gap-2 p-3 rounded-lg bg-destructive/10">
                <AlertTriangle className="h-5 w-5 text-destructive mt-0.5" />
                <div>
                  <div className="font-medium">Stockout Alert</div>
                  <div className="text-sm text-muted-foreground">
                    {stats.stockouts} SKU(s) out of stock in the last 7 days
                  </div>
                </div>
              </div>
            )}
            {stats.nearCapacityLocations > 0 && (
              <div className="flex items-start gap-2 p-3 rounded-lg bg-warning/10">
                <MapPin className="h-5 w-5 text-warning mt-0.5" />
                <div>
                  <div className="font-medium">Capacity Warning</div>
                  <div className="text-sm text-muted-foreground">
                    {stats.nearCapacityLocations} location(s) near capacity
                  </div>
                </div>
              </div>
            )}
            {stats.stockouts === 0 && stats.nearCapacityLocations === 0 && (
              <div className="text-center py-4 text-muted-foreground">
                No alerts at this time
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
