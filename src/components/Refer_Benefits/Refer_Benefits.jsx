import { useEffect, useState } from "react";

const Refer_Benefits = () => {
  const [benefits, setBenefits] = useState([]);
  const [allProgram, setAllProgram] = useState([]);

  const getBenefits = () => {
    fetch("/refer_benefits.json")
      .then((res) => res.json())
      .then((data) => setBenefits(data));
  };

  const getAllProgram = () => {
    fetch("/all_program.json")
      .then((res) => res.json())
      .then((data) => setAllProgram(data));
  };

  useEffect(() => {
    getBenefits();
    getAllProgram();
  }, []);

  return (
    <section className="container mt-24 px-4 mx-auto">
      <h2 className="font-medium text-2xl text-center">
        What Are The <span className="text-blue-600">Referral Benefits?</span>
      </h2>

      {/* Tables section */}
      <div className="flex flex-col lg:flex-row lg:space-x-4 mt-6">
        <div className="lg:w-1/4 overflow-x-auto mb-6 lg:mb-0 w-full">
          <table className="min-w-full bg-white">
            <thead className="bg-blue-600 rounded-t-lg">
              <tr>
                <th
                  scope="col"
                  className="py-3.5 px-4  text-white font-semibold text-left"
                >
                  All Programs
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {allProgram.map((program, idx) => (
                <tr key={idx}>
                  <td className="px-4 py-4 text-sm font-medium ">
                    {program.short_name}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="lg:flex-1 overflow-x-auto w-full">
          <table className="min-w-full bg-white">
            <thead className="bg-blue-300 text-blue-800">
              <tr className="divide-x divide-gray-700">
                <th scope="col" className="py-3.5 px-4 font-semibold text-left">
                  Programs
                </th>
                <th scope="col" className="py-3.5 px-4 font-semibold text-left">
                  Referrer Bonus
                </th>
                <th scope="col" className="py-3.5 px-4 font-semibold text-left">
                  Referral Bonus
                </th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {benefits.map((benefit, idx) => (
                <tr key={idx} className="divide-x divide-gray-700">
                  <td className="px-4 py-4 text-sm font-medium whitespace-nowrap">
                    {benefit.Program}
                  </td>
                  <td className="px-4 py-4 text-sm font-medium whitespace-nowrap">
                    {benefit.ReferrerBonus}
                  </td>
                  <td className="px-4 py-4 text-sm font-medium whitespace-nowrap">
                    {benefit.ReferralBonus}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Refer_Benefits;
