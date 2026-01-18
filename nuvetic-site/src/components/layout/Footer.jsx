import { useEffect, useState } from "react";
import {
  Linkedin,
  Twitter,
  Github,
  ShieldCheck,
  Clock,
  FileText,
  ArrowRight,
  MapPin,
  Mail,
  Phone,
  Shield,
} from "lucide-react";
import { Link } from "react-router-dom";
import { settingsContentAPI } from "../../utils/settingsContent";
import { useSetting } from "../../hooks/useApi";

const ROUTE_BY_PAGEKEY = {
  HOME: "/",
  SERVICES: "/services",
  WORK: "/work",
  PROCESS: "/process",
  ABOUT: "/about",
  INSIGHTS: "/insights",
  CONTACT: "/contact",
};

const ICON_BY_NAME = {
  ShieldCheck,
  Clock,
  FileText,
};

const SOCIAL_ICON_BY_PLATFORM = {
  LinkedIn: Linkedin,
  Twitter: Twitter,
  Github: Github,
};

const Footer = () => {
  const { data: footer } = useSetting("footer");
  const { data: general } = useSetting("general");

  if (!footer || !general) {
    return null; // or loading skeleton
  }

  const trustItems = (footer.trustItems || []).map((t) => ({
    ...t,
    Icon: ICON_BY_NAME[t.icon] || ShieldCheck,
  }));

  const socials = footer.socialLinks || [];

  return (
    <footer className="bg-black text-slate-400 border-t border-white/10">
      {/* TOP */}
      <div className="container mx-auto px-6 py-20 grid lg:grid-cols-5 gap-12">
        {/* BRAND */}
        <div className="lg:col-span-2">
          <Link to="/" className="flex items-center gap-3 mb-6 cursor-pointer">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
              {(general.siteName || "N")[0]}
            </div>
            <span className="text-2xl font-bold text-white">{general.siteName}</span>
          </Link>

          <p className="max-w-md leading-relaxed">{footer.description}</p>

          {/* TRUST STRIP */}
          <div className="mt-6 flex flex-wrap gap-3">
            {trustItems.map((item) => (
              <span
                key={item.id}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs"
              >
                <item.Icon size={14} className="text-indigo-400" />
                {item.label}
              </span>
            ))}
          </div>

          {/* SOCIAL */}
          <div className="mt-8 flex gap-4">
            {socials.map((s) => {
              const Icon = SOCIAL_ICON_BY_PLATFORM[s.platform] || Link;
              return (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  title={s.platform}
                  className="w-11 h-11 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-indigo-500/40 cursor-pointer flex items-center justify-center transition-all"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>

          {/* CONTACT INFO */}
          <div className="mt-8 space-y-3">
            <h5 className="text-white font-semibold text-sm mb-4">Get in Touch</h5>

            <div className="flex items-start gap-3 text-sm">
              <MapPin size={16} className="text-indigo-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-slate-300">{footer.contact?.address}</p>
                <p className="text-slate-500 text-xs mt-0.5">{footer.contact?.addressNote}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-sm">
              <Mail size={16} className="text-indigo-400 shrink-0" />
              <a
                href={`mailto:${footer.contact?.email}`}
                className="text-slate-300 hover:text-indigo-400 transition-colors"
              >
                {footer.contact?.email}
              </a>
            </div>

            <div className="flex items-center gap-3 text-sm">
              <Phone size={16} className="text-indigo-400 shrink-0" />
              <a
                href={`tel:${(footer.contact?.phone || "").replace(/\s/g, "")}`}
                className="text-slate-300 hover:text-indigo-400 transition-colors"
              >
                {footer.contact?.phone}
              </a>
            </div>
          </div>
        </div>

        {/* SERVICES */}
        <div>
          <h4 className="text-white font-semibold mb-6">Services</h4>
          <ul className="space-y-3">
            {(footer.services || []).map((s) => (
              <li key={s}>
                <Link to="/services" className="hover:text-indigo-400 transition-colors text-left">
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* COMPANY */}
        <div>
          <h4 className="text-white font-semibold mb-6">Company</h4>
          <ul className="space-y-3">
            <li><Link to="/about" className="hover:text-indigo-400 transition-colors text-left">About Nuvetic</Link></li>
            <li><Link to="/process" className="hover:text-indigo-400 transition-colors text-left">Our Process</Link></li>
            <li><Link to="/work" className="hover:text-indigo-400 transition-colors text-left">Work & Case Studies</Link></li>
            <li><Link to="/insights" className="hover:text-indigo-400 transition-colors text-left">Insights</Link></li>
            <li><Link to="/contact" className="hover:text-indigo-400 transition-colors text-left">Contact</Link></li>
          </ul>
        </div>

        {/* CTA */}
        <div>
          <h4 className="text-white font-semibold mb-6">{footer.cta?.title}</h4>
          <p className="text-sm text-slate-400 mb-5">{footer.cta?.text}</p>

          <Link
            to={ROUTE_BY_PAGEKEY[footer.cta?.page || "CONTACT"]}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-all"
          >
            {footer.cta?.buttonText} <ArrowRight size={16} />
          </Link>

          <p className="mt-4 text-xs text-slate-500">{footer.cta?.subText}</p>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="border-t border-white/5">
        <div className="container mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div>{footer.copyrightText}</div>

          <div className="flex gap-6">
            <button className="hover:text-indigo-400 transition-colors">Privacy Policy</button>
            <button className="hover:text-indigo-400 transition-colors">Terms of Service</button>
            <Link
              to="/admin/login"
              className="hover:text-indigo-400 transition-colors flex items-center gap-1.5"
              title="Admin Portal"
            >
              <Shield size={14} />
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
