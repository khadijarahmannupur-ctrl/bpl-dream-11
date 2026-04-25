import React from 'react';
import dollarImg from '../../assets/dollar _1.png'
import logoImag from '../../assets/logo.png'

const Navbar = ({coin}) => {
    return (
        <div className="navbar bg-base-100 w-11/12 mx-auto">
            <div className="flex-1">
                <img src={logoImag} alt="" />
            </div>
            <div className="flex-none">
                <button className="btn flex justify-between items-center font-bold">
                    $ {coin} Coins
                    <img src={dollarImg} alt="" />
                </button>
            </div>
        </div>
    );
};

export default Navbar;