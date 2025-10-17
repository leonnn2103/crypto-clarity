export default function PremiumUnlock() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="card w-full max-w-lg text-center space-y-4">
        <img src="/logo.png" alt="logo" className="mx-auto h-12 w-12" />
        <h1 className="text-2xl font-bold">Unlock Premium</h1>
        <p>One-time payment of £70 unlocks 25 premium lessons.</p>
        <a className="btn w-full" href="https://buy.stripe.com/7sY6oJgHZ7bG1rwbar8Ra02" target="_blank" rel="noreferrer">Pay £70 with Stripe</a>
      </div>
    </div>
  );
}
