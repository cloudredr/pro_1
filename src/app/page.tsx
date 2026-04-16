import Link from "next/link";

export default function Home() {
  return (
    <main className="pb-24">
      {/* Top Navigation Bar */}
      <div className="flex items-center bg-surface p-4 pb-2 justify-between sticky top-0 z-50 backdrop-blur-md bg-opacity-90">
        <div className="text-on-surface flex size-12 shrink-0 items-center">
          <span className="material-symbols-outlined">list</span>
        </div>
        <h2 className="text-on-surface text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center font-headline">KIN</h2>
        <div className="flex w-12 items-center justify-end">
          <a className="flex items-center justify-center rounded h-12 bg-transparent text-on-surface" href="tel:1234567890">
            <div className="text-on-surface">
              <span className="material-symbols-outlined">phone</span>
            </div>
          </a>
        </div>
      </div>

      {/* Hero Section */}
      <div className="@container">
        <div className="@[480px]:p-4">
          <div
            className="flex min-h-[560px] flex-col gap-6 bg-cover bg-center bg-no-repeat @[480px]:gap-8 @[480px]:rounded-xl items-center justify-center p-6 relative overflow-hidden"
            style={{
              backgroundImage:
                'linear-gradient(rgba(27, 28, 28, 0.4) 0%, rgba(27, 28, 28, 0.8) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuD1PO6JUW36-E5R7kO6m--s3kQ1PCQGzWTUhnFbzlakvvr2NOlvECeRVzKi894jkUwF5RccI3DwdxRcxHXRWFRTVphDFORCBqQqUjDZgNTsQ8fx99OoffJN5WCwKoKwnTtfQ090ryvqktUkK1EMHNsRGHQQOpu8dXrOWFLDhXxxnP6F2AM8mies8TS5Z0elRA_tpPShK0k35fvs0p0zioEWXhmFVR4_4bshtMe-Z4IJ5o2v7nsO9lbfGGDtsC0HV-xP66O6JdmSCvY")',
            }}
          >
            <div className="flex flex-col gap-4 text-center max-w-2xl">
              <span className="text-secondary-container font-bold tracking-widest text-xs uppercase">Rourkela&apos;s Culinary Landmark</span>
              <h1 className="text-white text-4xl font-bold leading-tight tracking-tight @[480px]:text-6xl font-headline">
                Experience the Art of Fine Dining
              </h1>
              <p className="text-white/90 text-base font-normal leading-relaxed @[480px]:text-lg">
                Authentic Flavors in the Heart of Rourkela. Join us for a culinary journey at M-39, Basanti Nagar.
              </p>
            </div>
            <div className="flex flex-col @[480px]:flex-row gap-4 w-full @[480px]:w-auto justify-center mt-4">
              <button className="flex min-w-[200px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 px-8 bg-primary text-on-primary text-base font-bold shadow-lg transition-transform active:scale-95">
                <span className="truncate">Visit Us Now</span>
              </button>
              <a
                className="flex min-w-[60px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 px-6 bg-surface-container-lowest text-on-surface text-base font-bold shadow-lg transition-transform active:scale-95"
                href="tel:1234567890"
              >
                <span className="material-symbols-outlined mr-2">call</span>
                <span className="truncate">Call Now</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Exquisite Food Offerings */}
      <section className="py-10">
        <div className="px-4 flex justify-between items-end mb-6">
          <div>
            <h2 className="text-on-surface text-2xl font-bold leading-tight tracking-tight font-headline">Exquisite Food Offerings</h2>
            <p className="text-on-surface-variant text-sm mt-1">Curated selections from our Master Chef</p>
          </div>
        </div>
        <div className="flex overflow-x-auto pb-6 scrollbar-hide snap-x px-4 gap-6" style={{ scrollbarWidth: "none" }}>
          <div className="flex flex-col gap-3 rounded-xl min-w-[280px] snap-start bg-surface-container-lowest p-3 shadow-sm">
            <div
              className="w-full aspect-[4/5] bg-center bg-no-repeat bg-cover rounded-lg"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB91CvI_X2qe02y2Stgh-uJxMbZDQOTrmdSDX_NYGRpEy8dXV1Vx88oNKhYyXu12itHXGrFLlhEFlDlyeKNBKX5fHr3MpXCd5XrBKfFm3soxpII98KuBCZYl6KUdwXgN1V4x3eRvLRyUi_3Am08klRxfn-MSoSpXiV_5UzC2iZ6hyG3N2cee4oJYlShh_c-6uEVnMbpUaD2-sdT8uffpf_YxU_jMEKuLpNVWdLO9BAWksDtg3McetxIkL1tAysxWMxIHb4kz2zmG5U")',
              }}
            ></div>
            <div className="px-1">
              <p className="text-on-surface text-lg font-bold font-headline">Signature Platter</p>
              <p className="text-on-surface-variant text-sm leading-snug mt-1">A curated symphony of our finest seasonal appetizers and regional delicacies.</p>
            </div>
          </div>
          <div className="flex flex-col gap-3 rounded-xl min-w-[280px] snap-start bg-surface-container-lowest p-3 shadow-sm">
            <div
              className="w-full aspect-[4/5] bg-center bg-no-repeat bg-cover rounded-lg"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCONoY2-HGPxHzX8FbJSHvxPvEmJ_RdqYbymxAz2ulJE5qIEkVSxxrutMtN_j6kEl_-lOexGXArN_En9MxyBeB857iKKtwuuPfvhcBPFkO3ds8jIWAv-QxKE2HLF1AwS2vbyQsxpav4WXQwV7It-exJTt58eLqDVFEYBRgJ4Haor1c9Idq9XO70PnmifI5TFTnRCkBwrwvKdjrHWOLMWUtpXvBld4T7O9X_GDSM3ncDleO0dg9cSWLuf-w8ufBccfOIA-ACB_PI_Vc")',
              }}
            ></div>
            <div className="px-1">
              <p className="text-on-surface text-lg font-bold font-headline">Authentic Tastes</p>
              <p className="text-on-surface-variant text-sm leading-snug mt-1">Heirloom recipes from the heart of Odisha, prepared with traditional slow-cooking techniques.</p>
            </div>
          </div>
          <div className="flex flex-col gap-3 rounded-xl min-w-[280px] snap-start bg-surface-container-lowest p-3 shadow-sm">
            <div
              className="w-full aspect-[4/5] bg-center bg-no-repeat bg-cover rounded-lg"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDkfzYUw56PclzuRAY4Sl26ox5d4u5M_iljRFmPo2z-XqqgmUrikII8KdG6quZp2xwYzAcHvO7twQGVWr9Dn7wt0H3f1ym0D6CC2WUNByEwXd3Buu3C8Mcx7btMmRcrs3bWAEwbz5OCkeY0YK5OlDj9jCmtn-Ly7lb_1ff5acngSt382rtbQQUvq50zATi7rUYn15MLZ78GbiyEdUDsDA73xPGhSxpRtX5TisiXLHNzoJe8GoWjzZssmi9G7eltwxKRlQ-WOO4yQYc")',
              }}
            ></div>
            <div className="px-1">
              <p className="text-on-surface text-lg font-bold font-headline">Sweet Endings</p>
              <p className="text-on-surface-variant text-sm leading-snug mt-1">Artisanal handcrafted desserts that blend local sweetness with modern pastry craft.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-surface-container-low py-16 px-6">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-primary text-3xl font-bold mb-6 font-headline">The Local Favorite</h2>
          <p className="text-on-surface text-lg leading-relaxed mb-8">
            Located at the prestigious M-39 in Basanti Nagar, KIN has redefined the dining landscape of Rourkela. We are more than a restaurant; we are a destination for those who value the heritage of taste and the precision of modern hospitality.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-surface-container-highest p-4 rounded-xl">
              <p className="text-secondary font-bold text-2xl font-headline">100%</p>
              <p className="text-on-surface-variant text-xs uppercase tracking-wider">Fresh Ingredients</p>
            </div>
            <div className="bg-surface-container-highest p-4 rounded-xl">
              <p className="text-secondary font-bold text-2xl font-headline">15+</p>
              <p className="text-on-surface-variant text-xs uppercase tracking-wider">Master Chefs</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-6">
        <h2 className="text-on-surface text-2xl font-bold mb-10 text-center font-headline">Why Diners Choose KIN</h2>
        <div className="space-y-8">
          <div className="flex gap-4 items-start">
            <div className="bg-primary/10 p-3 rounded-lg text-primary">
              <span className="material-symbols-outlined">skillet</span>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1">Unmatched Freshness</h3>
              <p className="text-on-surface-variant text-sm">Every dish is prepared to order using locally sourced, premium ingredients delivered daily to our kitchen.</p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <div className="bg-primary/10 p-3 rounded-lg text-primary">
              <span className="material-symbols-outlined">restaurant_menu</span>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1">Culinarily Inclusive</h3>
              <p className="text-on-surface-variant text-sm">From traditional Odia delicacies to global favorites, our menu is designed to delight every palate in your group.</p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <div className="bg-primary/10 p-3 rounded-lg text-primary">
              <span className="material-symbols-outlined">volunteer_activism</span>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1">Professional Service</h3>
              <p className="text-on-surface-variant text-sm">Our staff is trained to provide a seamless, upscale dining experience that respects your time and privacy.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-10 px-6">
        <div className="bg-surface-container-highest rounded-2xl overflow-hidden shadow-sm">
          <div className="h-48 w-full bg-surface-container flex items-center justify-center relative">
            <div
              className="absolute inset-0 opacity-40 grayscale bg-cover"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAanLwgSY51-ZKPa0eqaycytKZumzpavZdz7gVeTuq2zw4nZVmql_x-MB8SbUCe833592ml5mO-1PG38w9zbyxbkGxWZAadX27zCljdIBCvW-XlUTabCWm1huAm5_dnLlsnD7tewIbo-Ltwj0_E7ftGrpIyK7jM0CO2q3Re5ow38Mu4xbnddyzFeMGPkPz90lvGPHQ0mX1kodoNGu_dwDvTp3ar4Zfmu4C4MTtxnSfJRcuC4w4XCABNMVeS1hJJMEDvkcLJcU7AB0o")',
              }}
            ></div>
            <div className="z-10 bg-primary p-3 rounded-full shadow-lg">
              <span className="material-symbols-outlined text-white">location_on</span>
            </div>
          </div>
          <div className="p-6">
            <h3 className="font-headline text-xl font-bold mb-2">Find Us</h3>
            <p className="text-on-surface-variant mb-4">M-39, Basanti Nagar, Rourkela, Odisha 769012</p>
            <a
              className="flex items-center justify-center w-full bg-secondary text-on-secondary h-12 rounded-lg font-bold gap-2"
              href="https://maps.app.goo.gl/xyHJNrqPUxNEGnV49"
              target="_blank"
            >
              <span className="material-symbols-outlined">directions</span>
              Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-6 bg-tertiary text-on-tertiary rounded-t-[2rem]">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-4 font-headline">Ready for a Feast?</h2>
          <p className="opacity-80">Book your table or order for delivery through our direct channels.</p>
        </div>
        <div className="space-y-4">
          <a className="flex items-center justify-between w-full bg-surface-container-lowest text-on-surface p-5 rounded-xl" href="tel:1234567890">
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-2 rounded-lg text-primary">
                <span className="material-symbols-outlined">call</span>
              </div>
              <span className="font-bold">Call Now</span>
            </div>
            <span className="text-sm opacity-60">12345 67890</span>
          </a>
          <a className="flex items-center justify-between w-full bg-surface-container-lowest text-on-surface p-5 rounded-xl" href="https://wa.me/1234567890">
            <div className="flex items-center gap-4">
              <div className="bg-green-600/10 p-2 rounded-lg text-green-600">
                <span className="material-symbols-outlined">chat</span>
              </div>
              <span className="font-bold">WhatsApp Us</span>
            </div>
            <span className="text-sm opacity-60">Instant Reply</span>
          </a>
          <a className="flex items-center justify-between w-full bg-surface-container-lowest text-on-surface p-5 rounded-xl" href="mailto:contact@kinrestaurant.com">
            <div className="flex items-center gap-4">
              <div className="bg-secondary/10 p-2 rounded-lg text-secondary">
                <span className="material-symbols-outlined">mail</span>
              </div>
              <span className="font-bold">Email Us</span>
            </div>
            <span className="text-sm opacity-60">Inquiries</span>
          </a>
        </div>
        <div className="mt-12 pt-10 border-t border-white/10 text-center text-sm opacity-70">
          <p className="mb-2">Open Everyday: 8:00 AM – 10:30 PM</p>
          <p>M-39, Basanti Nagar, Rourkela, Odisha 769012</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-surface pt-8 pb-12">
        <div className="flex flex-col items-center gap-4">
          <div className="text-primary font-headline text-2xl font-bold">KIN</div>
          <p className="text-on-surface-variant text-xs text-center px-10">Authentic Flavors in the Heart of Rourkela. Crafted with love and spice since 2023.</p>
          <div className="flex gap-6 mt-4">
            <span className="material-symbols-outlined text-on-surface-variant">social_leaderboard</span>
            <span className="material-symbols-outlined text-on-surface-variant">photo_camera</span>
            <span className="material-symbols-outlined text-on-surface-variant">share</span>
          </div>
        </div>
      </footer>

      {/* Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex gap-2 border-t border-outline-variant bg-surface px-4 pb-3 pt-2">
        <Link className="flex flex-1 flex-col items-center justify-end gap-1 rounded-full text-on-surface" href="/">
          <div className="flex h-8 items-center justify-center">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>house</span>
          </div>
          <p className="text-xs font-medium leading-normal tracking-[0.015em]">Home</p>
        </Link>
        <Link className="flex flex-1 flex-col items-center justify-end gap-1 text-on-surface-variant" href="/menu">
          <div className="flex h-8 items-center justify-center">
            <span className="material-symbols-outlined">restaurant</span>
          </div>
          <p className="text-xs font-medium leading-normal tracking-[0.015em]">Menu</p>
        </Link>
        <a className="flex flex-1 flex-col items-center justify-end gap-1 text-on-surface-variant" href="#">
          <div className="flex h-8 items-center justify-center">
            <span className="material-symbols-outlined">calendar_month</span>
          </div>
          <p className="text-xs font-medium leading-normal tracking-[0.015em]">Book</p>
        </a>
        <a className="flex flex-1 flex-col items-center justify-end gap-1 text-on-surface-variant" href="#">
          <div className="flex h-8 items-center justify-center">
            <span className="material-symbols-outlined">contacts</span>
          </div>
          <p className="text-xs font-medium leading-normal tracking-[0.015em]">Contact</p>
        </a>
      </div>
    </main>
  );
}
