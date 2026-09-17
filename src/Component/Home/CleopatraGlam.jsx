import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { GiLindenLeaf } from "react-icons/gi";
import { FaArrowRightLong } from "react-icons/fa6";
import { RxDividerVertical } from "react-icons/rx";
import bannerApi from "../../apis/bannerApi";


const CleopatraGlam = () => {
  const navigate = useNavigate();
  const [heroBanner, setHeroBanner] = useState(null);
  const [promoBanners, setPromoBanners] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    setLoading(true);
    try {
      // Fetch hero banner and promotional banners in parallel
      await Promise.all([
        bannerApi.getBannersByPage({
          page: "home",
          bannerType: "hero",
          setLoading: () => {},
          onSuccess: (data) => {
            if (data.status === "success" && data.data?.banners?.length > 0) {
              setHeroBanner(data.data.banners[0]);
            }
          },
          onError: () => {},
        }),
        bannerApi.getBannersByPage({
          page: "home",
          bannerType: "promotional",
          setLoading: () => {},
          onSuccess: (data) => {
            if (data.status === "success" && data.data?.banners?.length > 0) {
              setPromoBanners(data.data.banners.slice(0, 2));
            }
          },
          onError: () => {},
        }),
      ]);
    } catch (err) {
      console.error("Error fetching banners:", err);
    } finally {
      setLoading(false);
    }
  };

  // Admin can target a banner two ways: a free-form redirectUrl, or the
  // structured linkType/linkTarget pair set in Admin > Banners. Only
  // redirectUrl used to be honoured, so banners configured with a link type
  // silently did nothing when clicked.
  const resolveBannerUrl = (banner) => {
    if (banner?.redirectUrl) return banner.redirectUrl;

    const target = banner?.linkTarget;
    switch (banner?.linkType) {
      case "product":
        return target ? `/product/${target}` : null;
      case "category":
        return target ? `/categories?category=${encodeURIComponent(target)}` : null;
      case "collection":
        return target ? `/categories?collection=${encodeURIComponent(target)}` : null;
      case "url":
        return target || null;
      default:
        return null;
    }
  };

  const handleBannerClick = (banner) => {
    const resolved = resolveBannerUrl(banner);
    if (!resolved) return;
    let url = resolved;
    if (banner.promoCode) {
      const separator = url.includes("?") ? "&" : "?";
      url = `${url}${separator}promo=${banner.promoCode}`;
    }
    if (url.startsWith("http")) {
      window.location.href = url;
    } else {
      navigate(url);
    }
  };

  // No fallbacks — only show if admin has configured banners
  if (!heroBanner && promoBanners.length === 0) return null;

  const heroData = heroBanner
    ? {
        image: heroBanner.images?.[0]?.url,
        label: heroBanner.subheader || "",
        title: heroBanner.title || "",
        description: heroBanner.body || "",
        buttonText: heroBanner.buttonText || "SHOP NOW",
        redirectUrl: heroBanner.redirectUrl,
      }
    : null;

  const promoData = promoBanners.map((b) => ({
    title: b.title || "",
    subheader:
      b.promoCode && b.discountPercentage
        ? `Get ${b.discountPercentage}% off with our code: ${b.promoCode}`
        : b.subheader || "",
    buttonText: b.buttonText || "Shop Now",
    image: b.images?.[0]?.url,
    backgroundColor: b.backgroundColor || "#f3f4f6",
    redirectUrl: b.redirectUrl,
    promoCode: b.promoCode,
    banner: b,
  }));

  if (loading) {
    return (
      <div className="max-w-[90%] mx-auto mt-8 md:mt-16 animate-pulse">
        <div className="bg-gray-200 h-[40vh] md:h-[50vh] lg:h-[60vh] rounded" />
        <div className="flex flex-col md:flex-row gap-3 mt-4 md:mt-6">
          <div className="flex-1 bg-gray-200 h-24 md:h-32 rounded" />
          <div className="flex-1 bg-gray-200 h-24 md:h-32 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[90%] mx-auto mt-8 md:mt-16">
      {/* Banner Section */}
      {heroData && <div
        className={`relative group overflow-hidden ${heroBanner && resolveBannerUrl(heroBanner) ? "cursor-pointer" : ""}`}
        onClick={() => heroBanner && handleBannerClick(heroBanner)}
      >
        <img
          className="w-full h-[40vh] md:h-[50vh] lg:h-[60vh] object-cover transition-transform duration-500 group-hover:scale-105 opacity-40 md:opacity-70 lg:opacity-100"
          src={heroData.image}
          alt={heroData.title}
        />
        <div className="space-y-2 md:space-y-6 max-w-[230px] md:max-w-xs lg:max-w-md absolute right-2 md:right-5 top-1/2 transform -translate-y-1/2 md:p-0 text-right md:text-right lg:text-left">
          <p className="text-gray-700 text-sm md:text-base flex items-center gap-2 justify-end lg:justify-start">
            {heroData.label} <RxDividerVertical />
          </p>
          <div className="flex justify-end lg:justify-start">
            <GiLindenLeaf className="text-2xl md:text-3xl lg:text-4xl" />
          </div>
          <h2 className="text-xl md:text-2xl lg:text-3xl">{heroData.title}</h2>
          {heroData.description && (
            <p className="text-gray-900 text-xs md:text-sm lg:text-base">
              {heroData.description}
            </p>
          )}
          <button
            className="border-black border-2 px-2 py-1 md:px-3 md:py-2 bg-transparent text-sm md:text-base w-[40%] text-nowrap"
            onClick={(e) => {
              e.stopPropagation();
              if (heroBanner) {
                handleBannerClick(heroBanner);
              } else {
                navigate("/categories");
              }
            }}
          >
            {heroData.buttonText}
          </button>
        </div>
      </div>}

      {/* Promotional Cards Section */}
      <div className="flex flex-col md:flex-row items-center gap-3 mt-4 md:mt-6">
        {promoData.map((promo, index) => (
          <div
            key={index}
            className={`flex items-center justify-around w-full md:flex-1 py-2 md:py-5 lg:py-3 px-4 md:px-0 ${promo.redirectUrl ? "cursor-pointer" : ""}`}
            style={{ backgroundColor: promo.backgroundColor }}
            onClick={() => {
              if (promo.banner) {
                handleBannerClick(promo.banner);
              } else if (promo.redirectUrl) {
                navigate(promo.redirectUrl);
              }
            }}
          >
            <div className="space-y-1 md:space-y-2">
              <h1 className="text-xl md:text-4xl lg:text-4xl text-nowrap mr-2 md:mr-0 transition-transform duration-300 hover:scale-105">
                {promo.title}
              </h1>
              <p className="text-gray-500 text-xs md:text-base lg:text-sm transition-opacity duration-300 hover:opacity-80">
                {promo.subheader}
              </p>
              <p className="mt-3 md:mt-5 flex items-center gap-2 md:gap-3 text-sm md:text-base transition-transform duration-300 hover:translate-x-1">
                {promo.buttonText}
                <FaArrowRightLong className="text-amber-950 transition-transform duration-300 hover:translate-x-1" />
              </p>
            </div>
            {promo.image && (
              <img
                src={promo.image}
                className="w-16 h-16 md:w-24 md:h-24 lg:w-56 lg:h-40"
                alt={promo.title}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CleopatraGlam;
