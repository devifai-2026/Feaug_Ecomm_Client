import { useState, useEffect } from 'react';
import { CiDeliveryTruck } from 'react-icons/ci';
import { FaPeopleCarryBox } from 'react-icons/fa6';
import { MdLockOutline, MdHeadsetMic } from 'react-icons/md';
import { RiVipDiamondLine, RiShieldCheckLine, RiGiftLine, RiStarLine } from 'react-icons/ri';
import settingsApi from '../../apis/settingsApi';

// Icon keys are stored in Settings; the admin picks one per item. Keeping the
// map here (rather than storing class names) means the storefront controls how
// each icon renders and an unknown key can fall back safely.
const ICONS = {
    diamond: RiVipDiamondLine,
    lock: MdLockOutline,
    truck: CiDeliveryTruck,
    people: FaPeopleCarryBox,
    shield: RiShieldCheckLine,
    gift: RiGiftLine,
    star: RiStarLine,
    headset: MdHeadsetMic,
};

// Rendered until the API responds, so the section never flashes empty on load.
const FALLBACK = [
    { icon: 'diamond', title: 'Quality Certified', subtitle: 'Available certificates of Authenticity' },
    { icon: 'lock', title: 'Secure Transaction', subtitle: 'Certified Marketplace still 2017' },
    { icon: 'truck', title: 'Free Shipping', subtitle: 'Free, Fast And Reliable Worldwide' },
    { icon: 'people', title: 'Transparent Services', subtitle: 'Satisfying hassle-free return policy' },
];

const Services = () => {
    const [items, setItems] = useState(FALLBACK);
    const [enabled, setEnabled] = useState(true);

    useEffect(() => {
        settingsApi.getPublicSettings({
            onSuccess: (res) => {
                const s = res?.data?.settings;
                if (!s) return;
                if (typeof s.serviceHighlightsEnabled === 'boolean') {
                    setEnabled(s.serviceHighlightsEnabled);
                }
                // The API already filters disabled items and sorts by order.
                if (Array.isArray(s.serviceHighlights) && s.serviceHighlights.length) {
                    setItems(s.serviceHighlights);
                }
            },
            onError: () => {},
        });
    }, []);

    if (!enabled || items.length === 0) return null;

    return (
        <div className='max-w-[90%] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mt-8 md:mt-16 px-4 sm:px-0'>
            {items.map((item, index) => {
                const Icon = ICONS[item.icon] || RiVipDiamondLine;
                return (
                    <div
                        key={item._id || index}
                        className='group flex flex-col items-center text-center p-4 md:p-6 hover:bg-neutral-50 rounded-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-2 hover:shadow-lg'
                        data-aos="fade-up"
                        data-aos-delay={`${(index + 1) * 100}`}
                    >
                        <Icon
                            className='bg-neutral-100 text-orange-800 rounded-full h-12 w-12 md:h-14 md:w-14 p-3 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-orange-800 group-hover:text-white'
                        />
                        <h2 className='font-semibold mt-3 md:mt-4 text-lg md:text-xl transition-all duration-300 group-hover:scale-105'>
                            {item.title}
                        </h2>
                        <p className='text-gray-500 text-sm mt-1 md:mt-2 transition-all duration-300 group-hover:text-gray-700'>
                            {item.subtitle}
                        </p>
                    </div>
                );
            })}
        </div>
    );
};

export default Services;
