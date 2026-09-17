import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  BsHeart,

  BsArrowsAngleExpand,
  BsCurrencyRupee,
  BsHeartFill,
} from "react-icons/bs";
import AOS from "aos";
import "aos/dist/aos.css";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import { FaTimes } from "react-icons/fa";
import toast from "react-hot-toast";
import { useWishlist } from "../Context/WishlistContext";
import { useCart } from "../Context/CartContext";
import bannerApi from "../../apis/bannerApi";
import bestSellerApi from "../../apis/bestSellerApi";
import { transformProducts } from "../../helpers/transformers/productTransformer";

const BestSeller = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [products, setProducts] = useState([]);
  const [sectionTitle, setSectionTitle] = useState("Best Seller");
  const [sectionSubtitle, setSectionSubtitle] = useState("");
  const [sectionActive, setSectionActive] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(null);
  const [saleBanner, setSaleBanner] = useState(null);

  // Fetch best seller config from admin API + sale banner
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      await Promise.all([
        bestSellerApi.getBestSellerSection({
          setLoading: () => {},
          onSuccess: (data) => {
            const config = data.data?.bestSeller;
            if (config && config.isActive && config.products?.length > 0) {
              setSectionActive(true);
              setSectionTitle(config.title || "Best Seller");
              setSectionSubtitle(config.subtitle || "");
              const transformedProducts = transformProducts(config.products);
              setProducts(transformedProducts);
            } else {
              setSectionActive(false);
              setProducts([]);
            }
          },
          onError: () => {
            setSectionActive(false);
            setProducts([]);
          },
        }),
        bannerApi.getBannersByPage({
          page: "home",
          position: "sidebar",
          setLoading: () => {},
          onSuccess: (data) => {
            if (data.status === "success" && data.data?.banners?.length > 0) {
              setSaleBanner(data.data.banners[0]);
            }
          },
          onError: () => {},
        }),
      ]);

      setLoading(false);
    };

    fetchData();
  }, []);

  const slidesPerPage = 3;
  const totalSlides = Math.ceil(products.length / slidesPerPage);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const visibleProducts = products.slice(
    currentSlide * slidesPerPage,
    (currentSlide + 1) * slidesPerPage,
  );

  // Handle card click to navigate to details page
  const handleCardClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  // Handle expand icon click (Open Image Preview)
  const handleExpandClick = (product, e) => {
    e.stopPropagation(); // Prevent card click from triggering
    setSelectedImage(product.image);
  };



  // Handle Add to Cart
  const handleAddToCart = (product, e) => {
    e.stopPropagation();

    addToCart(
      {
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        description: product.description,
        rating: product.rating,
      },
      1,
    );

    toast.success('Added to cart!');
  };

  // Handle Wishlist Click
  const handleWishlistClick = (product, e) => {
    e.stopPropagation();

    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
      toast.success('Removed from wishlist');
    } else {
      addToWishlist({
        id: product.id,
        title: product.title,
        price: product.price,
        originalPrice: product.originalPrice || product.price,
        image: product.image,
        angleImage: product.angleImage,
        description: product.description,
        rating: product.rating,
        inStock: true,
      });

      toast.success('Added to wishlist');
    }
  };

  // Handle view more
  const handleViewMore = () => {
    navigate("/categories");
  };

  // Compute sale banner data — no fallback, only show if admin configured
  const saleData = saleBanner
    ? {
        image: saleBanner.images?.[0]?.url,
        label: saleBanner.subheader || "",
        discount: saleBanner.discountPercentage
          ? `${saleBanner.discountPercentage}%`
          : "",
        title: saleBanner.title || "",
        buttonText: saleBanner.buttonText || "SHOP NOW",
        redirectUrl: saleBanner.redirectUrl || "/categories",
      }
    : null;

  // Refresh AOS when slide changes
  useEffect(() => {
    AOS.refresh();
  }, [currentSlide]);

  // Don't render if admin hasn't enabled the section
  if (!sectionActive && !saleData) return null;

  return (
    <div className="mt-16 max-w-[90%] mx-auto overflow-hidden">

      <style>{`
        @keyframes slideInRight {
          from {
            transform: translateX(50px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        .animate-slideInRight {
          animation: slideInRight 0.3s ease-out;
        }
      `}</style>

      <div className="mb-10">
        <hr />
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row items-stretch justify-between gap-6 lg:gap-8">
        {/* Seasonal Sale — only if admin configured a banner */}
        {saleData && (
          <div className="w-full lg:w-[28%] flex">
            <div
              className={`relative w-full flex ${saleData.redirectUrl ? "cursor-pointer" : ""}`}
              onClick={() => saleData.redirectUrl && navigate(saleData.redirectUrl)}
            >
              <img
                className="w-full h-full min-h-[520px] object-cover"
                src={saleData.image}
                alt={saleData.title}
                data-aos="fade-right"
                data-aos-delay="200"
              />
              <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 text-white text-center space-y-4">
                <p className="font-poppins text-xs tracking-[0.3em] uppercase">
                  {saleData.label}
                </p>
                {saleData.discount && (
                  <p className="font-poppins text-sm tracking-widest">{saleData.discount}</p>
                )}
                <p className="font-passenger text-3xl md:text-4xl font-normal">
                  {saleData.title}
                </p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(saleData.redirectUrl || "/categories");
                  }}
                  className="font-poppins text-xs tracking-[0.2em] border border-white px-8 py-3 hover:bg-white hover:text-black transition-all duration-300"
                >
                  {saleData.buttonText}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Best Seller */}
        <div className={`w-full ${saleData ? "lg:w-[72%]" : ""}`}>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
            <div data-aos="fade-down" data-aos-delay="300">
              <h2 className="font-passenger text-4xl md:text-5xl font-light tracking-[0.01em] leading-tight text-gray-900">
                {sectionTitle}
              </h2>
              {sectionSubtitle && (
                <p className="font-poppins text-gray-400 mt-3 text-sm max-w-sm leading-relaxed">
                  {sectionSubtitle}
                </p>
              )}
            </div>

            <div className="flex items-center gap-6 mt-4 sm:mt-0">
              {/* Slider Pagination */}
              <div
                className="flex items-center gap-4"
                data-aos="fade-down"
                data-aos-delay="400"
              >
                <button
                  onClick={prevSlide}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-[#C19A6B] transition-colors"
                >
                  <MdKeyboardArrowLeft className="text-2xl" />
                </button>
                <span className="font-poppins text-sm text-gray-700 tabular-nums">
                  {currentSlide + 1} / {totalSlides}
                </span>
                <button
                  onClick={nextSlide}
                  className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-[#C19A6B] transition-colors"
                >
                  <MdKeyboardArrowRight className="text-2xl" />
                </button>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {visibleProducts.map((product, index) => {
              const isInWishlistItem = isInWishlist(product.id);

              return (
                <div
                  key={product.id}
                  className="relative overflow-hidden group cursor-pointer"
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                  onClick={() => handleCardClick(product.id)}
                  data-aos="fade-up"
                  data-aos-delay={index * 100 + 500}
                >
                  {/* Image Container */}
                  <div className="relative overflow-hidden bg-[#f5f3f0]">
                    {/* Main Image */}
                    <img
                      className={`w-full aspect-[4/5] object-cover transition-opacity duration-500 ${hoveredCard === index ? "opacity-0" : "opacity-100"
                        }`}
                      src={product.image}
                      alt={product.title}
                    />

                    {/* Angle Image - Shows on hover */}
                    <img
                      className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-500 ${hoveredCard === index ? "opacity-100" : "opacity-0"
                        }`}
                      src={product.angleImage}
                      alt={`${product.title} - alternate angle`}
                    />

                    {/* Hover Icons - Mobile & Tablet: Always visible */}
                    <div className="lg:hidden absolute top-3 right-3 flex flex-col gap-2 z-10">
                      <button
                        className={`p-2 rounded-full shadow-lg transition-all duration-300 ${isInWishlistItem
                            ? "bg-red-50 text-red-500"
                            : "bg-white text-gray-700 hover:bg-red-50 hover:text-red-500"
                          }`}
                        onClick={(e) => handleWishlistClick(product, e)}
                        title={
                          isInWishlistItem
                            ? "Remove from wishlist"
                            : "Add to wishlist"
                        }
                      >
                        {isInWishlistItem ? (
                          <BsHeartFill className="text-lg" />
                        ) : (
                          <BsHeart className="text-lg" />
                        )}
                      </button>

                      <button
                        className="bg-white p-2 rounded-full shadow-lg hover:bg-gray-100 transition-colors"
                        onClick={(e) => handleExpandClick(product, e)}
                      >
                        <BsArrowsAngleExpand className="text-gray-700" />
                      </button>
                    </div>

                    {/* Hover Icons - Desktop: Show on hover */}
                    <div
                      className={`hidden lg:flex absolute top-3 right-3 flex-col gap-2 transition-all duration-300 z-10 ${hoveredCard === index
                          ? "opacity-100 translate-x-0"
                          : "opacity-0 translate-x-4"
                        }`}
                    >
                      <button
                        className={`p-2 rounded-full shadow-lg transition-all duration-300 ${isInWishlistItem
                            ? "bg-red-50 text-red-500"
                            : "bg-white text-gray-700 hover:bg-red-50 hover:text-red-500"
                          }`}
                        onClick={(e) => handleWishlistClick(product, e)}
                        title={
                          isInWishlistItem
                            ? "Remove from wishlist"
                            : "Add to wishlist"
                        }
                      >
                        {isInWishlistItem ? (
                          <BsHeartFill className="text-lg" />
                        ) : (
                          <BsHeart className="text-lg" />
                        )}
                      </button>

                      <button
                        className="bg-white p-2 rounded-full shadow-lg hover:bg-gray-100 transition-colors"
                        onClick={(e) => handleExpandClick(product, e)}
                      >
                        <BsArrowsAngleExpand className="text-gray-700" />
                      </button>
                    </div>

                    {/* Add to Cart Button - Mobile & Tablet: Always visible */}
                    <button
                      className="lg:hidden absolute bottom-3 left-1/2 transform -translate-x-1/2 bg-white text-black w-[90%] py-3 px-3 text-sm font-medium transition-all duration-300 text-nowrap hover:scale-105 tracking-widest z-10"
                      onClick={(e) => handleAddToCart(product, e)}
                    >
                      ADD TO CART
                    </button>

                    {/* Add to Cart Button - Desktop: Show on hover */}
                    <button
                      className={`hidden lg:block absolute bottom-3 left-1/2 transform -translate-x-1/2 bg-white text-black w-[90%] py-3 px-3 text-sm font-medium transition-all duration-300 text-nowrap hover:scale-105 tracking-widest z-10 ${hoveredCard === index
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-4"
                        }`}
                      onClick={(e) => handleAddToCart(product, e)}
                    >
                      ADD TO CART
                    </button>
                  </div>

                  {/* Product Info */}
                  <div className="mt-4">
                    <h3
                      className={`font-poppins text-sm md:text-base font-medium mb-2 transition-colors duration-300 ${hoveredCard === index
                          ? "text-[#C19A6B]"
                          : "text-gray-900"
                        }`}
                    >
                      {product.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      {product.originalPrice ? (
                        <>
                          <span className="font-poppins text-sm text-gray-500 font-normal flex items-center">
                            <BsCurrencyRupee />
                            {product.price}
                          </span>
                          <span className="font-poppins text-gray-300 line-through text-xs flex items-center">
                            <BsCurrencyRupee />
                            {product.originalPrice}
                          </span>
                        </>
                      ) : (
                        <span className="font-poppins text-sm text-gray-500 font-normal flex items-center">
                          <BsCurrencyRupee />
                          {product.price}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-10">
        <hr />
      </div>

      {/* Image Modal for Expand Button */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[90vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute -top-12 right-0 text-white text-3xl hover:text-gray-300 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <FaTimes />
            </button>
            <img
              src={selectedImage}
              alt="Product Preview"
              className="max-w-full max-h-[85vh] object-contain shadow-2xl animate-in zoom-in-95 duration-300"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default BestSeller;
