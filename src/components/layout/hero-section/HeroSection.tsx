'use client'

import React from "react";

const HeroSection: React.FC = () => {
    return (
        <section
            className="w-full flex  justify-center bg-white py-16 px-6 md:px-16 relative"
            style={{
                backgroundImage: "url('/image/vegetable-banner.png')", // replace with your image path
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            <div className="text-center max-w-2xl z-10">
                <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight">
                    Fresh Vegetables <br /> Big discount
                </h1>
                <p className="text-gray-500 mt-4 text-lg">
                    Sign up for the daily newsletter
                </p>

                <div className="mt-8 flex justify-center">
                    <form
                        onSubmit={(e) => e.preventDefault()}
                        className="flex w-full max-w-md bg-white rounded-full shadow-md overflow-hidden border border-gray-200"
                    >
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="flex-grow px-5 py-3 text-gray-700 outline-none"
                            required
                        />
                        <button
                            type="submit"
                            className="rounded-full bg-green-500 hover:bg-green-600 text-white px-6 py-3 font-medium transition-all"
                        >
                            Subscribe
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
