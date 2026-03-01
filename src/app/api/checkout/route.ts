import { NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
    apiVersion: '2026-02-25.clover',
});

// Calculate order amount dynamically securely on the server
const calculateOrderAmount = (items: any[]) => {
    // In a real app we would verify items against a database
    const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    // Stripe expects the amount in cents
    return Math.round(total * 100);
};

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { items } = body;

        // Create a PaymentIntent with the order amount and currency
        const paymentIntent = await stripe.paymentIntents.create({
            amount: calculateOrderAmount(items),
            currency: 'eur',
            // In the latest version of the API, specifying the `automatic_payment_methods` parameter is optional because Stripe enables its functionality by default.
            automatic_payment_methods: {
                enabled: true,
            },
        });

        return NextResponse.json({
            clientSecret: paymentIntent.client_secret,
        });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
