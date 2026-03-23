import Profile from '../../../assets/Profile.png'
import { ArrowRightIcon } from '@heroicons/react/24/outline'

export const Hero = () => {
    return (
        <div className="fixed left-1/2 top-20  -translate-x-1/2 w-full md:max-w-[500px] ">
                <div className="flex flex-col text-center space-y-4 p-6">
                    <h2 className=' font-semibold  text-4xl text-balance'>Find Your Tribe, Build Your Network.</h2>
                    <p className=" font-medium text-sm text-balance ">Connect with like-minded student for fun, friendship, and future  opportunities.</p>
                    <div className="flex items-center justify-center space-x-2.5">
                        <button type='button' className='bg-black flex items-center gap-x-2 text-white text-sm px-4 py-2 rounded-full hover:bg-zinc-800 cursor-pointer'> Join For Free <ArrowRightIcon className='size-4'/> </button>
                        <button type='button' className='flex items-center gap-x-2 text-sm border px-4 py-2 rounded-full hover:bg-gray-50/50 transition duration-200 cursor-pointer'>
                            <img src={Profile} className='size-6'/>Explore Communits </button>
                    </div>
                </div>
        </div>
    )
}