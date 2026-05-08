import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-700 ">      
      <div className=" py-4 flex items-center justify-between">
        <div className="flex justify-start items-center space-x-2">
          <img
            src="data:image/png;base64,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"
            alt="Udemy"
            className="h-8"
          />
          <p className="text-sm">© 2026 Udemy, Inc.</p>
        </div>
        <div className="flex items-center space-x-6 text-sm">
          <button className="hover:text-white">Cookie settings</button>
        </div>
        <div className="flex items-center space-x-6 text-sm">
          <button className="flex items-center space-x-1 border px-3 py-1 rounded hover:text-white">
            <span>🌐</span>
            <span>English</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;