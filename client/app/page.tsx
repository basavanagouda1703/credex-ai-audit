import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-gray-800">
        <h1 className="text-2xl font-bold">Credex Audit</h1>

        <button className="bg-white text-black px-5 py-2 rounded-lg font-medium hover:bg-gray-200 transition">
          Get Started
        </button>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-28">

        <div className="bg-gray-900 border border-gray-800 px-4 py-2 rounded-full text-sm mb-6">
          Save up to 40% on AI subscriptions
        </div>

        <h1 className="text-5xl md:text-7xl font-bold max-w-4xl leading-tight">
          Stop Overspending on AI Tools
        </h1>

        <p className="text-gray-400 text-lg max-w-2xl mt-6">
          Audit your ChatGPT, Claude, Cursor, Copilot and AI infrastructure spend instantly.
        </p>

        <div className="flex gap-4 mt-10 flex-wrap justify-center">

          <button className="bg-white text-black px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-gray-200 transition">
            Audit My Spend
            <ArrowRight size={18} />
          </button>

          <button className="border border-gray-700 px-6 py-3 rounded-xl hover:bg-gray-900 transition">
            View Demo
          </button>

        </div>

      </section>

      {/* Features Section */}
      <section className="px-6 py-24 bg-[#111111]">

  <div className="max-w-6xl mx-auto">

    <h2 className="text-4xl font-bold text-center mb-16">
      Why Teams Use Credex Audit
    </h2>

    <div className="grid md:grid-cols-3 gap-8">

      <div className="border border-gray-800 bg-black p-8 rounded-2xl">
        <h3 className="text-2xl font-semibold mb-4">
          Instant Savings Analysis
        </h3>

        <p className="text-gray-400">
          Discover where your startup is overspending on AI subscriptions and APIs.
        </p>
      </div>

      <div className="border border-gray-800 bg-black p-8 rounded-2xl">
        <h3 className="text-2xl font-semibold mb-4">
          Smart Recommendations
        </h3>

        <p className="text-gray-400">
          Get personalized suggestions for cheaper plans and alternative tools.
        </p>
      </div>

      <div className="border border-gray-800 bg-black p-8 rounded-2xl">
        <h3 className="text-2xl font-semibold mb-4">
          Shareable Reports
        </h3>

        <p className="text-gray-400">
          Generate public audit reports your team can review and share instantly.
        </p>
      </div>

    </div>

  </div>

</section>

{/* How It Works */}
<section className="px-6 py-24">

  <div className="max-w-5xl mx-auto text-center">

    <h2 className="text-4xl font-bold mb-16">
      How It Works
    </h2>

    <div className="grid md:grid-cols-3 gap-10">

      <div>
        <div className="text-5xl font-bold text-gray-700 mb-4">01</div>

        <h3 className="text-2xl font-semibold mb-3">
          Enter Your AI Stack
        </h3>

        <p className="text-gray-400">
          Add your ChatGPT, Claude, Cursor, Gemini and API spending details.
        </p>
      </div>

      <div>
        <div className="text-5xl font-bold text-gray-700 mb-4">02</div>

        <h3 className="text-2xl font-semibold mb-3">
          Get Instant Audit
        </h3>

        <p className="text-gray-400">
          Our audit engine analyzes pricing inefficiencies and unnecessary upgrades.
        </p>
      </div>

      <div>
        <div className="text-5xl font-bold text-gray-700 mb-4">03</div>

        <h3 className="text-2xl font-semibold mb-3">
          Save Money
        </h3>

        <p className="text-gray-400">
          Reduce AI infrastructure costs with actionable recommendations.
        </p>
      </div>

    </div>

  </div>

</section>

{/* Audit Form Section */}
<section className="px-6 py-24 bg-[#111111]">

  <div className="max-w-3xl mx-auto">

    <h2 className="text-4xl font-bold text-center mb-12">
      Audit Your AI Spending
    </h2>

    <div className="space-y-6">

      <input
  type="number"
  placeholder="ChatGPT Monthly Spend (₹)"
  className="w-full p-4 rounded-xl bg-black border border-gray-800"
/>

<input
  type="number"
  placeholder="Claude Monthly Spend (₹)"
  className="w-full p-4 rounded-xl bg-black border border-gray-800"
/>

<input
  type="number"
  placeholder="Cursor Monthly Spend (₹)"
  className="w-full p-4 rounded-xl bg-black border border-gray-800"
/>

<input
  type="number"
  placeholder="Gemini Monthly Spend (₹)"
  className="w-full p-4 rounded-xl bg-black border border-gray-800"
/>

      <button className="w-full bg-white text-black py-4 rounded-xl font-semibold hover:bg-gray-200 transition">
        Generate Audit Report
      </button>

    </div>

  </div>

</section>

<footer className="border-t border-gray-800 py-8 text-center text-gray-500">
  Built for startups using AI tools daily.
</footer>

    </main>
  );
}