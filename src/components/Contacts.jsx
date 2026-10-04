import React, { useState } from "react";

const API_URL =
  import.meta.env.VITE_API_URL || "https://prime-services-t7uo.onrender.com";

const INITIAL_FORM = {
  name: "",
  phone: "",
  service: "",
  email: "",
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [feedback, setFeedback] = useState("");

  const isLoading = status === "loading";

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    // Clear the old success/error message as soon as the user edits again
    if (status === "success" || status === "error") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLoading) return;

    setStatus("loading");
    setFeedback("");

    // Give up after 90s so the button can never stay stuck on "Sending..."
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 90000);

    try {
      const res = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
        signal: controller.signal,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      setStatus("success");
      setFeedback("Thank you! We have received your details and will contact you shortly.");
      setFormData(INITIAL_FORM);
    } catch (error) {
      console.error(error);

      let message = error.message;
      if (error.name === "AbortError") {
        message = "The request took too long. Please try again or call us directly.";
      } else if (error instanceof TypeError) {
        // fetch() throws a TypeError when the server can't be reached at all
        message = "Could not reach the server. Please check your connection and try again, or call us directly.";
      }

      setStatus("error");
      setFeedback(message || "Something went wrong. Please try again.");
    } finally {
      clearTimeout(timeoutId);
    }
  };

  return (
    <section id="contact" className="py-16 px-6 bg-gray-100 text-center">
      <h2 className="text-3xl font-bold mb-6">Contact Us</h2>

      <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="p-3 border rounded-lg"
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="p-3 border rounded-lg"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email (optional)"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            className="p-3 border rounded-lg"
          />

          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="p-3 border rounded-lg"
            required
          >
            <option value="">Select Service</option>
            <option>Solar Solutions</option>
            <option>Insurance Plans</option>
            <option>Mutual Funds</option>
            <option>Demat Account</option>
          </select>

          <button
            type="submit"
            disabled={isLoading}
            className="bg-orange-400 text-white py-3 rounded-lg hover:bg-orange-500 transition disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:bg-orange-400"
          >
            {isLoading ? "Sending..." : "Submit"}
          </button>

          {isLoading && (
            <p className="text-sm text-gray-500">
              This can take up to a minute if our server is waking up. Please wait.
            </p>
          )}

          <div aria-live="polite">
            {status === "success" && (
              <p className="bg-green-50 text-green-700 border border-green-200 rounded-lg p-3 text-sm">
                {feedback}
              </p>
            )}
            {status === "error" && (
              <p className="bg-red-50 text-red-700 border border-red-200 rounded-lg p-3 text-sm">
                {feedback}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}