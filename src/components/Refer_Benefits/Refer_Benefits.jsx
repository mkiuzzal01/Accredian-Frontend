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
      <p className="text-center text-sm text-gray-500 mt-4">
        Loaded {allProgram.length} programs and {benefits.length} referral tiers.
      </p>
    </section>
  );
};

export default Refer_Benefits;
