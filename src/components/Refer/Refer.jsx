import background from "../../../public/18512590-ai (1) 1.png";

const Refer = () => {
    return (
        <section className="mt-10">
        <div className="container mx-auto bg-white z-0 text-center">
          <h2 className="text-3xl font-semibold mb-6">
            How Do I <span className="text-blue-500">Refer?</span>
          </h2>
          <div className="relative flex justify-center items-center">
            <img src={background} alt="Refer Background" className="w-full h-auto" />
          </div>
          <button className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-500 transition">
            Refer Now
          </button>
        </div>
      </section>
    );
};

export default Refer;