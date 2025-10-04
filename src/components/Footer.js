import Link from "next/link";
import { Twitter, Instagram, Github } from "lucide-react";
import Image from "next/image";
export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-16">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col items-center text-center">
          <Link href="/" className="flex items-center gap-2">
            
            <Image
                              src="/favicon.png"
                              alt="ViralPrompts Logo"
                              width={40}
                              height={40}
                              className="pb-2.5"
                            />
            <span className="text-2xl font-bold">ViralPrompts</span>
          </Link>
          <p className="max-w-md mx-auto mt-4 text-gray-500">
            Your ultimate source for trending AI prompts to supercharge your
            creativity on social media and beyond.
          </p>
          <div className="flex flex-wrap justify-center mt-6 -mx-4">
            <Link
              href="/"
              className="mx-4 text-sm text-gray-700 hover:text-primary"
            >
              Home
            </Link>
            <Link
              href="/submit"
              className="mx-4 text-sm text-gray-700 hover:text-primary"
            >
              Submit
            </Link>
            <Link
              href="/profile"
              className="mx-4 text-sm text-gray-700 hover:text-primary"
            >
              Profile
            </Link>
            <Link
              href="/tags/midjourney"
              className="mx-4 text-sm text-gray-700 hover:text-primary"
            >
              Midjourney
            </Link>
           
          </div>
        </div>

        <hr className="my-8 border-gray-200" />

        <div className="flex flex-col items-center sm:flex-row sm:justify-between">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} ViralPrompts.in. All Rights Reserved.
          </p>

          <div className="flex mt-4 -mx-2 sm:mt-0">
            
            <a
              href="#"
              className="mx-2 text-gray-500 hover:text-primary"
              aria-label="Twitter"
            >
              <Twitter className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="mx-2 text-gray-500 hover:text-primary"
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="mx-2 text-gray-500 hover:text-primary"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
