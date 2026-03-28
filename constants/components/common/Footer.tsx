import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-gray-700 py-3">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center text-sm">
          
          <div>
            <h2 className="text-base font-semibold">My Portfolio</h2>
            <p className="text-xs text-gray-400">Cebu City</p>
          </div>

          <div>
            <ul className="flex gap-4">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/projects">Projects</Link></li>
              <li><Link href="/contact">Contact</Link></li>
               <li><Link href="/contact">@ 2026</Link></li>
            </ul>
          </div>

          <div>
            <ul className="flex gap-4 text-xs">
              <li>bernjustin08@gmail.com</li>
              <li>+63542270997</li>
              <li>Bj Tajanlangit</li>
            </ul>
          </div>

        </div>
      </div>
    </footer>
  )
}