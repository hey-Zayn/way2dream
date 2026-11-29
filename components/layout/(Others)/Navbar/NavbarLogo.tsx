import Image from "next/image";
import Link from "next/link";

/** Logo lives in /public/images/logo/logot.png */
export function NavbarLogo() {
    return (
        <Link
            href="/"
            aria-label="Way2Dream — home"
            className="flex shrink-0 items-center rounded-lg pe-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
            <Image
                src="/images/logo/logot.png"
                alt="Way2Dream"
                width={180}
                height={56}
                priority
                className="h-9 w-auto object-contain sm:h-10 lg:h-11"
            />
        </Link>
    );
}
