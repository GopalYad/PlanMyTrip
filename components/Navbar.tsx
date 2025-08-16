import Image from "next/image";
import Link from "next/link";
import {Home} from 'lucide-react'
const Links=[
    { href:'/' ,label:'Home' , icon :<Home size={22} />}
]
export default function Navbar(){
    return(
        <nav className="bg-white shandow-md py-4 border-b border-gray-200  md:flex fixed top-0 left-0 right-0 ">

            <div className="container mx-auto flex justify-between items-center px-6 lg:px-8">
                <Link href={'/'}>
                   <Image src={'/logo.png'} alt="logo" width={50} height={50}/>
                </Link>
            </div>
        </nav>
    )
}