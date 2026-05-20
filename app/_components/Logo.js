import Image from "next/image"
import Link from "next/link"
// import logo from '@/public/logo.png'
import logoo from '@/public/logoo.png'

function Logo() {
    return (
      <Link href="/" className="flex items-center gap-3">
        <Image
          src={logoo}
          quality={80}
          height="60"
          width="60"
          className="rounded-full"
          alt="Cryptodotcom"
        />
        <span className="font-semibold text-2xl">
          Crypto<span className="text-purple-light">Dot.com</span>
        </span>
      </Link>
    );
}

export default Logo
