"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Navbar(){
    const navItems = [
        {name: "Home", to: "/"}, 
        {name: "About", to: "/about"},
        {name: "Project", to: "/project"},
        {name: "Contact", to: "/contact"}
        
    ]
    const pathname = usePathname();
    return(
        <nav className="flex justify-between px-10 py-3 shadow-md sticky top-0">
            <div>
                <h2 className="text-2xl font-bold">Portofolio</h2>
            </div>
            <ul className="flex justify-center items-center gap-5">
                {navItems.map((item, index)=>(
                    <li key={index} >
                        <Link href={item.to} className={`${pathname === item.to ? "text-green-700" : "text-black"} font-semibold cursor-pointer hover:text-green-700 transition`}>
                            {item.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    )
}