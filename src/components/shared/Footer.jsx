import facebook from "../../assets/Facebook.png"
import instagram from "../../assets/Instagram.png"
import vector from "../../assets/Vector.png"
 
const Footer = () => {    
  return (
    <footer className="bg-[#244D3F] text-white mt-15">
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Logo */}
        <div className="text-center">
          <h1 className="text-5xl font-bold">KeenKeeper</h1>

          <p className="mt-4 text-gray-200 max-w-2xl mx-auto text-sm">
            Your personal shelf of meaningful connections. Browse, tend, and
            nurture the relationships that matter most.
          </p>
        </div>

        {/* Social Links */}
        <div className="mt-10 text-center">
          <h3 className="font-semibold mb-4">Social Links</h3>

          <div className="flex justify-center gap-4">
            <img
            src={facebook}
            alt ="Facebook"
              className="w-10 h-10 rounded-full py-1 px-2 bg-white text-[#244D3F] flex items-center justify-center font-bold hover:bg-gray-200 transition"
            >
             
            </img>

            <img
            src={instagram}
              alt="Instagram"          
              className="w-10 h-10 rounded-full py-1 px-2 bg-white text-[#244D3F] flex items-center justify-center font-bold hover:bg-gray-200 transition"
            >
              
            </img>

            <img
             src={vector}
              alt="Vector"
              className="w-10 h-10 rounded-full py-1 px-2 bg-white text-[#244D3F] flex items-center justify-center font-bold hover:bg-gray-200 transition"
            >
            </img>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-green-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-300">

          <p>© 2026 KeenKeeper. All rights reserved.</p>

          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition">
              Privacy Policy
            </a>

            <a href="#" className="hover:text-white transition">
              Terms of Service
            </a>

            <a href="#" className="hover:text-white transition">
              Cookies
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;