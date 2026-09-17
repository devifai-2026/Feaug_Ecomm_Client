import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import bannerApi from "../../apis/bannerApi";
import settingsApi from "../../apis/settingsApi";
import placeholder from "../../assets/placeholder.svg";

const About = () => {
  const navigate = useNavigate();

  // Managed in Admin > Banners (page "about", positions "top" / "bottom")
  const [topBanner, setTopBanner] = useState(null);
  const [bottomBanner, setBottomBanner] = useState(null);
  const [journeyHeading, setJourneyHeading] = useState("Our Journey");
  const [journeyParagraphs, setJourneyParagraphs] = useState([]);
  const [journeyEnabled, setJourneyEnabled] = useState(true);
  const [craftHeading, setCraftHeading] = useState("Craftmanship");
  const [craftIntro, setCraftIntro] = useState("");
  const [craftBlocks, setCraftBlocks] = useState([]);
  const [craftEnabled, setCraftEnabled] = useState(true);
  const [valuesHeading, setValuesHeading] = useState("Company Values");
  const [valuesItems, setValuesItems] = useState([]);
  const [valuesEnabled, setValuesEnabled] = useState(true);
  const [ctaHeading, setCtaHeading] = useState("Let's Work with Us!");
  const [ctaSubtext, setCtaSubtext] = useState("");
  const [ctaButtonText, setCtaButtonText] = useState("Work With Us");
  const [ctaLink, setCtaLink] = useState("/contact");
  const [ctaEnabled, setCtaEnabled] = useState(true);

  useEffect(() => {
    const primaryImage = (banners) => {
      const banner = (banners || [])[0];
      if (!banner || !banner.images?.length) return null;
      const image =
        banner.images.find((i) => i.isPrimary) || banner.images[0];
      return image?.url || null;
    };

    bannerApi.getBannersByPage({
      page: "about",
      position: "top",
      onSuccess: (res) => setTopBanner(primaryImage(res.data?.banners)),
      onError: () => setTopBanner(null),
    });

    bannerApi.getBannersByPage({
      page: "about",
      position: "bottom",
      onSuccess: (res) => setBottomBanner(primaryImage(res.data?.banners)),
      onError: () => setBottomBanner(null),
    });

    // "Our Journey" copy is admin-managed under Settings.
    settingsApi.getPublicSettings({
      onSuccess: (res) => {
        const j = res?.data?.settings?.aboutJourney;
        if (!j) return;
        if (j.heading) setJourneyHeading(j.heading);
        if (Array.isArray(j.paragraphs) && j.paragraphs.length) {
          setJourneyParagraphs(j.paragraphs);
        }
        if (typeof j.enabled === "boolean") setJourneyEnabled(j.enabled);

        const c = res?.data?.settings?.aboutCraftsmanship;
        if (!c) return;
        if (c.heading) setCraftHeading(c.heading);
        if (c.intro) setCraftIntro(c.intro);
        if (Array.isArray(c.blocks) && c.blocks.length) setCraftBlocks(c.blocks);
        if (typeof c.enabled === "boolean") setCraftEnabled(c.enabled);

        const v = res?.data?.settings?.aboutValues;
        if (!v) return;
        if (v.heading) setValuesHeading(v.heading);
        if (Array.isArray(v.items) && v.items.length) setValuesItems(v.items);
        if (typeof v.enabled === "boolean") setValuesEnabled(v.enabled);

        const cta = res?.data?.settings?.aboutCta;
        if (!cta) return;
        if (cta.heading) setCtaHeading(cta.heading);
        setCtaSubtext(cta.subtext || "");
        if (cta.buttonText) setCtaButtonText(cta.buttonText);
        if (cta.buttonLink) setCtaLink(cta.buttonLink);
        if (typeof cta.enabled === "boolean") setCtaEnabled(cta.enabled);
      },
      onError: () => {},
    });
  }, []);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-28 px-6 sm:px-8 lg:px-12">
        <div className="max-w-5xl mx-auto text-center">
          <p className="font-poppins uppercase tracking-[0.45em] text-[#B99A6B] text-[11px] font-medium mb-20">
            About Us
          </p>
          <h1 className="font-passenger text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-normal tracking-[0.005em] leading-[1.25] text-gray-900">
            Craftsmanship Meets Timeless Elegance
          </h1>
          <p className="font-poppins mt-20 text-gray-900 text-sm sm:text-base leading-[1.8] max-w-4xl mx-auto font-normal">
            We are not just a jewelry brand; we are the storytellers of your most
            cherished moments, the keepers of your milestones, and the creators
            of enduring beauty. Welcome to{" "}
            <span className="tracking-[0.12em]">FEAUAG</span>, where exquisite
            craftsmanship meets timeless elegance.
          </p>
        </div>
      </section>

      {/* Top Banner — inset, not full bleed (matches the design) */}
      <section className="relative w-[70%] mx-auto">
        <div className="relative overflow-hidden">
          <img
            className="w-full h-[45vh] sm:h-[55vh] md:h-[60vh] lg:h-[65vh] object-cover"
            src={topBanner || placeholder}
            alt="About us banner"
            onError={(e) => { e.target.src = placeholder; }}
          />
          <div className="absolute inset-0 bg-black/10"></div>
        </div>
      </section>

      {/* Our Journey — heading left, copy right. No imagery by design. */}
      {journeyEnabled && (
        <section className="py-20 md:py-32 px-6 sm:px-8 lg:px-12">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-24">
            {/* Left — heading only */}
            <div className="lg:w-2/5">
              <h2 className="font-passenger text-4xl md:text-5xl font-normal tracking-[0.01em] text-gray-900">
                {journeyHeading}
              </h2>
            </div>

            {/* Right — narrative */}
            <div className="lg:w-3/5 space-y-6 font-poppins text-gray-800 text-sm sm:text-base leading-[1.75]">
              {journeyParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Craftsmanship — divider, then heading left / copy right */}
      {craftEnabled && (
        <section className="px-6 sm:px-8 lg:px-12">
          <div className="max-w-6xl mx-auto">
            {/* Divider separating this from Our Journey */}
            <hr className="border-gray-200" />

            <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 py-20 md:py-28">
              {/* Left — heading only */}
              <div className="lg:w-2/5">
                <h2 className="font-passenger text-4xl md:text-5xl font-normal tracking-[0.01em] text-gray-900">
                  {craftHeading}
                </h2>
              </div>

              {/* Right — intro then labelled blocks */}
              <div className="lg:w-3/5 space-y-6 font-poppins text-gray-800 text-sm sm:text-base leading-[1.75]">
                {craftIntro && <p>{craftIntro}</p>}
                {craftBlocks.map((block, i) => (
                  <div key={i}>
                    {block.label && (
                      <p className="font-semibold text-gray-900">{block.label}</p>
                    )}
                    <p>{block.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Bottom Banner — inset 15% each side, image only (admin-managed) */}
      <section className="relative w-[70%] mx-auto pb-20 md:pb-28">
        <img
          className="w-full h-[45vh] sm:h-[55vh] md:h-[60vh] object-cover"
          src={bottomBanner || placeholder}
          alt="Craftsmanship showcase"
          onError={(e) => { e.target.src = placeholder; }}
        />
      </section>

      {/* Company Values — divider, heading left, accent-barred blocks right */}
      {valuesEnabled && (
        <section className="px-6 sm:px-8 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <hr className="border-gray-200" />

            <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 py-20 md:py-28">
              {/* Left — heading only */}
              <div className="lg:w-2/5">
                <h2 className="font-passenger text-4xl md:text-5xl font-normal tracking-[0.01em] text-gray-900">
                  {valuesHeading}
                </h2>
              </div>

              {/* Right — each value carries a gold rule on its left edge */}
              <div className="lg:w-3/5 space-y-10">
                {valuesItems.map((item, i) => (
                  <div key={i}>
                    {/* Short rule beside the title only — it does not run the
                        full height of the block. */}
                    <div className="flex items-center gap-4 mb-3">
                      <span className="w-[2px] h-5 bg-[#C19A6B] flex-shrink-0" />
                      <h3 className="font-poppins text-base font-semibold text-gray-900">
                        {item.title}
                      </h3>
                    </div>
                    <p className="font-poppins text-gray-800 text-sm sm:text-base leading-[1.75] pl-6">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Closing CTA — bordered top and bottom, centred (matches the design) */}
      {ctaEnabled && (
        <section className="px-6 sm:px-8 lg:px-12">
          <div className="max-w-6xl mx-auto">
            <hr className="border-gray-200" />
            <div className="text-center py-20 md:py-24">
              <h2 className="font-passenger text-4xl md:text-5xl font-normal tracking-[0.01em] text-gray-900">
                {ctaHeading}
              </h2>
              {ctaSubtext && (
                <p className="font-poppins mt-5 text-gray-600 text-sm sm:text-base">
                  {ctaSubtext}
                </p>
              )}
              <button
                onClick={() => navigate(ctaLink || "/contact")}
                className="font-poppins mt-8 uppercase tracking-[0.15em] text-xs font-medium px-10 py-4 border border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-colors duration-300"
              >
                {ctaButtonText}
              </button>
            </div>
            <hr className="border-gray-200" />
          </div>
        </section>
      )}

    </div>
  );
};

export default About;
