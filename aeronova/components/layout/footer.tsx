import Link from "next/link";
import { Globe, Mail, Plane, Star } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#040814]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4 md:px-8">
        <div>
          <h3 className="heading-font mb-3 text-lg">AeroNova</h3>
          <p className="text-sm text-slate-400">Luxury air travel, reimagined for the next era.</p>
        </div>
        <div className="space-y-2 text-sm text-slate-300">
          <p className="heading-font text-base text-white">Quick Links</p>
          <Link href="/flights/search">Book Flights</Link>
          <br />
          <Link href="/travel-programs">Travel Programs</Link>
        </div>
        <div className="space-y-2 text-sm text-slate-300">
          <p className="heading-font text-base text-white">Top Destinations</p>
          <p>Dubai</p>
          <p>Tokyo</p>
          <p>Maldives</p>
        </div>
        <div>
          <p className="heading-font mb-3 text-base text-white">Connect</p>
          <div className="flex gap-3 text-slate-300">
            <Globe className="h-4 w-4" />
            <Mail className="h-4 w-4" />
            <Plane className="h-4 w-4" />
            <Star className="h-4 w-4" />
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-500">
        Copyright {new Date().getFullYear()} AeroNova. Privacy Policy | Terms
      </div>
    </footer>
  );
}
