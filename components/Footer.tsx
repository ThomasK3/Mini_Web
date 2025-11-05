import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-black text-brand-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-3xl font-bold mb-4">BABRYZE</h3>
            <p className="text-brand-gray text-lg mb-4 font-sriracha">
              Craving some Korean BBQ? Join us for a feast of flavors!
            </p>
            <p className="text-sm text-brand-gray">
              Authentic Korean restaurant with multiple locations in Prague
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-4">QUICK LINKS</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/menu" className="text-brand-gray hover:text-brand-white transition-colors">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/locations" className="text-brand-gray hover:text-brand-white transition-colors">
                  Locations
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-brand-gray hover:text-brand-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-brand-gray hover:text-brand-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="text-xl font-bold mb-4">LOCATIONS</h4>
            <ul className="space-y-2 text-brand-gray text-sm">
              <li>Nové město, Prague</li>
              <li>Vinohrady, Prague</li>
              <li>Manifesto, Prague</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-brand-gray pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-brand-gray text-sm mb-4 md:mb-0">
            © {currentYear} Babryze. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a
              href="https://www.babryze.cz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-gray hover:text-brand-white transition-colors text-sm"
            >
              www.babryze.cz
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
