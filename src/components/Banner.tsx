import React from "react";
import { Button } from "../stories/Button";

export const Banner = ({ buttonProps }) => {
    return(
    <>
         <div className='h-svh bg-[linear-gradient(to_bottom,rgba(15,2,51,0.1),rgba(15,2,51,1)),url("/images/istockphoto-1325466022-612x612.jpg")] bg-center bg-cover bg-no-repeat flex items-end justify-center'>
                <div className='flex flex-col text-center items-center m-20' >
                <p className='text-white text-center font-bold text-xl mb-10'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Error, quae.</p>
                  <Button {...buttonProps} />
                  </div>
        </div>
        </>
    )
}