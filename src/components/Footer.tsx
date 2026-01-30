import { FC } from "react";

const Footer: FC = () => {
    return (
        <footer className="bg-secondary text-white pt-20 pb-10 border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div>
                        <h3 className="text-2xl font-bold mb-6">
                            Creativity<span className="text-primary">.</span>
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            This is a fictitious company created by the programmer Hussein Kohla
                            to give his designs a realistic appearance, it bears no relation to reality.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-6">Shop</h4>
                        <ul className="space-y-4 text-gray-400 text-sm">
                            <li className="hover:text-primary cursor-pointer transition-colors">
                                Wireless Headphones
                            </li>
                            <li className="hover:text-primary cursor-pointer transition-colors">
                                Earbuds
                            </li>
                            <li className="hover:text-primary cursor-pointer transition-colors">
                                Accessories
                            </li>
                            <li className="hover:text-primary cursor-pointer transition-colors">
                                Limited Editions
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-6">Support</h4>
                        <ul className="space-y-4 text-gray-400 text-sm">
                            <li className="hover:text-primary cursor-pointer transition-colors">
                                Contact Us
                            </li>
                            <li className="hover:text-primary cursor-pointer transition-colors">
                                FAQs
                            </li>
                            <li className="hover:text-primary cursor-pointer transition-colors">
                                Warranty
                            </li>
                            <li className="hover:text-primary cursor-pointer transition-colors">
                                Return Policy
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-6">Stay Tuned</h4>
                        <p className="text-gray-400 text-sm mb-4">
                            Subscribe for the latest updates and exclusive offers.
                        </p>
                        <div className="flex">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-black/30 border border-white/10 px-4 py-2 rounded-l-md focus:outline-none focus:border-primary text-sm w-full"
                            />
                            <button className="bg-primary text-black px-4 py-2 rounded-r-md font-bold hover:bg-white transition-colors">
                                &rarr;
                            </button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                    <p>&copy; 2026 Creativity Inc. — Version 1.0 — Demo Project </p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <span className="cursor-pointer hover:text-white">
                            Privacy Policy
                        </span>
                        <span className="cursor-pointer hover:text-white">
                            Terms of Use
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
