export type StripeCheckoutResult =
  | { ok: true; checkoutUrl: string }
  | { ok: false; error: string };

export async function startStripeCheckout(email: string): Promise<StripeCheckoutResult> {
  try {
    const res = await fetch("/api/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json().catch(() => null);
    if (!data) {
      return { ok: false, error: "Payment service returned an invalid response. Please try again." };
    }
    if (data.checkoutUrl) {
      return { ok: true, checkoutUrl: data.checkoutUrl as string };
    }
    return { ok: false, error: data.error || "Failed to create checkout session" };
  } catch {
    return { ok: false, error: "Network error. Please try again." };
  }
}
