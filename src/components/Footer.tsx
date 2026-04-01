"use client"

export default function Footer(){
    const sosmed = [
        {label: "Facebook", href: "https://www.facebook.com/Moharifkurnia/"},
        {label: "Youtube", href: "https://www.youtube.com"},
        {label: "Whatsapp", href: "https://wa.me/6282324741692"},
    ]
    return(
        <footer className="text-center py-4 border-t">
            <ul className="flex justify-center gap-5">
                {sosmed.map((item, index) => (
                    <li key={index}> <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-blue-600 hover:underline">  {item.label}</a></li>
                ))}
            </ul>
            <h5 className="text-sm">@ {new Date().getFullYear()} Arif Kurnia</h5>
        </footer>
    )
}