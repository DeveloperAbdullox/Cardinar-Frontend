import FooterLogo from "./footerLogo";
import FooterNav from "./footerNav";
import FooterContact from "./footerContact";

export default function Footer() {
  return (
    <footer className="w-full bg-[#111111] text-white py-[60px] px-0 pb-[40px]">
      <div className="max-w-[1280px] mx-auto px-6 py-0">
        <div className="flex items-start justify-between gap-12 flex-wrap">
            <div className="flex">
                <FooterLogo />
            </div>
          <FooterNav />
          <FooterContact />
        </div>

        <div className="w-full h-[0.5px] bg-white/10 my-10 mx-0 mb-6" />

        <p className="text-[13px] text-white/35 text-center">
          © {new Date().getFullYear()} Cardinar. Barcha huquqlar himoyalangan.
        </p>
      </div>
    </footer>
  );
}