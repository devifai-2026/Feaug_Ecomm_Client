import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import categoryApi from '../../apis/categoryApi';
import placeholder from "../../assets/placeholder.svg";

const animations = ["zoom-in", "fade-left", "fade-up", "fade-right", "flip-left", "flip-right"];

const BottomBanner = () => {
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        categoryApi.getAdminCategories({
            onSuccess: (response) => {
                if (response.success && response.data?.categories?.length) {
                    const active = response.data.categories
                        .filter((cat) => cat.isActive && (!cat.categoryType || cat.categoryType === "main"))
                        .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0))
                        .map((cat, index) => ({
                            title: cat.name,
                            // Category imagery is managed in Admin > Categories
                            image:
                                cat.image && cat.image !== "default-category.jpg"
                                    ? cat.image
                                    : placeholder,
                            animation: animations[index % animations.length],
                        }));
                    setCategories(active);
                }
            },
            onError: () => {},
        });
    }, []);

    const handleCardClick = (categoryTitle) => {
        navigate(`/categories?category=${encodeURIComponent(categoryTitle)}`);
    };

    if (categories.length === 0) return null;

    // One slim row on desktop (7 categories => 7 columns), wrapping down on
    // smaller screens. Cards are portrait and the image is `object-contain`
    // so jewelry is never cropped — the product has to stay fully visible.
    return (
        <div className="max-w-[92%] mx-auto mt-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3 lg:gap-4">
            {categories.map((category, index) => (
                <div
                    key={index}
                    className="group cursor-pointer flex flex-col border border-gray-200 hover:border-[#C19A6B] transition-colors duration-300"
                    data-aos={category.animation}
                    data-aos-delay={`${(index + 1) * 100}`}
                    onClick={() => handleCardClick(category.title)}
                >
                    {/* Fixed portrait ratio keeps every card the same slim shape
                        regardless of the source image's dimensions. */}
                    <div className="aspect-[3/4] w-full overflow-hidden bg-[#faf9f7] flex items-center justify-center">
                        <img
                            className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-105"
                            src={category.image}
                            alt={category.title}
                            onError={(e) => {
                                e.target.src = placeholder;
                            }}
                        />
                    </div>
                    {/* Label sits below the image on its own background — never
                        over the photo, so it stays readable and nothing is hidden. */}
                    <div className="bg-white py-3 px-2 border-t border-gray-100">
                        <h3 className="font-poppins text-black text-center text-[11px] lg:text-xs uppercase tracking-[0.18em] font-normal">
                            {category.title}
                        </h3>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default BottomBanner;
