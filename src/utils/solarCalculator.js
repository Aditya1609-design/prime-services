// ---------------------------------------------------------------------------
// Solar savings estimator (India, residential rooftop, grid-connected)
// All numbers below are ASSUMPTIONS. Adjust them here and the whole
// calculator updates. Results are indicative estimates, not a quotation.
// ---------------------------------------------------------------------------
export const ASSUMPTIONS = {
    tariffPerUnit: 7, // ₹ per unit (kWh). Residential tariffs vary by state, roughly ₹4-10
    unitsPerKwPerMonth: 120, // average generation of 1 kW of panels (~4 units/day)
    costPerKw: 65000, // ₹ installed cost per kW before subsidy (market range varies)
    billOffset: 0.9, // share of the bill solar removes (fixed charges still apply)
    degradationPerYear: 0.005, // panel output loss per year (0.5%)
    years: 25, // typical panel warranty period
    maxResidentialKw: 10, // above this we suggest a custom quote
  };
  
  // PM Surya Ghar Muft Bijli Yojana central subsidy (residential rooftop):
  // ₹30,000/kW for the first 2 kW, ₹18,000 for the 3rd kW, capped at ₹78,000.
  // Verify current rules at https://pmsuryaghar.gov.in before relying on this.
  export function calculateSubsidy(sizeKw) {
    if (sizeKw <= 2) return sizeKw * 30000;
    if (sizeKw < 3) return 60000 + (sizeKw - 2) * 18000;
    return 78000;
  }
  
  export function calculateSolar(monthlyBill) {
    const a = ASSUMPTIONS;
  
    const monthlyUnits = monthlyBill / a.tariffPerUnit;
  
    // Round the system size UP to the nearest 0.5 kW, minimum 1 kW
    const sizeKw = Math.max(1, Math.ceil((monthlyUnits / a.unitsPerKwPerMonth) * 2) / 2);
  
    const systemCost = sizeKw * a.costPerKw;
    const subsidy = Math.min(calculateSubsidy(sizeKw), systemCost);
    const netCost = systemCost - subsidy;
  
    const monthlyGeneration = sizeKw * a.unitsPerKwPerMonth;
    const unitsOffset = Math.min(monthlyGeneration, monthlyUnits);
    const monthlySaving = unitsOffset * a.tariffPerUnit * a.billOffset;
    const annualSaving = monthlySaving * 12;
  
    const paybackYears = annualSaving > 0 ? netCost / annualSaving : Infinity;
  
    // Total saved over the panel lifetime (with yearly output degradation,
    // and NO assumed tariff increase, so the figure stays conservative)
    let lifetimeSaving = 0;
    for (let year = 0; year < a.years; year++) {
      lifetimeSaving += annualSaving * Math.pow(1 - a.degradationPerYear, year);
    }
    const netLifetimeSaving = lifetimeSaving - netCost;
  
    return {
      monthlyUnits,
      sizeKw,
      systemCost,
      subsidy,
      netCost,
      monthlySaving,
      annualSaving,
      paybackYears,
      netLifetimeSaving,
      isLargeSystem: sizeKw > a.maxResidentialKw,
    };
  }