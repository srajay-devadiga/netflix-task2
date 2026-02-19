import React from 'react';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-netflix-black text-gray-500 py-16 px-4 md:px-16 text-sm">
            <div className="max-w-4xl mx-auto">
                <div className="flex gap-6 mb-8 text-white">
                    <Facebook className="cursor-pointer hover:text-gray-400" />
                    <Instagram className="cursor-pointer hover:text-gray-400" />
                    <Twitter className="cursor-pointer hover:text-gray-400" />
                    <Youtube className="cursor-pointer hover:text-gray-400" />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <ul className="flex flex-col gap-3">
                        <li className="hover:underline cursor-pointer">Audio Description</li>
                        <li className="hover:underline cursor-pointer">Investor Relations</li>
                        <li className="hover:underline cursor-pointer">Legal Notices</li>
                    </ul>
                    <ul className="flex flex-col gap-3">
                        <li className="hover:underline cursor-pointer">Help Center</li>
                        <li className="hover:underline cursor-pointer">Jobs</li>
                        <li className="hover:underline cursor-pointer">Cookie Preferences</li>
                    </ul>
                    <ul className="flex flex-col gap-3">
                        <li className="hover:underline cursor-pointer">Gift Cards</li>
                        <li className="hover:underline cursor-pointer">Terms of Use</li>
                        <li className="hover:underline cursor-pointer">Corporate Information</li>
                    </ul>
                    <ul className="flex flex-col gap-3">
                        <li className="hover:underline cursor-pointer">Media Center</li>
                        <li className="hover:underline cursor-pointer">Privacy</li>
                        <li className="hover:underline cursor-pointer">Contact Us</li>
                    </ul>
                </div>

                <div className="mb-4">
                    <button className="border border-gray-500 p-2 text-white hover:bg-gray-800 transition">
                        Service Code
                    </button>
                </div>

                <div>
                    &copy; 1997-2026 Netflix, Inc.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
