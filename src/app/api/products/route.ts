import { NextResponse } from 'next/server';
import { getProducts, saveProduct } from '@/lib/store-data';

export async function GET() {
  try {
    const products = await getProducts();
    return NextResponse.json({ success: true, data: products });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch products' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.name || !body.brand || !body.variants || body.variants.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Nom, marque et variantes obligatoires' },
        { status: 400 }
      );
    }

    const saved = await saveProduct(body);
    return NextResponse.json({ success: true, data: saved }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Erreur lors de la sauvegarde du produit' }, { status: 500 });
  }
}

