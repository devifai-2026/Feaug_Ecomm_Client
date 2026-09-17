import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

import bannerApi from '../../apis/bannerApi';

const ExploreProducts = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const scrollContainerRef = useRef(null);
  const autoScrollRef = useRef(null);
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  // Fetch banner images for middle position — no fallback
  useEffect(() => {
    bannerApi.getBannersByPage({
      page: 'home',
      position: 'middle',
      onSuccess: (response) => {
        if (response.data?.banners?.length) {
          const items = [];
          response.data.banners.forEach(banner => {
            (banner.images || []).forEach(img => {
              items.push({
                label: img.title || img.alt || banner.title || '',
                subtitle: img.subtitle || img.description || '',
                image: img.url,
                slug: (img.title || img.alt || banner.title || '').toLowerCase().replace(/\s+/g, '-'),
              });
            });
          });
          if (items.length) setProducts(items);
        }
      },
      onError: () => {},
    });
  }, []);

  // Handle card click navigation
  const handleCardClick = (category) => {
    const name = category?.name || category?.label;
    if (name) {
      navigate(`/categories?category=${encodeURIComponent(name)}`);
    } else {
      navigate('/categories');
    }
  };

  // Auto scroll functionality
  useEffect(() => {
    if (!scrollContainerRef.current || products.length === 0) return;

    const scrollContainer = scrollContainerRef.current;
    let isUserScrolling = false;
    let scrollTimeout;

    const handleUserScroll = () => {
      isUserScrolling = true;
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        isUserScrolling = false;
      }, 1000);
    };

    // Auto scroll function
    const autoScroll = () => {
      if (isUserScrolling) return;

      const container = scrollContainerRef.current;
      if (!container) return;

      const scrollWidth = container.scrollWidth;
      const clientWidth = container.clientWidth;
      const maxScrollLeft = scrollWidth - clientWidth;

      if (container.scrollLeft >= maxScrollLeft) {
        container.scrollTo({
          left: 0,
          behavior: 'smooth'
        });
        setCurrentSlide(0);
      } else {
        const nextSlide = (currentSlide + 1) % products.length;
        const cardWidth = 256;
        const gap = 16;
        const scrollPosition = nextSlide * (cardWidth + gap);

        container.scrollTo({
          left: scrollPosition,
          behavior: 'smooth'
        });
        setCurrentSlide(nextSlide);
      }
    };

    autoScrollRef.current = setInterval(autoScroll, 3000);
    scrollContainer.addEventListener('scroll', handleUserScroll);

    return () => {
      if (autoScrollRef.current) {
        clearInterval(autoScrollRef.current);
      }
      scrollContainer.removeEventListener('scroll', handleUserScroll);
      clearTimeout(scrollTimeout);
    };
  }, [currentSlide, products.length]);

  // Handle manual scroll to update current slide
  const handleScroll = () => {
    if (!scrollContainerRef.current) return;

    const container = scrollContainerRef.current;
    const scrollLeft = container.scrollLeft;
    const cardWidth = 256;
    const gap = 16;
    const newSlide = Math.round(scrollLeft / (cardWidth + gap));

    if (newSlide !== currentSlide && newSlide >= 0 && newSlide < products.length) {
      setCurrentSlide(newSlide);
    }
  };



  // Don't render if no banners configured by admin
  if (products.length === 0) return null;

  return (
    <div className='max-w-[90%] mx-auto mt-8 sm:mt-12 md:mt-16'>
      <h2
        className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-center font-light mb-8 sm:mb-10 md:mb-12'
        data-aos="fade-down"
        data-aos-delay="100"
        data-aos-duration="800"
      >
        Explore Products
      </h2>

      {/* Mobile Design - Horizontal Scroll with auto-scroll */}
      <div className='block sm:hidden'>
        <div className='relative'>
          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className='flex overflow-x-auto snap-x snap-mandatory space-x-4 pb-4 scroll-smooth hide-scrollbar'
            style={{ scrollBehavior: 'smooth' }}
          >
            {products.map((product, index) => (
              <div
                key={product.id || index}
                className='relative flex-shrink-0 w-64 h-80 snap-center cursor-pointer'
                data-aos="zoom-in"
                data-aos-delay={index * 100}
                data-aos-duration="600"
                onClick={() => handleCardClick(product)}
              >
                <img
                  src={product.image}
                  alt={product.label}
                  className='w-full h-full object-cover'
                  onError={(e) => { e.target.style.display = 'none'; }}
                />

                {/* Gradient Overlay */}
                <div className='absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent'></div>

                {/* Content - ALWAYS VISIBLE NOW */}
                <div className='absolute bottom-0 left-0 right-0 p-6'>
                  <div className='flex items-center justify-between'>
                    <div>
                      <h3 className='text-white font-light text-xl mb-1'>
                        {product.label}
                      </h3>
                      {product.subtitle && (
                        <p className='text-white/80 text-sm font-light'>
                          {product.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Shop Now Button - ALWAYS VISIBLE NOW */}
                  <div className='mt-4' onClick={(e) => e.stopPropagation()}>
                    <button
                      className='w-full py-3 border border-white text-white text-sm font-light tracking-wide bg-white/10 hover:bg-white hover:text-black transition-all duration-300'
                      onClick={() => handleCardClick(product)}
                    >
                      SHOP NOW
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Scroll indicators */}
          <div className="flex justify-center mt-4 space-x-2">
            {products.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  const container = scrollContainerRef.current;
                  if (container) {
                    const cardWidth = 256;
                    const gap = 16;
                    const scrollPosition = index * (cardWidth + gap);
                    container.scrollTo({
                      left: scrollPosition,
                      behavior: 'smooth'
                    });
                    setCurrentSlide(index);
                  }
                }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentSlide
                  ? 'bg-black w-4'
                  : 'bg-gray-300'
                  }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Desktop Design */}
      <div
        className='hidden sm:flex items-center justify-center gap-3 md:gap-4 lg:gap-5 w-full'
        data-aos="fade-up"
        data-aos-delay="200"
        data-aos-duration="1000"
      >
        {products.map((product, index) => (
          <div
            key={product.id || index}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            onClick={() => handleCardClick(product)}
            className={`relative overflow-hidden transition-all duration-500 ease-out cursor-pointer flex-1 ${index % 2 === 1 ? 'mt-8 sm:mt-10 md:mt-14' : ''
              }`}
            style={{
              flex: hoveredIndex === index ? '2.4' : '1',
              height: '62vh',
              maxHeight: '560px',
              transition: 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
              minWidth: '0',
            }}
            data-aos="fade-up"
            data-aos-delay={index * 150 + 300}
            data-aos-duration="800"
          >
            {/* Responsive height for different screens */}
            <div className="hidden sm:block md:hidden h-full">
              <div
                style={{
                  width: '100%',
                  height: '100%',
                }}
                data-aos="zoom-in"
                data-aos-delay={index * 100 + 400}
              >
                <img
                  src={product.image}
                  alt={product.label}
                  className='w-full h-full object-cover transition-transform duration-500 ease-out'
                  style={{
                    transform: hoveredIndex === index ? 'scale(1.05)' : 'scale(1)',
                    transition: 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                  }}
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
            </div>

            <div className="hidden md:block lg:hidden h-full">
              <div
                style={{
                  width: '100%',
                  height: '100%',
                }}
                data-aos="zoom-in"
                data-aos-delay={index * 100 + 400}
              >
                <img
                  src={product.image}
                  alt={product.label}
                  className='w-full h-full object-cover transition-transform duration-500 ease-out'
                  style={{
                    transform: hoveredIndex === index ? 'scale(1.05)' : 'scale(1)',
                    transition: 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                  }}
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
            </div>

            <div className="hidden lg:block h-full">
              <div
                style={{
                  width: '100%',
                  height: '100%',
                }}
                data-aos="zoom-in"
                data-aos-delay={index * 100 + 400}
              >
                <img
                  src={product.image}
                  alt={product.label}
                  className='w-full h-full object-cover transition-transform duration-500 ease-out'
                  style={{
                    transform: hoveredIndex === index ? 'scale(1.05)' : 'scale(1)',
                    transition: 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                  }}
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
            </div>

            {/* Scrim — keeps the white label legible on light imagery */}
            <div
              className='absolute inset-0 transition-opacity duration-500'
              style={{
                background:
                  hoveredIndex === index
                    ? 'linear-gradient(to top, rgba(0,0,0,0.65), rgba(0,0,0,0.15) 60%, transparent)'
                    : 'linear-gradient(to top, rgba(0,0,0,0.35), rgba(0,0,0,0.12) 60%, rgba(0,0,0,0.05))',
              }}
            />

            {/* Text overlay */}
            <div className='absolute inset-0 flex flex-col items-start justify-end p-8'>
              {hoveredIndex === index && (
                <div
                  className='text-left'
                  style={{
                    transition: 'all 0.3s ease-out',
                    animation: 'fadeIn 0.3s ease-out',
                  }}
                >
                  <h3
                    className='font-passenger text-white font-normal uppercase tracking-[0.3em] text-2xl md:text-3xl mb-2 sm:mb-3'
                    style={{
                      animation: 'slideDown 0.3s ease-out 0.1s both',
                    }}
                  >
                    {product.label}
                  </h3>
                  {product.subtitle && (
                    <p
                      className='font-poppins text-white/90 text-xs sm:text-sm mb-4 sm:mb-6'
                      style={{
                        animation: 'slideDown 0.3s ease-out 0.15s both',
                      }}
                    >
                      {product.subtitle}
                    </p>
                  )}
                  <button
                    className='font-poppins px-8 py-3 border border-white text-white text-[11px] tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-300 ease-out'
                    style={{
                      animation: 'zoomIn 0.3s ease-out 0.2s both',
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCardClick(product);
                    }}
                  >
                    SHOP NOW
                  </button>
                </div>
              )}
            </div>

            {/* Vertical label — real rotated text, reading bottom-to-top,
                so letter-spacing and the serif face render properly. */}
            {hoveredIndex !== index && (
              <div className='absolute inset-0 flex items-end justify-center pb-10 pointer-events-none'>
                <span
                  className='font-passenger text-white uppercase font-medium tracking-[0.45em] text-2xl lg:text-3xl whitespace-nowrap'
                  style={{
                    writingMode: 'vertical-rl',
                    transform: 'rotate(180deg)',
                    textShadow: '0 2px 12px rgba(0,0,0,0.45)',
                  }}
                >
                  {product.label}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Custom CSS to hide scrollbar */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes zoomIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        /* Hide scrollbar for Chrome, Safari and Opera */
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }

        /* Hide scrollbar for IE, Edge and Firefox */
        .hide-scrollbar {
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
        }

        /* Smooth scrolling */
        .scroll-smooth {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
};

export default ExploreProducts;
