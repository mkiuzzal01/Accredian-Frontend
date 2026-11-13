const Footer = () => {
  return (
    <footer className="bg-[#282828] mt-24">
      <div className="container max-w-7xl mx-auto">
        <div className="flex flex-col items-center lg:flex-row justify-between py-4">
          <div className="px-6">
            <a href="#">
              <img className="w-auto " src="/Link.png" alt="Logo" />
            </a>
          </div>
          <div className="text-white">
            <button className="px-10 py-2 bg-blue-600 rounded-lg">
              Schedule 1-on-1 Call Now
            </button>
            <p className="text-center">Speak with our Learning Advisor</p>
          </div>
        </div>

        <hr className="h-px my-6 bg-gray-300 border-none dark:bg-gray-700" />
      </div>
    </footer>
  );
};

export default Footer;
