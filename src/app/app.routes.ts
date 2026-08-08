import { Routes } from '@angular/router';

import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Home } from './pages/home/home';

import { AdminLayout } from './layouts/admin-layout/admin-layout';

import { Dashboard } from './pages/admin/dashboard/dashboard';
import { Users } from './pages/admin/users/users';
import { Products } from './pages/admin/products/products';
import { Categories } from './pages/admin/categories/categories';
import { Orders } from './pages/orders/orders';

import { authGuard } from './guards/auth-guard';
import { adminGuard } from './guards/admin-guard';
import { ProductDetails } from './pages/product-details/product-details';
import { Cart } from './pages/cart/cart';
import { Checkout } from './pages/checkout/checkout';
import { OrderSuccess } from './pages/order-success/order-success';
import { AdminOrders } from './pages/admin/admin-orders/admin-orders';
import { PurchaseHistory } from './pages/purchase-history/purchase-history';
import { TrackOrder } from './pages/track-order/track-order';
import { ProductCatalog } from './pages/product-catalog/product-catalog';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: 'register',
    component: Register
  },

  {
    path: 'home',
    component: Home,
    canActivate: [authGuard]
  },

  {
    path: 'product/:id',
    component: ProductDetails
  },

  {
    path: 'cart',
    component: Cart
  },
  {
    path: 'checkout',
    component: Checkout
  },

  {
    path: 'order-success/:id',
    component: OrderSuccess
  },

  {
    path: 'orders',
    component: Orders
  },

  {
    path: 'purchase-history',
    component: PurchaseHistory
  },

  {
    path: 'track-order/:id',
    component: TrackOrder
  },
  {
    path: 'products-catalog',
    component: ProductCatalog
  },

  {
    path: 'admin',
    component: AdminLayout,
    canActivate: [authGuard, adminGuard],
    children: [

      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },

      {
        path: 'dashboard',
        component: Dashboard
      },

      {
        path: 'users',
        component: Users
      },

      {
        path: 'products',
        component: Products
      },

      {
        path: 'categories',
        component: Categories
      },

      {
        path: 'orders',
        component: AdminOrders
      }

    ]
  },

  {
    path: '**',
    redirectTo: 'login'
  }

];