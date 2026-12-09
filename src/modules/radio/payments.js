export async function createCheckout(
    request,
    env
) {

    const body =
        await request.json();

    return Response.json({

        success: true,

        product:
            body.product,

        amount:
            body.amount,

        status:
            "pending",

        message:
            "Connect Stripe checkout here"

    });

}

export async function verifyPayment(
    request,
    env
) {

    return Response.json({
        success: true
    });

}

export async function webhook(
    request,
    env
) {

    return new Response(
        "OK"
    );

}
