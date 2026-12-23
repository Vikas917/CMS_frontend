
import { Component, inject } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

interface OrderItem {
  id: number;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

interface OrderDetails {
  orderId: string;
  orderDate: string;
  customer: {
    fullName: string;
    phone: string;
    email: string;
    address: string;
    city: string;
    pincode: string;
    landmark?: string;
  };
  items: OrderItem[];
  subtotal: number;
  cgst: number;
  sgst: number;
  deliveryCharge: number;
  total: number;
  paymentMethod: string;
  paymentStatus?: string;
  orderStatus?: string;
}

@Component({
  selector: 'app-order-confirmation',
  standalone: true,
  imports: [CommonModule, RouterLink, MatIconModule],
  templateUrl: './order-confirmation.html',
  styleUrl: './order-confirmation.scss'
})
export class OrderConfirmation {

  private location = inject(Location);

  order: OrderDetails | null = null;

  constructor() {
    const state = this.location.getState() as {
      order?: OrderDetails
    };

    this.order = state?.order ?? null;
  }

  // Download PDF Bill

  generateBillPdf(): void {

    if (!this.order) {
      alert('Order details are not available.');
      return;
    }

    const order = this.order;
    const doc = new jsPDF();

    const customer = order.customer;

    const subtotal = order.subtotal;
    const cgst = order.cgst;
    const sgst = order.sgst;
    const delivery = order.deliveryCharge;
    const total = order.total;

    // Header
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(121, 82, 57);

    doc.text('CAFFEINE & CO.', 105, 20, {
      align: 'center'
    });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);

    doc.text('Fresh Coffee. Great Moments.', 105, 27, {
      align: 'center'
    });

    doc.setDrawColor(190, 150, 115);
    doc.line(15, 33, 195, 33);

    // Bill Heading
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(50, 50, 50);

    doc.text('ORDER BILL SUMMARY', 15, 44);

    // Order Details
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);

    doc.text(`Order ID: ${order.orderId}`, 15, 54);
    doc.text(`Date: ${order.orderDate}`, 15, 61);
    doc.text(`Payment Method: ${order.paymentMethod}`, 15, 68);
    doc.text(`Payment Status: ${order.paymentStatus || 'Pending'}`, 15, 75);

    // Customer Details
    doc.setFont('helvetica', 'bold');
    doc.text('CUSTOMER DETAILS', 15, 89);

    doc.setFont('helvetica', 'normal');

    doc.text(`Name: ${customer.fullName}`, 15, 97);
    doc.text(`Phone: ${customer.phone}`, 15, 104);
    doc.text(`Email: ${customer.email}`, 15, 111);

    doc.text('Delivery Address:', 15, 118);

    const address = [
      customer.address,
      customer.landmark,
      customer.city,
      customer.pincode
    ].filter(Boolean).join(', ');

    const addressLines = doc.splitTextToSize(address, 175);

    doc.text(addressLines, 15, 125);

    // Product Table
    const tableStartY = 132 + (addressLines.length - 1) * 5;

    autoTable(doc, {
      startY: tableStartY,

      head: [[
        'Product',
        'Quantity',
        'Unit Price',
        'Amount'
      ]],

      body: order.items.map(item => [
        item.name,
        item.quantity.toString(),
        `Rs. ${item.price.toFixed(2)}`,
        `Rs. ${(item.price * item.quantity).toFixed(2)}`
      ]),

      theme: 'grid',

      headStyles: {
        fillColor: [121, 82, 57],
        textColor: 255,
        fontStyle: 'bold'
      },

      styles: {
        fontSize: 9,
        cellPadding: 4
      },

      alternateRowStyles: {
        fillColor: [250, 245, 240]
      },

      margin: {
        left: 15,
        right: 15
      }
    });

    // Position after product table
    let finalY = (doc as any).lastAutoTable.finalY + 12;

    // Add a new page if there isn't enough room for the summary
    if (finalY > 230) {
      doc.addPage();
      finalY = 25;
    }

    // Price Breakdown
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(60, 60, 60);

    doc.text('Subtotal:', 135, finalY);
    doc.text(`Rs. ${subtotal.toFixed(2)}`, 195, finalY, {
      align: 'right'
    });

    doc.text('CGST (2.5%):', 135, finalY + 8);
    doc.text(`Rs. ${cgst.toFixed(2)}`, 195, finalY + 8, {
      align: 'right'
    });

    doc.text('SGST (2.5%):', 135, finalY + 16);
    doc.text(`Rs. ${sgst.toFixed(2)}`, 195, finalY + 16, {
      align: 'right'
    });

    doc.text('Delivery Charge:', 135, finalY + 24);
    doc.text(`Rs. ${delivery.toFixed(2)}`, 195, finalY + 24, {
      align: 'right'
    });

    doc.setDrawColor(190, 150, 115);
    doc.line(130, finalY + 29, 195, finalY + 29);

    // Final Amount
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(121, 82, 57);

    doc.text('TOTAL AMOUNT:', 135, finalY + 39);
    doc.text(`Rs. ${total.toFixed(2)}`, 195, finalY + 39, {
      align: 'right'
    });

    // Footer
    const pageHeight = doc.internal.pageSize.height;

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(10);
    doc.setTextColor(130, 110, 95);

    doc.text(
      'Thank you for ordering with Caffeine & Co.!',
      105,
      pageHeight - 17,
      { align: 'center' }
    );

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);

    doc.text(
      'This is a computer-generated bill summary.',
      105,
      pageHeight - 10,
      { align: 'center' }
    );

    // Download PDF
    doc.save(`Cafe-Bill-${order.orderId}.pdf`);
  }

}
