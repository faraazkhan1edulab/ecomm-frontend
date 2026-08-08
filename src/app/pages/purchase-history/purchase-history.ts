import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Header } from '../../components/header/header';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../services/auth';
import { environment } from '../../../enviorments/enviorment';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import jsPDF from 'jspdf';

@Component({
  selector: 'app-purchase-history',
  standalone: true,
  imports: [
    CommonModule,
    Header,
    MatCardModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './purchase-history.html',
  styleUrl: './purchase-history.css',
})
export class PurchaseHistory {

  private auth = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);
  private router = inject(Router);
  private snackbar = inject(MatSnackBar);

  environment = environment;
  purchases: any[] = [];

  ngOnInit() {
    this.loadHistory();
  }

  loadHistory() {
    this.auth.getMyOrders().subscribe({
      next: (res: any) => {
        this.purchases = res || [];
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  buyAgain(order: any) {
    this.auth.buyAgain(order.id).subscribe({
      next: (res: any) => {
        this.snackbar.open(res.message, 'Close', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'top'
        });
        this.auth.notifyCartChanged();
        this.router.navigate(['/cart']);
      }
    });
  }

  downloadInvoice(order: any) {

    this.auth.getInvoice(order.id).subscribe({
      next: (res: any) => {

        const invoice = res.order;
        const items = res.items || [];

        const doc = new jsPDF('p', 'mm', 'a4');

        // ===== Colors =====
        const blue = [63, 83, 122] as const;
        const dark = [31, 41, 55] as const;
        const gray = [107, 114, 128] as const;
        const light = [239, 242, 247] as const;

        // ===== Background =====
        doc.setFillColor(248, 249, 251);
        doc.rect(0, 0, 210, 297, 'F');

        // ===== Header =====
        doc.setFillColor(...blue);
        doc.rect(0, 0, 210, 38, 'F');

        doc.setTextColor(255, 255, 255);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(20);
        doc.text('StyleHub', 16, 18);

        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text('Premium Fashion Store', 16, 26);

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(26);
        doc.text('INVOICE', 148, 22);

        // ===== Invoice Info =====
        doc.setTextColor(...dark);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        doc.text(`Invoice Number: INV-${invoice.id}`, 16, 50);
        doc.setFont('helvetica', 'normal');
        doc.text(
          `Date: ${new Date(invoice.created_at).toLocaleDateString()}`,
          16,
          58
        );

        // ===== Bill From =====
        doc.setFont('helvetica', 'bold');
        doc.text('Bill From', 16, 74);
        doc.setFont('helvetica', 'normal');
        doc.text('StyleHub Pvt. Ltd.', 16, 82);
        doc.text('Mumbai, Maharashtra, India', 16, 89);
        doc.text('support@stylehub.com', 16, 96);

        // ===== Bill To =====
        doc.setFont('helvetica', 'bold');
        doc.text('Bill To', 118, 74);
        doc.setFont('helvetica', 'normal');
        doc.text(`${invoice.first_name} ${invoice.last_name}`, 118, 82);
        doc.text(invoice.email, 118, 89);
        doc.text(invoice.phone || '', 118, 96);

        const address = doc.splitTextToSize(invoice.shipping_address || '-',70);

        doc.text(address, 118, 104);

        // ===== Table Header =====
        doc.setFillColor(...light);
        doc.rect(16, 122, 178, 10, 'F');

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.text('Item', 20, 129);
        doc.text('Qty', 108, 129);
        doc.text('Rate', 130, 129);
        doc.text('Amount', 165, 129);

        // ===== Table Rows =====
        doc.setFont('helvetica', 'normal');

        let y = 140;
        let subtotal = 0;

        items.forEach((item: any) => {

          const amount = Number(item.price) * Number(item.quantity);

          subtotal += amount;

          doc.text(item.product_name, 20, y);
          doc.text(String(item.quantity), 108, y);
          doc.text(`₹ ${Number(item.price).toFixed(2)}`, 130, y);
          doc.text(`₹ ${amount.toFixed(2)}`, 165, y);

          doc.setDrawColor(220, 220, 220);
          doc.line(16, y + 3, 194, y + 3);

          y += 12;

        });

        const shipping = 0;
        const discount = 0;
        const tax = 0;
        const total = subtotal + shipping + tax - discount;

        // ===== Totals =====
        y += 10;

        doc.setFont('helvetica', 'normal');
        doc.text('Subtotal', 140, y);
        doc.text(`₹ ${subtotal.toFixed(2)}`, 170, y);

        y += 8;

        doc.text('Discount', 140, y);
        doc.text(`₹ ${discount.toFixed(2)}`, 170, y);

        y += 8;

        doc.text('Tax', 140, y);
        doc.text(`₹ ${tax.toFixed(2)}`, 170, y);

        y += 8;

        doc.text('Payment Method', 140, y);
        doc.text(invoice.payment_method, 170, y);

        y += 8;

        doc.text('Payment Status', 140, y);
        doc.text(invoice.payment_status, 170, y);

        // ===== Total Box =====
        y += 14;

        doc.setFillColor(...blue);
        doc.rect(120, y, 74, 14, 'F');

        doc.setTextColor(255, 255, 255);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(14);
        doc.text('Total', 126, y + 9);
        doc.text(`₹ ${total.toFixed(2)}`, 170, y + 9);

        // ===== Footer =====
        doc.setTextColor(...gray);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);

        doc.text(
          'Thank you for shopping with StyleHub.',
          16,
          275
        );

        doc.text(
          'This is a system-generated invoice and does not require a signature.',
          16,
          282
        );

        doc.save(`StyleHub-Invoice-${invoice.id}.pdf`);

      },
      error: (err) => {

        console.log(err);

      }

    });

  }

  trackOrder(order: any) {
    this.router.navigate(['/track-order', order.id]);
  }
}
