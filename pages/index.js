import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// --- CONFIG PLACEHOLDERS ---
// Replace these with real environment variables from Vercel / Supabase / Stripe
const SUPABASE_URL = "https://your-supabase-project-url";
const SUPABASE_ANON_KEY = "your-supabase-anon-key";
const STRIPE_PUBLIC_KEY = "your-stripe-publishable-key";

export default function Home() {
  const [user, setUser] = useState(null);

  // Placeholder login/signup function
  const handleAuth = async () => {
    alert("This would connect to Supabase Auth for sign up/login.");
    setUser({ email: "demo@user.com" });
  };

  // Placeholder checkout function
  const handleCheckout = async () => {
    alert("This would redirect to Stripe Checkout.");
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <Card className="w-full max-w-lg shadow-xl rounded-2xl">
        <CardContent className="p-8 space-y-6 text-center">
          <h1 className="text-3xl font-bold text-gray-800">
            🚀 SaaS Boilerplate Starter
          </h1>
          <p className="text-gray-600">
            Next.js + Supabase + Stripe (100% web-based deployable)
          </p>

          {!user ? (
            <Button className="w-full" onClick={handleAuth}>
              Sign Up / Log In
            </Button>
          ) : (
            <div className="space-y-4">
              <p className="text-gray-700">Welcome, {user.email}</p>
              <Button className="w-full" onClick={handleCheckout}>
                Upgrade to Pro (Stripe Checkout)
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
