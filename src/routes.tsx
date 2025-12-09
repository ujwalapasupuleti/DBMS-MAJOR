import type { ReactNode } from 'react';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Picklists from './pages/Picklists';
import Packs from './pages/Packs';
import Shipments from './pages/Shipments';
import Analytics from './pages/Analytics';
import SKUs from './pages/SKUs';
import Warehouses from './pages/Warehouses';
import Locations from './pages/Locations';
import Carriers from './pages/Carriers';
import Admin from './pages/Admin';
import Login from './pages/Login';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Login',
    path: '/login',
    element: <Login />
  },
  {
    name: 'Dashboard',
    path: '/',
    element: <Layout><Dashboard /></Layout>
  },
  {
    name: 'Inventory',
    path: '/inventory',
    element: <Layout><Inventory /></Layout>
  },
  {
    name: 'Picklists',
    path: '/picklists',
    element: <Layout><Picklists /></Layout>
  },
  {
    name: 'Packs',
    path: '/packs',
    element: <Layout><Packs /></Layout>
  },
  {
    name: 'Shipments',
    path: '/shipments',
    element: <Layout><Shipments /></Layout>
  },
  {
    name: 'Analytics',
    path: '/analytics',
    element: <Layout><Analytics /></Layout>
  },
  {
    name: 'SKUs',
    path: '/skus',
    element: <Layout><SKUs /></Layout>
  },
  {
    name: 'Warehouses',
    path: '/warehouses',
    element: <Layout><Warehouses /></Layout>
  },
  {
    name: 'Locations',
    path: '/locations',
    element: <Layout><Locations /></Layout>
  },
  {
    name: 'Carriers',
    path: '/carriers',
    element: <Layout><Carriers /></Layout>
  },
  {
    name: 'Admin',
    path: '/admin',
    element: <Layout><Admin /></Layout>
  }
];

export default routes;
