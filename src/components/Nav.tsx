'use client'
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { Merriweather } from 'next/font/google'
import { Home, Building2, Factory, Briefcase, FileText, Package, ChevronDown, Menu, X, Plus, Minus, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

const merri = Merriweather({
  subsets: ['latin'],
  weight: ['300','400','700','900'], 
})

const productCategories = [
  {
    label: 'Wooden Series',
    icon: Home,
    items: ['A-Frame Cabin', 'Arc Pod', 'Wooden House', 'Smart House'],
  },
  {
    label: 'Portable Solutions',
    icon: Building2,
    items: ['Porta Cabin', 'Farmhouse', 'Portable Office', 'Bunk House Cabin', 'Containers House', 'Modular Toilet', 'Mobile Toilet', 'Portable Toilet Cabin'],
  },
  {
    label: 'Prefab Solutions',
    icon: Factory,
    items: ['Prefab Site Offices', 'Prefab Structures', 'Prefabricated Accommodation', 'Prefab House', 'Prefab Cottages', 'IOT Pods', 'Prefab Schools'],
  },
  {
    label: 'Specialized Structures',
    icon: Briefcase,
    items: ['Clinic Cabin', 'Restaurant Cabin', 'Smoking Room', 'Electrical Room'],
  },
  {
    label: 'Security Solutions',
    icon: FileText,
    items: ['Security Cabins', 'Toll Booth', 'ATM Cabin'],
  },
  {
    label: 'PUF Insulated Cabin',
    icon: Package,
    items: ['Control Room', 'Solar Control Room', 'Clean Room'],
  },
]

const Nav = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
    setExpandedCategory(null)
  }

  return (
    <>
      <div 
        className={`absolute top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled ? 'opacity-0 -translate-y-full pointer-events-none' : 'opacity-100 translate-y-0'
        }`}
      >

        <div className="bg-black/50 backdrop-blur-md border border-black">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            
            <Link href={'/'}>
              <div className="shrink-0">
              <Image src='/logo.webp' width={90} height={90} alt='Prefab Construction Company Logo' className="h-auto w-auto mr-2 md:mr-0" />
            </div>
            </Link>

            <nav className="hidden lg:block">
              <ul className={`${merri.className} flex items-center gap-1`}>
                <Link href={'/'} className="group relative px-4 py-2">
                  <span className="text-sm font-light tracking-wide text-white transition-colors duration-300 group-hover:text-[#886c46]">
                    HOME
                  </span>
                  <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#886c46] transition-all duration-300 group-hover:w-full" />
                </Link>
                <li className="group relative px-4 py-2">
                  <Link href={'/features'} className="text-sm font-light tracking-wide text-white transition-colors duration-300 group-hover:text-[#886c46]">
                    FEATURES
                  </Link>
                  <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#886c46] transition-all duration-300 group-hover:w-full" />
                </li>
                <li className="group relative px-4 py-2">
                  <Link href={"/products"} className="text-sm font-light tracking-wide text-white transition-colors duration-300 group-hover:text-[#886c46]">
                    PRODUCTS
                  </Link>
                  <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#886c46] transition-all duration-300 group-hover:w-full" />
                </li>
                <li className="mx-2 h-6 w-px bg-white/20" />
                <li className="group relative px-4 py-2">
                  <Link href={"/inspiration-gallery"} className="text-sm font-light tracking-wide text-white transition-colors duration-300 group-hover:text-[#886c46]">
                    INSPIRATION GALLERY
                  </Link>
                  <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#886c46] transition-all duration-300 group-hover:w-full" />
                </li>
                <li className="group relative px-4 py-2">
                  <Link href={"/about-us"} className="text-sm font-light tracking-wide text-white transition-colors duration-300 group-hover:text-[#886c46]">
                    ABOUT US
                  </Link>
                  <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#886c46] transition-all duration-300 group-hover:w-full" />
                </li>
                <li className="group relative px-4 py-2">
                  <Link href={"/blogs"} className="text-sm font-light tracking-wide text-white transition-colors duration-300 group-hover:text-[#886c46]">
                    BLOGS
                  </Link>
                  <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#886c46] transition-all duration-300 group-hover:w-full" />
                </li>
                <li className="group relative px-4 py-2">
                  <Link href={"/career"} className="text-sm font-light tracking-wide text-white transition-colors duration-300 group-hover:text-[#886c46]">
                    CAREER
                  </Link>
                  <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-[#886c46] transition-all duration-300 group-hover:w-full" />
                </li>
              </ul>
            </nav>

            <div className="flex items-center gap-4">
              <button className={`${merri.className} group relative overflow-hidden rounded-full border border-[#886c46]/30 bg-linear-to-r from-[#886c46] to-[#6f5838] px-6 py-2.5 text-sm font-light tracking-wide text-white shadow-lg transition-all duration-300 hover:shadow-xl hover:shadow-[#886c46]/20`}>
                <Link href={'/contact-us'}><span className="relative z-10">CONTACT US</span>
                <div className="absolute inset-0 z-0 bg-linear-to-r from-[#6f5838] to-[#886c46] opacity-0 transition-opacity duration-300 group-hover:opacity-100" /></Link>
              </button>
              <button
                type="button"
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden text-white"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>

        {/* ── PRODUCT CATEGORY STRIP ── */}
        <div className="hidden lg:block bg-black border-t border-white/6 rounded-b-full">
          <div className="mx-auto flex max-w-screen items-center justify-center px-6 py-2  ">

            

            {/* Category items */}
            <ul className="flex items-center">
              {productCategories.map((cat) => {
                const Icon = cat.icon
                return (
                  <li key={cat.label} className="group relative">
                    {/* Trigger button */}
                    <div className={`${merri.className} flex items-center gap-1.5 cursor-pointer px-4 py-3 text-[11px] font-light tracking-widest uppercase text-white transition-colors duration-200 hover:text-white group-hover:text-white`}>
                      {/* <Icon className="h-3.5 w-3.5 shrink-0 text-[#886c46]" /> */}
                      <span>{cat.label}</span>
                      <ChevronDown className="h-3 w-3 text-white/30 transition-transform duration-200 group-hover:rotate-180 group-hover:text-[#886c46]" />
                    </div>

                    {/* Hover underline */}
                    <span className="absolute bottom-0 left-0 h-px w-0 bg-[#886c46] transition-all duration-300 group-hover:w-full" />

                    {/* Dropdown */}
                    <div className="absolute left-0 top-full z-99 pt-1 opacity-0 invisible -translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0">
                      <div className="min-w-50 rounded-xl border border-white/10 bg-[#111110] shadow-2xl shadow-black/60 overflow-hidden">
                        
                        {/* Dropdown header */}
                        <div className="flex items-center gap-2.5 border-b border-white/5 px-4 py-3">
                          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-linear-to-br from-[#886c46] to-[#6f5838]">
                            <Icon className="h-3.5 w-3.5 text-white" />
                          </div>
                          <span className={`${merri.className} text-[10px] uppercase tracking-widest text-[#886c46]`}>
                            {cat.label}
                          </span>
                        </div>

                        {/* Items */}
                        <ul className="py-1.5">
                          {cat.items.map((item) => (
                            <li key={item}>
                              <Link
                                href={`/products/${encodeURIComponent(item)}`}
                                className={`${merri.className} flex items-center gap-2.5 px-4 py-2 text-[12px] font-light text-white/50 transition-all duration-150 hover:bg-white/4 hover:text-white hover:pl-5`}
                              >
                                <span className="h-px w-2.5 bg-[#886c46]/50 shrink-0 transition-all duration-150 group-hover:w-4" />
                                {item}
                              </Link>
                            </li>
                          ))}
                        </ul>

                        {/* Footer CTA */}
                        <div className="border-t border-white/5 p-3">
                          <Link
                            href="/products"
                            className={`${merri.className} flex items-center justify-center gap-1.5 rounded-lg bg-linear-to-r from-[#886c46]/80 to-[#6f5838]/80 px-3 py-2 text-[10px] uppercase tracking-widest text-white/90 transition-all hover:from-[#886c46] hover:to-[#6f5838]`}
                          >
                            View All
                          </Link>
                        </div>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>

            
          </div>
        </div>

      </div>

      <div className={`fixed inset-0 z-1000 lg:hidden ${mobileMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMobileMenu}
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-100' : 'opacity-0'}`}
        />

        <aside
          aria-label="Mobile navigation"
          className={`absolute right-0 top-0 flex h-full w-[min(88vw,390px)] flex-col overflow-y-auto bg-[#111110] text-white shadow-2xl transition-transform duration-300 ease-out ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
            <Image src="/logo.webp" width={68} height={68} alt="Prefab Construction Company Logo" className="h-auto w-auto" />
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={closeMobileMenu}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-[#886c46] hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className={`${merri.className} px-6 py-5`}>
            <ul className="divide-y divide-white/10">
              {[
                { label: 'Home', href: '/' },
                { label: 'Features', href: '/features' },
                { label: 'Products', href: '/products' },
                { label: 'Inspiration Gallery', href: '/inspiration-gallery' },
                { label: 'About Us', href: '/about-us' },
                { label: 'Blogs', href: '/blogs' },
                { label: 'Career', href: '/career' },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} onClick={closeMobileMenu} className="flex items-center justify-between py-4 text-sm uppercase tracking-[0.16em] text-white/80 transition-colors hover:text-[#b3976d]">
                    {item.label}
                    <ArrowUpRight className="h-4 w-4 text-[#886c46]" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-white/10 px-6 py-5">
            <p className={`${merri.className} mb-3 text-[10px] uppercase tracking-[0.2em] text-[#886c46]`}>Explore Products</p>
            <div className="space-y-1">
              {productCategories.map((category) => {
                const Icon = category.icon
                const isExpanded = expandedCategory === category.label
                return (
                  <div key={category.label} className="border-b border-white/10 last:border-0">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => setExpandedCategory(isExpanded ? null : category.label)}
                      className="flex w-full items-center gap-3 py-3 text-left text-sm text-white/75 transition-colors hover:text-white"
                    >
                      <Icon className="h-4 w-4 text-[#886c46]" />
                      <span className="flex-1">{category.label}</span>
                      {isExpanded ? <Minus className="h-4 w-4 text-white/40" /> : <Plus className="h-4 w-4 text-white/40" />}
                    </button>
                    <div className={`grid transition-[grid-template-rows] duration-200 ${isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                      <ul className="min-h-0 overflow-hidden pl-7 pb-1">
                        {category.items.map((item) => (
                          <li key={item}>
                            <Link href={`/products/${encodeURIComponent(item)}`} onClick={closeMobileMenu} className="block py-2 text-xs text-white/45 transition-colors hover:text-[#b3976d]">
                              {item}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="mt-auto px-6 pb-8 pt-4">
            <Link href="/contact-us" onClick={closeMobileMenu} className={`${merri.className} flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-[#886c46] to-[#6f5838] px-5 py-3 text-xs uppercase tracking-[0.16em] text-white shadow-lg`}>
              Contact Us
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </aside>
      </div>

     
      <div 
        className={`fixed top-5 left-1/2 -translate-x-1/2 z-999 transition-all rounded-full border border-[#886c46] duration-500 scale-75 sm:scale-100 origin-top ${
          scrolled ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-20 pointer-events-none'
        }`}
      >
        <div className="relative">
          <div className="absolute inset-0 rounded-full border border-[#886c46] blur-xl bg-[#886c46]/10" />
          <ul 
            className={`${merri.className}
              relative flex justify-center items-center gap-8
              px-10 py-4 rounded-full
              bg-white/80 backdrop-blur-xl
              border border-white/40
              shadow-[0_10px_40px_rgba(0,0,0,0.25)]
              before:absolute before:inset-0 before:rounded-full
              before:border before:border-[#886c46]/20 before:opacity-60
            `}
          >
            {[
              { label: "HOME", href: "/" },
              { label: "PRODUCTS", href: "/products" },
              { label: "FEATURES", href: "/features" },
              { label: "CONTACT", href: "/contact-us" },
            ].map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="
                    relative cursor-pointer
                    text-[13px] tracking-[0.15em] text-black/80
                    transition-all duration-300 hover:text-[#886c46]
                    after:absolute after:left-1/2 after:-bottom-1.5
                    after:h-px after:w-0 after:bg-[#886c46]
                    after:transition-all after:duration-300
                    hover:after:left-0 hover:after:w-full
                  "
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}

export default Nav