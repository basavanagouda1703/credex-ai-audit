"use client";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const [chatgpt, setChatgpt] = useState("");
  const [claude, setClaude] = useState("");
  const [cursor, setCursor] = useState("");
  const [gemini, setGemini] = useState("");

  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const [teamSize, setTeamSize] = useState("");
  const [useCase, setUseCase] = useState("");

  const [auditHistory, setAuditHistory] = useState<any[]>([]);

  const fetchAuditHistory = async () => {
  try {
    const response = await fetch("https://credex-backend-d8p8.onrender.com/audits");

    const data = await response.json();

    setAuditHistory(data);
  } catch (error) {
    console.log(error);
  }
};

useEffect(() => {
  fetchAuditHistory();
}, []);

  const generateAudit = async () => {
  try {
    setLoading(true);

    const response = await fetch(
      "https://credex-backend-d8p8.onrender.com/audit",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chatgpt,
          claude,
          cursor,
          gemini,
          teamSize,
          useCase,
        }),
      }
    );

    const data = await response.json();

    setResult(data);

    fetchAuditHistory();

  } catch (error) {
    console.log(error);
    alert("Backend connection failed");
  }

  setLoading(false);
};

  return (
    <main className="min-h-screen bg-black text-white">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-gray-800">
        <h1 className="text-2xl font-bold">Credex Audit</h1>
     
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
        <a href="#audit-section">
          <button className="bg-white text-black px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-gray-200 transition">
            Audit My Spend
            <ArrowRight size={18} />
          </button>
        </a>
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
  <div className="flex items-center justify-center gap-4 mb-4">
    <span className="text-4xl font-bold text-gray-700">
      01.
    </span>

    <h3 className="text-2xl font-semibold">
      Enter Your AI Stack
    </h3>
  </div>

        <p className="text-gray-400">
          Add your ChatGPT, Claude, Cursor, Gemini and API spending details.
        </p>
      </div>

      <div>
        <div className="flex items-center justify-center gap-4 mb-4">
  <span className="text-4xl font-bold text-gray-700">
    02.
  </span>

  <h3 className="text-2xl font-semibold">
    Get Instant Audit
  </h3>
</div>

        <p className="text-gray-400">
          Our audit engine analyzes pricing inefficiencies and unnecessary upgrades.
        </p>
      </div>

      <div>
        <div className="flex items-center justify-center gap-4 mb-4">
  <span className="text-4xl font-bold text-gray-700">
    03.
  </span>

  <h3 className="text-2xl font-semibold">
    Save Money
  </h3>
</div>

        <p className="text-gray-400">
          Reduce AI infrastructure costs with actionable recommendations.
        </p>
      </div>

    </div>

  </div>

</section>

{/* Audit Form Section */}
<section 
id="audit-section"
className="px-6 py-24 bg-[#111111]">

  <div className="max-w-3xl mx-auto">

    <h2 className="text-4xl font-bold text-center mb-12">
      Audit Your AI Spending
    </h2>

    <div className="space-y-6">

      <input
  type="number"
  placeholder="ChatGPT Monthly Spend (₹)"
  value={chatgpt}
  onChange={(e) => setChatgpt(e.target.value)}
  className="w-full p-3 rounded-lg text-black"
/>

<input
  type="number"
  placeholder="Claude Monthly Spend (₹)"
  value={claude}
  onChange={(e) => setClaude(e.target.value)}
  className="w-full p-3 rounded-lg text-black"
/>

<input
  type="number"
  placeholder="Cursor Monthly Spend (₹)"
  value={cursor}
  onChange={(e) => setCursor(e.target.value)}
  className="w-full p-3 rounded-lg text-black"
/>

<input
  type="number"
  placeholder="Gemini Monthly Spend (₹)"
  value={gemini}
  onChange={(e) => setGemini(e.target.value)}
  className="w-full p-3 rounded-lg text-black"
  />

<input
  type="number"
  placeholder="Team Size"
  value={teamSize}
  onChange={(e) => setTeamSize(e.target.value)}
  className="w-full p-3 rounded-lg text-black"
/>

<select
  value={useCase}
  onChange={(e) => setUseCase(e.target.value)}
  className="w-full p-3 rounded-lg text-black"
>
  <option value="">Select Primary Use Case</option>
  <option value="coding">Coding</option>
  <option value="research">Research</option>
  <option value="writing">Writing</option>
  <option value="data-analysis">Data Analysis</option>
</select>

      <button
  onClick={generateAudit}
  disabled={loading}
  className="bg-white text-black px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
>
  {loading ? "Generating Report..." : "Generate Audit Report"}
</button>

      {result && (
  <div className="mt-10 grid md:grid-cols-3 gap-6">

    {/* Total Spend */}
    <div className="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-md">
      <h3 className="text-gray-400 text-lg mb-2">
        Monthly Spend
      </h3>

      <p className="text-3xl font-bold text-white">
        ₹{result.total}
      </p>
    </div>

    {/* Savings */}
    <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-6 backdrop-blur-md">
      <h3 className="text-green-300 text-lg mb-2">
        Potential Savings
      </h3>

      <p className="text-3xl font-bold text-green-400">
        ₹{result.savings}
      </p>
    </div>

    {/* Recommendation */}
    <div className="bg-blue-500/10 border border-blue-500/30 rounded-2xl p-6 backdrop-blur-md">
      <h3 className="text-blue-300 text-lg mb-2">
        Recommendation
      </h3>

     
        <ul className="space-y-2">
  {result.recommendations.map((item: string, index: number) => (
    <li key={index}>
       {item}
    </li>
  ))}
</ul>

    </div>

  </div>
)}

    </div>

  </div>

</section>

<div className="mt-12">
  <h2 className="text-3xl font-bold text-white mb-6">
    Audit History
  </h2>

  <div className="grid gap-4">
    {auditHistory.map((audit, index) => (
      <div
        key={index}
        className="bg-white/10 border border-white/20 rounded-xl p-4 text-white"
      >
        <p>ChatGPT Spend: ₹{audit.chatgpt}</p>
        <p>Claude Spend: ₹{audit.claude}</p>
        <p>Cursor Spend: ₹{audit.cursor}</p>
        <p>Gemini Spend: ₹{audit.gemini}</p>

        <p className="font-bold mt-2">
          Total Spend: ₹{audit.total}
        </p>

        <p className="text-green-400">
          Savings: ₹{audit.savings}
        </p>

        <p className="mt-2 text-sm text-gray-300">
          {audit.recommendation}
        </p>
      </div>
    ))}
  </div>
</div>

<footer className="border-t border-gray-800 py-8 text-center text-gray-500">
  Built for startups using AI tools daily.
</footer>

    </main>
  );
}