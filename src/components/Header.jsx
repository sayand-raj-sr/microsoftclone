import React, { useState, useRef, useEffect } from "react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header ref={menuRef} className="relative bg-white border-b shadow-sm">
      {/* Navbar */}
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Left Side */}
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="grid grid-cols-2 gap-[2px]">
              <div className="w-3 h-3 bg-red-500"></div>
              <div className="w-3 h-3 bg-green-500"></div>
              <div className="w-3 h-3 bg-blue-500"></div>
              <div className="w-3 h-3 bg-yellow-500"></div>
            </div>
            <span className="font-semibold text-xl">Microsoft</span>
          </div>

          <nav className="hidden lg:flex items-center gap-6 text-sm">
            <a href="https://www.microsoft.com/en-us/windows-365/link?msockid=01def60a4bb06b732126e2894a1d6a65" className="hover:underline">
              Microsoft 365
            </a>
            <a href="https://azure.microsoft.com/en-in/pricing/purchase-options/azure-account/search/?ef_id=_k_f72cab6af6941fd84b47c171eaaa77ff_k_&OCID=AIDcmmf1elj9v5_SEM__k_f72cab6af6941fd84b47c171eaaa77ff_k_&msclkid=f72cab6af6941fd84b47c171eaaa77ff" className="hover:underline">
              Azure
            </a>
            <a href="https://copilot.microsoft.com/?msockid=01def60a4bb06b732126e2894a1d6a65" className="hover:underline">
              Copilot
            </a>
            <a href="https://copilot.microsoft.com/?msockid=01def60a4bb06b732126e2894a1d6a65" className="hover:underline">
              Windows
            </a>
            <a href="https://www.microsoft.com/en-us/windows-365/link?msockid=01def60a4bb06b732126e2894a1d6a65" className="hover:underline">
              Surface
            </a>
            <a href="https://www.xbox.com/en-IN?msockid=01def60a4bb06b732126e2894a1d6a65" className="hover:underline">
              XBOX
            </a>
            <a href="https://support.microsoft.com/en-us" className="hover:underline">
              Support
            </a>
          </nav>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-6 text-sm">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-1 hover:underline"
          >
            All Microsoft
            <span>{isOpen ? "▲" : "▼"}</span>
          </button>

          <button className="hover:underline">Search</button>
          <button className="hover:underline">Cart</button>
          <button className="hover:underline">Sign In</button>

          <div className="w-9 h-9 rounded-full border flex items-center justify-center">
            ME
          </div>
        </div>
      </div>

      {/* Mega Menu */}
      {isOpen && (
        <div className="absolute left-0 top-full w-full bg-gray-100 border-t shadow-lg z-50">
          <div className="max-w-7xl mx-auto grid grid-cols-6 gap-10 px-8 py-8">
            {/* Software */}
            <div>
              <h3 className="font-semibold mb-4">Software</h3>
              <ul className="space-y-3 text-sm">
                <li>Windows Apps</li>
                <li>OneDrive</li>
                <li>Outlook</li>
                <li>Moving from Skype to Teams</li>
                <li>OneNote</li>
                <li>Microsoft Teams</li>
              </ul>
            </div>

            {/* PCs & Devices */}
            <div>
              <h3 className="font-semibold mb-4">PCs & Devices</h3>
              <ul className="space-y-3 text-sm">
                <li>Shop Xbox</li>
                <li>Accessories</li>
              </ul>
            </div>

            {/* Entertainment */}
            <div>
              <h3 className="font-semibold mb-4">Entertainment</h3>
              <ul className="space-y-3 text-sm">
                <li>Xbox Game Pass Ultimate</li>
                <li>Xbox Games</li>
                <li>PC Games</li>
              </ul>
            </div>

            {/* Business */}
            <div>
              <h3 className="font-semibold mb-4">Business</h3>
              <ul className="space-y-3 text-sm">
                <li>Microsoft AI</li>
                <li>Microsoft Security</li>
                <li>Azure</li>
                <li>Dynamics 365</li>
                <li>Microsoft 365 for Business</li>
                <li>Power Platform</li>
              </ul>
            </div>

            {/* Developer */}
            <div>
              <h3 className="font-semibold mb-4">Developer & IT</h3>
              <ul className="space-y-3 text-sm">
                <li>Microsoft Developer</li>
                <li>Microsoft Learn</li>
                <li>Support for AI Apps</li>
                <li>Tech Community</li>
                <li>Marketplace</li>
                <li>Visual Studio</li>
              </ul>
            </div>

            {/* Other */}
            <div>
              <h3 className="font-semibold mb-4">Other</h3>
              <ul className="space-y-3 text-sm">
                <li>Free Downloads & Security</li>
                <li>Education</li>
                <li>Gift Cards</li>
                <li>Licensing</li>
              </ul>
            </div>
          </div>

          <div className="border-t bg-gray-200 py-3 text-center">
            <button className="hover:underline font-medium">
              View Sitemap
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;