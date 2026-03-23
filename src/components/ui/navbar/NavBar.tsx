

import GenAi from '../../../assets/genai.svg'

import { ArrowRightIcon } from '@heroicons/react/24/solid'
import { Bars2Icon } from '@heroicons/react/24/outline'

export const NavBar = () => {

    return (
        <nav className='flex justify-between items-center p-4 h-4'>
            <a className="flex items-center space-x-2.5">
                <img src={GenAi} className='size-6' alt='Gen Ai' />
                <span className='font-medium text-[18px]'>Gen Ai</span>
            </a>

            <div className='flex md:hidden'>
                <button type='button' className='inline-flex items-center justify-center rounded-md p-2.5 text-gray-800'>
                    <span className="sr-only">Open main menu</span>
                    <Bars2Icon className='size-6'/>
                </button>
            </div>
            <div className=' hidden md:flex items-center'>
                <ul className='flex flex-wrap items-center space-x-3.5 lg:space-x-6'>
                    <a className='text-sm/6 font-medium'>Feature</a>
                    <a className='text-sm/6 font-medium'>Commination</a>
                    <a className='text-sm/6 font-medium'>Events</a>
                    <a className='text-sm/6 font-medium'>About Us</a>
                    <button type='button' className='text-sm/6 font-medium'>Login</button>
                    <button type='button' className='flex items-center gap-x-1.5 px-4 py-2 bg-black rounded-full text-white text-sm/6 font-medium'>Join For Free <ArrowRightIcon className='size-4'/></button>
                </ul>
            </div>
        </nav>
    )
}