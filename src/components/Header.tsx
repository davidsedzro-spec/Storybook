import React from "react";

export const Header = () => {
    return (
        <>
            <div className='bg-[#0f0233] h-15' >
                    <nav className='flex  h-15 justify-between place-items-center text-white align-middle p-2  '>
                      <h1>Logo</h1>
                      <ul className='space-x-4 '>
                        <a href="#">Home</a>
                        <a href="#">About</a>
                        <a href="#">Services</a>
                        <a href="#">Contact</a>
                      </ul>
                    </nav>
                  </div>
        
        </>
    )
}