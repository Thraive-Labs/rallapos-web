// Mirrors the field names written by SyncSerializer.publicProduct() and
// PublicReceiptService.publish() in the Flutter app (lib/core/sync/
// sync_serializers.dart, lib/core/services/public_receipt_service.dart) —
// keep in sync with those, see docs/public-website.md in the RallaPos repo.

export interface PublicProduct {
  id: string;
  name: string;
  category_id: string | null;
  price_cents: number;
  unit: string;
  is_bundle: boolean;
  image_url: string | null;
  in_stock: boolean;
}

export interface Category {
  id: string;
  name: string;
  parent_id: string | null;
  position: number;
  is_active: boolean;
}

export interface PublicReceiptItem {
  product_name: string;
  quantity: number;
  unit_price_cents: number;
  line_total_cents: number;
}

export interface PublicReceipt {
  short_id: string;
  created_at: { seconds: number; nanoseconds: number }; // Firestore Timestamp
  subtotal_cents: number;
  discount_cents: number;
  total_cents: number;
  payment_method: string;
  items: PublicReceiptItem[];
  store_name: string;
  store_address: string | null;
  store_phone: string | null;
  customer_first_name: string | null;
}
