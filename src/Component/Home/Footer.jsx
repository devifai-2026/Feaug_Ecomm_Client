import React, { useState } from 'react';
import { FiPhoneCall } from 'react-icons/fi';
import { IoLocationOutline } from 'react-icons/io5';
import { MdOutlineMailOutline } from 'react-icons/md';
import { Link, useLocation } from 'react-router-dom';
import newsletterApi from '../../apis/newsletterApi';

const Footer = () => {
    const location = useLocation();
    const isProductDetailsPage = location.pathname.includes('/product/');
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState(null); // { type: 'success' | 'error', message }
    const [submitting, setSubmitting] = useState(false);

    const handleSubscribe = (e) => {
        e.preventDefault();
        const trimmed = email.trim();
        if (!trimmed) return;

        setSubmitting(true);
        setStatus(null);
        newsletterApi.subscribe({
            email: trimmed,
            onSuccess: (res) => {
                setStatus({ type: 'success', message: res?.message || 'Thanks for subscribing!' });
                setEmail('');
            },
            onError: (err) => {
                setStatus({
                    type: 'error',
                    message: err?.message || 'Could not subscribe. Please try again.',
                });
            },
            setLoading: setSubmitting,
        });
    };
    
    return (
        <div className={` mt-16 mb-16 max-w-[90%] mx-auto ${
            isProductDetailsPage 
                ? 'text-white' 
                : 'text-gray-800'
        }`}>
            {/* Main Footer Content */}
            <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 p-8 sm:p-10 lg:p-12 ${
                isProductDetailsPage 
                    ? 'bg-gray-900 border-gray-800' 
                    : 'bg-stone-100 border-gray-200'
            }  shadow-sm`}>
                
                {/* Contact Info Section */}
                <div className="w-full text-center sm:text-left">
                    <div className={`text-3xl md:text-4xl font-normal font-passenger tracking-[0.2em] mb-8 sm:mb-10 ${
                        isProductDetailsPage 
                            ? 'text-white' 
                            : 'text-gray-800'
                    }`}>
                        FEAUAG
                    </div>
                    <div className={`leading-relaxed space-y-4 ${
                        isProductDetailsPage 
                            ? 'text-gray-300' 
                            : 'text-gray-600'
                    }`}>
                        <div className='text-sm flex items-start gap-2 justify-center sm:justify-start group cursor-pointer'>
                            <IoLocationOutline className={`${
                                isProductDetailsPage 
                                    ? 'text-orange-300' 
                                    : 'text-orange-900'
                            } h-4 w-4 sm:h-5 sm:w-5 mt-0.5 flex-shrink-0 transition-transform duration-300 group-hover:scale-110`} />
                            <span className="break-words transition-transform duration-300 group-hover:scale-105">
                                123 Main Street Chicago, IL <br />60601 United States
                            </span>
                        </div>
                        <div className="text-sm flex items-center gap-2 justify-center sm:justify-start group cursor-pointer">
                            <FiPhoneCall className={`${
                                isProductDetailsPage 
                                    ? 'text-orange-300' 
                                    : 'text-orange-900'
                            } h-4 w-4 flex-shrink-0 transition-transform duration-300 group-hover:scale-110`}/>
                            <span className="transition-transform duration-300 group-hover:scale-105">
                                +1 (234) 567 890
                            </span>
                        </div>
                        <div className='text-sm flex items-center gap-2 justify-center sm:justify-start group cursor-pointer'>
                            <MdOutlineMailOutline className={`${
                                isProductDetailsPage 
                                    ? 'text-orange-300' 
                                    : 'text-orange-900'
                            } h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0 transition-transform duration-300 group-hover:scale-110`}/>
                            <span className="transition-transform duration-300 group-hover:scale-105">
                                support@axels.com
                            </span>
                        </div>
                    </div>
                </div>

                {/* Company Links */}
                <div className="w-full text-center sm:text-left">
                    <div className={`text-base sm:text-lg font-bold mb-4 sm:mb-6 ${
                        isProductDetailsPage 
                            ? 'text-white' 
                            : 'text-gray-800'
                    }`}>
                        Company
                    </div>
                    <div className={`flex flex-col gap-4 ${
                        isProductDetailsPage 
                            ? 'text-gray-300 hover:text-white' 
                            : 'text-gray-600 hover:text-gray-800'
                    }`}>
                        <Link to="/about">
                            <div className='group text-xs sm:text-sm cursor-pointer transition-all duration-300 hover:scale-105'>
                                About Us
                            </div>
                        </Link>
                        <Link to="/testimonials">
                            <div className='group text-xs sm:text-sm cursor-pointer transition-all duration-300 hover:scale-105'>
                                Testimonials
                            </div>
                        </Link>
                        <Link to="/terms-condition">
                            <div className='group text-xs sm:text-sm cursor-pointer transition-all duration-300 hover:scale-105'>
                                Terms & Conditions
                            </div>
                        </Link>
                    </div>
                </div>

                {/* Support Links */}
                <div className="w-full text-center sm:text-left">
                    <div className={`text-base sm:text-lg font-bold mb-4 sm:mb-6 ${
                        isProductDetailsPage 
                            ? 'text-white' 
                            : 'text-gray-800'
                    }`}>
                        Support
                    </div>
                    <div className={`flex flex-col gap-4 ${
                        isProductDetailsPage 
                            ? 'text-gray-300 hover:text-white' 
                            : 'text-gray-600 hover:text-gray-800'
                    }`}>
                        <Link to="/myOrders">
                            <div className='group text-xs sm:text-sm cursor-pointer transition-all duration-300 hover:scale-105'>
                                Order Tracking
                            </div>
                        </Link>

                        <Link to="/helpCenter">
                            <div className='group text-xs sm:text-sm cursor-pointer transition-all duration-300 hover:scale-105'>
                                Help Centre
                            </div>
                        </Link>
                        <Link to="/privacyPolicy">
                            <div className='group text-xs sm:text-sm cursor-pointer transition-all duration-300 hover:scale-105'>
                                Privacy Policy
                            </div>
                        </Link>
                        <Link to="/returnPolicy">
                            <div className='group text-xs sm:text-sm cursor-pointer transition-all duration-300 hover:scale-105'>
                                Return Policy
                            </div>
                        </Link>
                    </div>
                </div>

                {/* Newsletter */}
                <div className="w-full text-center sm:text-left">
                    <div className={`text-base sm:text-lg font-bold mb-4 sm:mb-6 ${
                        isProductDetailsPage ? 'text-white' : 'text-gray-800'
                    }`}>
                        Newsletter
                    </div>
                    <p className={`text-xs sm:text-sm mb-5 ${
                        isProductDetailsPage ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                        Get our latest updates and promo bi-monthly.
                    </p>

                    <form onSubmit={handleSubscribe}>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email address ..."
                            aria-label="Email address"
                            className={`w-full bg-transparent border-b pb-2 text-xs sm:text-sm outline-none transition-colors ${
                                isProductDetailsPage
                                    ? 'border-gray-600 text-white placeholder-gray-500 focus:border-white'
                                    : 'border-gray-400 text-gray-800 placeholder-gray-400 focus:border-gray-800'
                            }`}
                        />
                        <button
                            type="submit"
                            disabled={submitting}
                            className="w-full mt-5 py-3 bg-[#D5BE9C] text-white text-xs tracking-[0.25em] uppercase hover:bg-[#c3a87f] transition-colors duration-300 disabled:opacity-60"
                        >
                            {submitting ? 'Subscribing…' : 'Subscribe'}
                        </button>
                    </form>

                    {status && (
                        <p className={`mt-3 text-xs ${
                            status.type === 'success' ? 'text-green-600' : 'text-red-500'
                        }`}>
                            {status.message}
                        </p>
                    )}
                </div>


            </div>

            {/* Bottom Section */}
            <div className="max-w-6xl mx-auto mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-gray-200">
                <div className={`flex flex-wrap gap-3 sm:gap-5 text-xs sm:text-sm justify-center sm:justify-start ${
                    isProductDetailsPage 
                        ? 'text-gray-400 hover:text-white' 
                        : 'text-gray-600 hover:text-gray-800'
                }`}>
                    <Link to="/privacyPolicy">
                        <div className={`group pr-3 sm:pr-5 cursor-pointer transition-all duration-300 hover:scale-105 ${
                            isProductDetailsPage 
                                ? 'border-r border-gray-700' 
                                : 'border-r-2 border-gray-300'
                        }`}>
                            Privacy Policy
                        </div>
                    </Link>
                    <Link to="/terms-condition">
                        <div className={`group cursor-pointer transition-all duration-300 hover:scale-105`}>
                            Terms & Condition
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Footer;