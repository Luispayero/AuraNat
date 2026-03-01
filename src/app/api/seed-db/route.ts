import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { products } from '@/data/products';

export async function GET() {
    try {
        // 1. We will insert the products from the static file into the database
        // In a real scenario, we'd run a SQL migration first.
        // But since we are connected via API key and we just need the table, 
        // we can try creating records and let Supabase auto-handle if configured, 
        // or we just assume the user uses the Supabase SQL editor to create the table.

        let results = [];

        for (const product of products) {
            const { data, error } = await supabase
                .from('products')
                .upsert({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    description: product.description,
                    ingredients: product.ingredients,
                    stock: 50 // Adding an initial stock of 50 units for each soap
                });

            if (error) {
                console.error("Error inserting product:", error);
                results.push({ id: product.id, error: error.message });
            } else {
                results.push({ id: product.id, success: true });
            }
        }

        return NextResponse.json({ message: "Seed attempt completed", results });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
