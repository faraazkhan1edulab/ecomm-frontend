import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../enviorments/enviorment';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);
  private cartChanged = new Subject<void>();
  cartChanged$ = this.cartChanged.asObservable();

  notifyCartChanged() {
    this.cartChanged.next();
  }

  login(data: any) {
    return this.http.post(`${environment.apiUrl}/login`, data);
  }

  register(data: any) {
    return this.http.post(`${environment.apiUrl}/register`, data);
  }

  getUsers() {
    return this.http.get(`${environment.apiUrl}/getUsers`);
  }

  updateUsers(id: number, status: string) {
    const users = { id, status }
    return this.http.post(`${environment.apiUrl}/update`, users);
  }

  getCategories() {
    return this.http.get(`${environment.apiUrl}/getCategories`);
  }

  addCategories(data: any) {
    return this.http.post(`${environment.apiUrl}/addCategories`, data);
  }

  updateCategories(id: number, data: any) {
    return this.http.put(`${environment.apiUrl}/updateCategories/${id}`, data);
  }

  deleteCategories(id: number) {
    return this.http.delete(`${environment.apiUrl}/deleteCategories/${id}`);
  }

  //product servises
  addProducts(data: any) {
    return this.http.post(`${environment.apiUrl}/addproducts`, data);
  }

  getProducts() {
    return this.http.get(`${environment.apiUrl}/getProducts`);
  }

  getById(id: number) {
    return this.http.get(`${environment.apiUrl}/getById/${id}`);
  }

  updateProducts(id: number, data: any) {
    return this.http.put(`${environment.apiUrl}/updateProducts/${id}`, data);
  }

  deleteProducts(id: number) {
    return this.http.delete(`${environment.apiUrl}/deleteProducts/${id}`);
  }

  getDashboardStats() {
    return this.http.get(`${environment.apiUrl}/dashboardStatus`);
  }

  uploadProductImage(file: File) {
    const formData = new FormData();
    formData.append('image', file);
    return this.http.post(`${environment.apiUrl}/uploadProductImage`, formData);
  }

  addToCart(data: any) {
    return this.http.post(`${environment.apiUrl}/addToCart`, data);
  }

  getCart() {
    return this.http.get(`${environment.apiUrl}/getCart`);
  }

  updateCartItem(id: number, data: any) {
    return this.http.put(`${environment.apiUrl}/updateCartItem/${id}`, data);
  }

  removeCartItem(id: number) {
    return this.http.delete(`${environment.apiUrl}/removeCartItem/${id}`);
  }

  checkout(data: any) {
    return this.http.post(`${environment.apiUrl}/checkout`, data);
  }

  getMyOrders() {
    return this.http.get(`${environment.apiUrl}/myOrders`);
  }

  getOrderDetails(id: number) {
    return this.http.get(`${environment.apiUrl}/myOrders/${id}`);
  }

  getAdminOrders() {
    return this.http.get(`${environment.apiUrl}/admin/orders`);
  }

  getAdminOrderDetails(id: number) {
    return this.http.get(`${environment.apiUrl}/admin/orders/${id}`);
  }

  updateOrderStatus(id: number, data: any) {
    return this.http.put(`${environment.apiUrl}/admin/orders/${id}/status`, data);
  }

  buyAgain(orderId: number) {
    return this.http.post(`${environment.apiUrl}/orders/${orderId}/buy-again`, {});
  }

  getInvoice(orderId: number) {
    return this.http.get(`${environment.apiUrl}/orders/${orderId}/invoice`);
  }

  getProductCatalog(filters: any) {
    let params = new HttpParams();
    Object.keys(filters).forEach(key => {
      if (filters[key] !== '' && filters[key] !== null && filters[key] !== undefined) 
      {
        params = params.set(key, filters[key]);
      }
    });
    return this.http.get(`${environment.apiUrl}/products-catalog`,{ params });
  }

  saveLogin(token: string, user: any) {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
  }

  logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }

  getToken() {
    return localStorage.getItem("token");
  }

  getUser() {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  }

  isLoggedIn() {
    return !!this.getToken();
  }

  isAdmin() {
    return this.getUser()?.role === "admin";
  }

}