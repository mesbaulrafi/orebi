import React from 'react'
import Containar from '../Containar'
import { Link } from 'react-router-dom'
import { RxCaretRight } from "react-icons/rx";

const Shop = () => {
  return (
    <>
    <Containar className={'py-14'}>
    <div className="">
      <h2 className='font-bold font-dmSans text-[49px] text-[#262626]'>Shop</h2>
      <div className="flex ">
        <Link to={'/home'}><p className='font-dmSans text-[#767676] flex items-center'>Home <RxCaretRight /></p></Link>
        <Link to={''}><p className='font-dmSans text-[#767676]'>Shop</p></Link>
      </div>
    </div>
    
   </Containar>
    </>
  )
}

export default Shop