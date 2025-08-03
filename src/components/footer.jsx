import { FaFacebookF, FaLinkedinIn, FaTwitter, FaYoutube, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#0a0a0] text-white py-10 px-4 mt-20">
      <div className="w-full border-t border-gray-700 mb-6" />
      <div className="flex flex-col items-center justify-center text-center gap-6">
        <div>
          <h2 className="text-lg font-semibold">Follow Us</h2>
          <div className="w-12 h-1 bg-yellow-400 mx-auto mt-2 rounded" />
        </div>

        <div className="flex gap-6 text-[#3f51b5]">
          {[
            <FaFacebookF />,
            <FaLinkedinIn />,
            <FaTwitter />,
            <FaYoutube />,
            <FaInstagram />,
          ].map((Icon, index) => (
            <div
              key={index}
              className="bg-white rounded-full p-3 hover:scale-110 transition-transform duration-200 cursor-pointer"
            >
              {Icon}
            </div>
          ))}
        </div>

        <p className="text-sm text-white mt-4">
          © 2025 Hirrd Private Limited. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
