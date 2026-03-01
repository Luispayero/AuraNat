import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { supabase } from '@/lib/supabase';

// Initialize with a dummy key if not present (will fail gracefully)
const resend = new Resend(process.env.RESEND_API_KEY as string);

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, email, items } = body;

        const total = items.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0);
        const itemListHTML = items.map((item: any) =>
            `<li>${item.name} (${item.quantity}x) - €${(item.price * item.quantity).toFixed(2)}</li>`
        ).join('');

        // --- DATABASE OPERATIONS (SUPABASE) ---
        try {
            console.log("Iniciando registro de pedido en DB para:", name);
            // 1. Create order record
            const { data: orderData, error: orderError } = await supabase
                .from('orders')
                .insert([{
                    customer_name: name,
                    customer_email: email,
                    total: total,
                    status: 'pagado'
                }])
                .select();

            if (orderError) {
                console.error("Error al insertar pedido:", orderError);
                throw orderError;
            }

            const orderId = orderData[0].id;
            console.log("Pedido creado con ID:", orderId);

            // 2. Insert order items and deduct stock
            for (const item of items) {
                console.log(`Procesando item: ${item.name} (ID: ${item.id})`);
                // Insert order item
                const { error: itemError } = await supabase
                    .from('order_items')
                    .insert([{
                        order_id: orderId,
                        product_id: item.id,
                        name: item.name,
                        quantity: item.quantity,
                        price: item.price
                    }]);

                if (itemError) {
                    console.error(`Error al insertar item ${item.name}:`, itemError);
                }

                // Deduct stock
                const { data: pData, error: pError } = await supabase
                    .from('products')
                    .select('stock')
                    .eq('id', item.id)
                    .single();

                if (pError) {
                    console.error(`Error al buscar stock de ${item.name}:`, pError);
                } else if (pData) {
                    const { error: uError } = await supabase
                        .from('products')
                        .update({ stock: Math.max(0, pData.stock - item.quantity) })
                        .eq('id', item.id);

                    if (uError) console.error(`Error al actualizar stock de ${item.name}:`, uError);
                    else console.log(`Stock actualizado para ${item.name}. Nuevo stock: ${pData.stock - item.quantity}`);
                }
            }
            console.log("Operaciones de base de datos finalizadas con éxito");
        } catch (dbError: any) {
            console.error("Error crítico de base de datos:", dbError.message || dbError);
            // We continue with email even if DB fails to ensure customer gets notified
        }

        // --- EMAIL OPERATIONS (RESEND) ---
        if (process.env.RESEND_API_KEY) {
            // Send confirmation to customer (Isolated try/catch for Sandbox limitations)
            try {
                await resend.emails.send({
                    from: 'AuraNat <onboarding@resend.dev>',
                    to: email,
                    subject: 'Confirmación de tu pedido en AuraNat',
                    html: `
            <h1>¡Gracias por tu compra, ${name}!</h1>
            <p>Hemos recibido tu pedido de jabones artesanales y ya estamos preparándolo.</p>
            <h2>Resumen del Pedido:</h2>
            <ul>${itemListHTML}</ul>
            <p><strong>Total: €${total.toFixed(2)}</strong></p>
            <p>Te avisaremos cuando el paquete esté en camino.</p>
            <br/>
            <p>Saludos,<br/>El equipo de AuraNat</p>
          `,
                });
            } catch (customerEmailError) {
                console.error("No se pudo enviar email al cliente (Limitación de Sandbox Resend):", customerEmailError);
            }

            // Send notification to the store owner
            await resend.emails.send({
                from: 'AuraNat Store <onboarding@resend.dev>',
                to: 'luispayero32@gmail.com',
                subject: 'Nuevo Pedido Recibido!',
                html: `
          <h1>¡Nuevo pedido de ${name}!</h1>
          <p>Email del cliente: ${email}</p>
          <h2>Detalles:</h2>
          <ul>${itemListHTML}</ul>
          <p><strong>Total: €${total.toFixed(2)}</strong></p>
        `,
            });

            return NextResponse.json({ success: true });
        } else {
            return NextResponse.json({ success: true, simulated: true });
        }

    } catch (error: any) {
        console.error('API error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
