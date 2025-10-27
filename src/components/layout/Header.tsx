'use client'

import Link from 'next/link'
import useLocation from '@/hooks/useLocation'
import { FaSyncAlt, FaHeart, FaShoppingCart, FaUser } from "react-icons/fa";
import { FiHeart } from "react-icons/fi";
import { ChevronDown, Headphones, Grid } from 'lucide-react'
import { LuShoppingCart } from "react-icons/lu";
import { FaRegUser } from "react-icons/fa6";
import { IoMdSync } from "react-icons/io";

export default function Header() {
    const { city, country, error } = useLocation()

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            {/* Top Bar */}
            <div className="flex justify-between items-center bg-white text-xs text-gray-600 px-25 py-2 border-b border-gray-100">
                <div className="flex space-x-4">
                    <a href="#" className="hover:text-green-600">About Us</a>
                    <a href="#" className="hover:text-green-600">My Account</a>
                    <a href="#" className="hover:text-green-600">Wishlist</a>
                    <a href="#" className="hover:text-green-600">Order Tracking</a>
                </div>

                <div className="text-green-600 text-center">
                    100% Secure delivery without contacting the courier
                </div>


                <div className="flex space-x-3 items-center">
                    <span>Need help? Call Us:</span>


                    <a href="tel:+1800900122" className="text-green-600 font-semibold">+1800900122</a>

                    <select className="bg-transparent outline-none text-gray-600">
                        <option>English</option>
                        <option>Hindi</option>
                    </select>

                    <span>|</span>
                    <select className="bg-transparent outline-none text-gray-600">
                        <option>INR</option>
                        <option>USD</option>
                    </select>


                </div>
            </div>


            {/* Main Header */}

            <div className="flex justify-between items-center px-25 py-4 bg-white">
                {/* Logo */}
                <div className="flex items-center space-x-2">
                    <img src="/logo.png" alt="Nest Logo" className="h-25 w-25 object-contain" />

                    {/* <div className="text-2xl font-bold to-green-600">Nest</div> */}
                    {/* <span className="text-gray-500 text-sm">Mart & Grocery</span> */}
                </div>


                {/* Search Bar */}
                <div className="flex items-center w-1/2 border rounded-md overflow-hidden ">
                    <input type="text"
                        placeholder="Search for products..."
                        className="w-full px-4 py-2 outline-none text-gray-700 border border-gray-300 focus:border-[#3bb77e] focus:border-1" />
                    <button className="bg-green-600 text-white px-5 py-2 hover:bg-green-700">
                        Search
                    </button>
                </div>

                {/*  Right Section */}
                <div className="flex items-center space-x-5 ">
                    <button className="border px-4 py-2 rounded-md text-sm text-gray-700 hover:bg-green-50">
                        Become Vendor →
                    </button>

                    <div className="flex items-center space-x-3 text-gray-700 gap-2">
                        <div className="flex items-center gap-2 relative">
                            <IoMdSync size={20} />
                            <span className="absolute -top-3 ml-3 bg-green-500 text-white text-xs rounded-full px-1">0</span>
                            <span className="text-xs">Compare</span>
                        </div>


                        <div className="flex items-center gap-2 relative">
                            <FiHeart size={20} />
                            <span className="text-xs">Wishlist</span>
                            <span className="absolute -top-3 ml-3 bg-green-500 text-white text-xs rounded-full px-1">0</span>
                        </div>

                        <div className="flex items-center gap-2 relative">
                            <LuShoppingCart size={20} />
                            <span className="text-xs">Cart</span>
                            <span className="absolute -top-3 ml-3 bg-green-500 text-white text-xs rounded-full px-1">0</span>
                        </div>

                        <div className="flex gap-2 items-center">
                            <FaRegUser size={20} />
                            <span className="text-xs">Account</span>
                        </div>


                    </div>
                </div>

            </div>

            <div className=" px-24 py-4 flex items-center justify-between">
                {/* Left Section */}
                <div className="flex items-center gap-4">
                    {/* Browse Categories Button */}
                    <button className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white text-base px-4 py-3 rounded-md transition">
                        <Grid className="w-5 h-5" />
                        <div className='font-bold text-base tracking-normal text-center align-middle'>
                            Browse All Categories
                        </div>
                        <ChevronDown className="w-4 h-4" />
                    </button>

                    {/* Hot Deals */}
                    <div className="flex font-[Quicksand] text-base leading-[26px] tracking-normal align-middle text-black">
                        <span>🔥</span> Hot Deals
                    </div>

                    {/* Center Navigation */}
                    <nav className="hidden lg:flex items-center gap-7 text-gray-700 font-medium ml-[50px]">
                        <NavItem title="Home" />
                        <NavItem title="About" />
                        <NavItem title="Shop" />
                        <NavItem title="Mega Menu" />
                        <NavItem title="Vendors" />
                        <NavItem title="Blog" />
                        <NavItem title="Pages" />
                        <Link href="#" className="hover:text-green-600 transition font-bold">
                            Contact
                        </Link>
                    </nav>


                    {/* Right Section (Support) */}
                    <div className="flex items-center gap-3 ml-30">
                        <div className="flex items-center text-black">
                            <Headphones className="w-6 h-6" />
                        </div>

                        <div className=''>
                            <p className="text-green-600 font-bold text-lg leading-tight">
                                1900888123
                            </p>
                            <p className="text-xs text-gray-500">24/7 Support Center</p>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}


function NavItem({ title }: { title: string }) {
    return (
        <div className="relative group cursor-pointer">
            <span className="hover:text-green-600 transition flex items-center font-bold gap-1">
                {title}
                <ChevronDown className="w-4 h-4" />
            </span>
            {/* Dropdown placeholder */}
            <div className="absolute hidden group-hover:block bg-white shadow-lg mt-2 rounded-md p-3 w-40">
                <ul className="text-sm text-gray-600 space-y-2">
                    <li className="hover:text-green-600 cursor-pointer">Option 1</li>
                    <li className="hover:text-green-600 cursor-pointer">Option 2</li>
                    <li className="hover:text-green-600 cursor-pointer">Option 3</li>
                </ul>
            </div>
        </div>
    )
}
