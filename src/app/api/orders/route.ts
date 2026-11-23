import { NextResponse } from 'next/server';
import { getOrders, createOrder } from '@/lib/store-data';
import { generateTrackingCode } from '@/lib/utils';
import { calculateShippingFee } from '@/data/wilayas';
import { DeliveryType } from '@/types';

export async function GET() {
  try {
    const orders = await getOrders();
    return NextResponse.json({ success: true, data: orders });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch orders' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body.customer_name || !body.customer_phone || !body.wilaya_code || !body.items || body.items.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Champs obligatoires manquants (nom, téléphone, wilaya, articles).' },
        { status: 400 }
      );
    }

    const deliveryType: DeliveryType = body.delivery_type === 'stopdesk' ? 'stopdesk' : 'domicile';
    const subtotal = body.items.reduce((acc: number, item: any) => acc + (item.price * item.quantity), 0);
    const shippingCost = body.wilaya_code === '16' && subtotal >= 30000 
      ? 0 
      : (body.shipping_cost || calculateShippingFee(body.wilaya_code, deliveryType));
    const totalAmount = subtotal + shippingCost;
    const trackingCode = body.tracking_code || generateTrackingCode();

    const newOrderData = {
      tracking_code: trackingCode,
      customer_name: body.customer_name.trim(),
      customer_phone: body.customer_phone.trim(),
      customer_phone_alt: body.customer_phone_alt?.trim() || undefined,
      wilaya_code: body.wilaya_code,
      wilaya_name: body.wilaya_name || 'Alger',
      commune: body.commune?.trim() || 'Alger',
      delivery_type: deliveryType,
      shipping_cost: shippingCost,
      items: body.items,
      subtotal,
      total_amount: totalAmount,
      order_notes: body.order_notes?.trim() || undefined,
      status: 'nouveau' as const,
    };

    const savedOrder = await createOrder(newOrderData);

    return NextResponse.json({ success: true, data: savedOrder }, { status: 201 });
  } catch (error) {
    console.error('API Order creation error:', error);
    return NextResponse.json({ success: false, error: 'Erreur lors de la création de la commande' }, { status: 500 });
  }
}


