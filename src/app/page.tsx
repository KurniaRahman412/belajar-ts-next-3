
import Image from 'next/image';

export default function Home() {
  return (
    <div className="">
      <main className="min-h-screen flex items-center justify-center bg-gray-50">
        <div id='hero' className='container mx-auto p-10 flex md:flex-row justify-evenly gap-5'>
          {/* Foto Profil */}
          <div className=''>
            <Image src="/Profil.jpg" alt="foto profil" width={200} height={200} className='rounded-full border shadow-xl' />
          </div>

          {/* Teks Hero */}
          <div className='text-center md:text-left'>
            <h3 className="text-lg font-medium">Hi, i am</h3>
            <h1 className="text-4xl font-extrabold font-serif">Arif Kurnia</h1>
            <p className='mt-2 text-gray-700'>Mahasiswa TI Semester 4 yang tertarik dengan Teknologi</p>
            {/* Tombol Aksi */}
            <div className='flex gap-5 mt-3'>
              <a className="rounded-xl px-2 py-1 border cursor-pointer text-sm hover:bg-gray-400 transition" 
              href="/project"> View Project </a>
              <a className="rounded-xl px-2 py-1 border cursor-pointer text-sm hover:bg-gray-400 transition" 
              href="https://wa.me/6282324741692" 
              target="_blank" 
              rel="noopener noreferrer"> Chat Me </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
