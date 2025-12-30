import React, { useState } from 'react'
import Containar from '../Containar'
import { Link, Links } from 'react-router-dom'
import Image from '../Image'
import Logo from '/src/assets/logo.png'
import Flex from '../Flex'
import MinusIcon from '/src/assets/icons/MinusIcon'
import { IoSearchSharp } from "react-icons/io5";
import { FaUser } from "react-icons/fa";
import { AiFillCaretDown } from "react-icons/ai";
import { FaShoppingCart } from "react-icons/fa";


const Header = () => {
    const [show,setShow] = useState(false)
    const [logShow,setlogShow] = useState(false)
  return (
    <>
    <Containar className={"py-8"}>
       <Flex className={""}>
       <div className="w-[40%]">
        <Link to={"/"}><Image imgSrc={Logo}/></Link>
       </div>
       <div className="">
        <ul className='flex gap-x-9'>
            <li className={'font-dmSans text-[#767676] text-[14px] hover:text-[#262626] hover:font-bold '}> <Link to={'/'}> Home</Link></li>
            <li className={'font-dmSans text-[#767676] text-[14px] hover:text-[#262626] hover:font-bold '}> <Link to={'/shop'}> Shop</Link></li>
            <li className={'font-dmSans text-[#767676] text-[14px] hover:text-[#262626] hover:font-bold '}> <Link to={'/about'}> About</Link></li>
            <li className={'font-dmSans text-[#767676] text-[14px] hover:text-[#262626] hover:font-bold '}> <Link to={'/contacts'}> Contacts</Link></li>
        </ul>
       </div>  
       </Flex>
    </Containar>
    <div className="bg-[#F5F5F3] py-6 border border-[#979797]">
        <Containar className={""}>
        <Flex className={"justify-between "}>
            <div className=" relative">
                <div className="" onClick={()=> setShow(!show)}>
                    <Link className="flex items-center gap-x-3"><MinusIcon/>Shop by Category</Link>
                </div>
                {show && (
                <div className="bg-black w-[265px] p-5 text-[#ffffffb3] absolute left-0 top-10">
                    <ul>
                        <li className='text-sm p-2.5 hover:ml-2 duration-300 hover:text-white border-b border-[#2D2D2D] hover:font-bold'><Link to={''}>Accesories</Link></li>
                        <li className='text-sm p-2.5 hover:ml-2 duration-300 hover:text-white border-b border-[#2D2D2D] hover:font-bold'><Link to={''}>Furniture</Link></li>
                        <li className='text-sm p-2.5 hover:ml-2 duration-300 hover:text-white border-b border-[#2D2D2D] hover:font-bold'><Link to={''}>Electronics</Link></li>
                        <li className='text-sm p-2.5 hover:ml-2 duration-300 hover:text-white border-b border-[#2D2D2D] hover:font-bold'><Link to={''}>Clothes</Link></li>
                        <li className='text-sm p-2.5 hover:ml-2 duration-300 hover:text-white border-b border-[#2D2D2D] hover:font-bold'><Link to={''}>Bags</Link></li>
                        <li className='text-sm p-2.5 hover:ml-2 duration-300 hover:text-white  hover:font-bold'><Link to={''}>Home appliances</Link></li>
                    </ul>
                </div>
                )}
            </div>
            <div className="bg-white w-[595px] h-11 flex items-center px-5">
                <input type="text" name="" id="" placeholder='Search Products' className={"w-[540px] outline-0"} /><IoSearchSharp />
            </div>
            <div className="">
                <ul className='flex '>
                    <div className='flex items-center relative' onClick={()=> setlogShow(!logShow)}><li><FaUser /></li>
                    <li className=' pl-1.5'><AiFillCaretDown /></li></div>
                    {logShow && (
                    <div className="absolute top-38 right-38">
                        <ul>
                            <Link><li className='bg-white w-50 py-4 text-center text-sm text-black hover:bg-black hover:text-white hover:font-bold border border-[#F0F0F0]'>My Account</li></Link>
                            <Link><li className='bg-white w-50 py-4 text-center text-sm text-black hover:bg-black hover:text-white hover:font-bold border border-[#F0F0F0]'>Log Out</li></Link>
                        </ul>
                    </div>
                    )}
                    <li className='pl-10'><Link to={'/shop'}><FaShoppingCart /></Link></li>
                </ul>
            </div>
        </Flex>
    </Containar>
    </div>
    </>
  )
}

export default Header