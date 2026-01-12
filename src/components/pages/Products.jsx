import React from 'react'
import Containar from '../Containar'
import { RxCaretRight } from "react-icons/rx";
import { Link } from 'react-router-dom';
import Image from '../Image';
import ProductOne from '/src/assets/pro1.png'
import ProductTwo from '/src/assets/pro2.png'
import ProductThree from '/src/assets/pro3.png'
import ProductFour from '/src/assets/pro4.png'
import { FaStar } from "react-icons/fa6";


const Products = () => {
  return (
    <>
    <Containar className={'py-14'}>
    <div className="">
      <h2 className='font-bold font-dmSans text-[49px] text-[#262626]'>Products</h2>
      <div className="flex ">
        <Link to={'/home'}><p className='font-dmSans text-[#767676] flex items-center'>Home <RxCaretRight /></p></Link>
        <Link to={''}><p className='font-dmSans text-[#767676]'>Products</p></Link>
      </div>
    </div>
    <div className='flex '>
        <Image imgSrc={ProductOne} className={'h-[640px] w-[740px] p-5'}/>
        <Image imgSrc={ProductTwo} className={'h-[640px] w-[740px] p-5'}/>
    </div>
    <div className='flex '>
        <Image imgSrc={ProductThree} className={'h-[640px] w-[740px] p-5'}/>
        <Image imgSrc={ProductFour} className={'h-[640px] w-[740px] p-5'}/>
    </div>
    <div className="">
        <h2 className='text-[39px] font-bold'>Product</h2>
    </div>
    <div className="flex pt-10">
        <div className=" flex text-[#FFD881] ">
            <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
        </div>
        <p className='text-sm text-[#767676] pl-6'>1 Review</p>
    </div> 
    <div className="flex pt-5">
        <div className=" flex  ">
            <p className='line-through text-[#767676]'>$88.00</p>
        </div>
        <p className='text-[20px] font-bold text-[#262626] pl-6'>$44.00</p>
    </div>
   </Containar>
    </>
  )
}

export default Products