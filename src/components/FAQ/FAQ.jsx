import React, { useState } from "react";

const FAQ = () => {
  const [selectedTab, setSelectedTab] = useState("Eligibility");

  const faqContent = {
    Eligibility: [],
    "How To Use?": [],
    "Terms & Conditions": [],
  };

  return (
    <section className="bg-white mt-32">
      <div className="container flex flex-col justify-center p-4 mx-auto md:p-8">
        <h2 className="mb-12 text-4xl font-bold leading-none text-center sm:text-5xl">
          Frequently Asked <span className="text-blue-600">Questions</span>
        </h2>
        <div className="flex flex-col md:flex-row">
          <div className="flex flex-col space-y-4 mb-8 md:mb-0 md:mr-8">
            {Object.keys(faqContent).map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`px-4 py-2 rounded-lg border ${
                  selectedTab === tab
                    ? "text-blue-600 shadow"
                    : "bg-gray-100 border-gray-600 border-2 hover:bg-gray-200"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex-1"></div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
