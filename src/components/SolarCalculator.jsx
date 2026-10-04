import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sun, IndianRupee, Zap, PiggyBank, Clock, TrendingUp } from "lucide-react";
import { calculateSolar, ASSUMPTIONS } from "../utils/solarCalculator";

const MIN_BILL = 500;
const MAX_BILL = 20000;

const inr = (value) => `₹${Math.round(value).toLocaleString("en-IN")}`;

function ResultCard({ icon, label, value, highlight = false }) {
  return (
    <div
      className={`rounded-xl p-4 text-left ${
        highlight ? "bg-orange-400 text-white" : "bg-gray-50 text-blue-900 border border-gray-100"
      }`}
    >
      <div className={`mb-2 ${highlight ? "text-white" : "text-orange-400"}`}>{icon}</div>
      <p className={`text-xs mb-1 ${highlight ? "text-orange-50" : "text-gray-500"}`}>{label}</p>
      <p className="text-xl font-bold">{value}</p>
    </div>
  );
}

export default function SolarCalculator() {
  const [billInput, setBillInput] = useState("3000");

  const bill = Number(billInput);
  const isValid = Number.isFinite(bill) && bill >= 100;
  const result = isValid ? calculateSolar(bill) : null;

  const sliderValue = Math.min(Math.max(bill || MIN_BILL, MIN_BILL), MAX_BILL);

  return (
    <section id="solar-calculator" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto text-center">
        <div className="flex justify-center mb-3 text-orange-400">
          <Sun size={36} />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-3 text-blue-900">
          Solar Savings Calculator
        </h2>
        <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
          Enter your monthly electricity bill and get an instant estimate of the
          system size, cost, subsidy and savings.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-5 gap-8 bg-white rounded-2xl shadow-lg border border-gray-100 p-6 md:p-8 text-left"
        >
          {/* Inputs */}
          <div className="md:col-span-2">
            <label htmlFor="bill" className="block font-semibold text-blue-900 mb-2">
              Your monthly electricity bill
            </label>

            <div className="flex items-center border rounded-lg px-3 mb-5 focus-within:ring-2 focus-within:ring-orange-400">
              <IndianRupee size={18} className="text-gray-500" />
              <input
                id="bill"
                type="number"
                inputMode="numeric"
                min="100"
                max="100000"
                value={billInput}
                onChange={(e) => setBillInput(e.target.value)}
                className="w-full p-3 outline-none bg-transparent"
                placeholder="e.g. 3000"
              />
            </div>

            <input
              type="range"
              aria-label="Monthly electricity bill slider"
              min={MIN_BILL}
              max={MAX_BILL}
              step="100"
              value={sliderValue}
              onChange={(e) => setBillInput(e.target.value)}
              className="w-full accent-orange-400"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>{inr(MIN_BILL)}</span>
              <span>{inr(MAX_BILL)}</span>
            </div>

            <a
              href="#contact"
              className="mt-8 block text-center bg-blue-900 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
            >
              Get a free solar quote
            </a>
          </div>

          {/* Results */}
          <div className="md:col-span-3" aria-live="polite">
            {!result ? (
              <div className="h-full flex items-center justify-center text-gray-500 text-center py-10">
                Enter your monthly bill (₹100 or more) to see your estimate.
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <ResultCard
                    icon={<Zap size={20} />}
                    label="Recommended system"
                    value={`${result.sizeKw} kW`}
                  />
                  <ResultCard
                    icon={<IndianRupee size={20} />}
                    label="Estimated cost"
                    value={inr(result.systemCost)}
                  />
                  <ResultCard
                    icon={<PiggyBank size={20} />}
                    label="Govt. subsidy*"
                    value={inr(result.subsidy)}
                  />
                  <ResultCard
                    icon={<IndianRupee size={20} />}
                    label="Cost after subsidy"
                    value={inr(result.netCost)}
                  />
                  <ResultCard
                    icon={<TrendingUp size={20} />}
                    label="Monthly savings"
                    value={inr(result.monthlySaving)}
                    highlight
                  />
                  <ResultCard
                    icon={<Clock size={20} />}
                    label="Payback period"
                    value={`${result.paybackYears.toFixed(1)} years`}
                    highlight
                  />
                </div>

                <p className="mt-4 text-blue-900 font-semibold">
                  Net savings over {ASSUMPTIONS.years} years:{" "}
                  <span className="text-orange-500">{inr(result.netLifetimeSaving)}</span>
                </p>

                {result.isLargeSystem && (
                  <p className="mt-3 text-sm bg-yellow-50 text-yellow-800 border border-yellow-200 rounded-lg p-3">
                    This is a large system. Please contact us for a custom quote, as
                    pricing and subsidy rules differ for bigger installations.
                  </p>
                )}
              </>
            )}
          </div>
        </motion.div>

        <details className="mt-6 max-w-3xl mx-auto text-left text-sm text-gray-600">
          <summary className="cursor-pointer font-semibold text-blue-900">
            How is this calculated?
          </summary>
          <ul className="list-disc pl-5 mt-3 space-y-1">
            <li>Average electricity rate: {inr(ASSUMPTIONS.tariffPerUnit)} per unit.</li>
            <li>1 kW of panels produces about {ASSUMPTIONS.unitsPerKwPerMonth} units per month.</li>
            <li>Installed cost: about {inr(ASSUMPTIONS.costPerKw)} per kW before subsidy.</li>
            <li>Solar removes about {ASSUMPTIONS.billOffset * 100}% of your bill (fixed charges still apply).</li>
            <li>Panel output drops {ASSUMPTIONS.degradationPerYear * 100}% each year; no future tariff rise is assumed.</li>
          </ul>
        </details>

        <p className="mt-4 text-xs text-gray-500 max-w-3xl mx-auto">
          *Estimates only. Actual cost and savings depend on your location, roof,
          tariff and chosen equipment. Subsidy shown is under the PM Surya Ghar
          Muft Bijli Yojana for eligible residential connections and may change.
        </p>
      </div>
    </section>
  );
}