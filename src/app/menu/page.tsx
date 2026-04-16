import Link from "next/link";

export default function Menu() {
  return (
    <main className="pb-24">
      {/* Top Navigation Bar */}
      <div className="flex items-center bg-surface p-4 pb-2 justify-between sticky top-0 z-50 backdrop-blur-md bg-opacity-90">
        <Link href="/" className="text-on-surface flex size-12 shrink-0 items-center">
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <h2 className="text-on-surface text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center font-headline">Menu</h2>
        <div className="flex w-12 items-center justify-end">
          <a className="flex items-center justify-center rounded h-12 bg-transparent text-on-surface" href="tel:1234567890">
            <div className="text-on-surface">
              <span className="material-symbols-outlined">phone</span>
            </div>
          </a>
        </div>
      </div>

      {/* Menu Header Area */}
      <section className="px-6 py-8 text-center bg-surface-container-low mb-8 rounded-b-[2rem]">
        <h1 className="text-primary text-4xl font-bold font-headline mb-4">Master Course</h1>
        <p className="text-on-surface-variant max-w-lg mx-auto leading-relaxed">
          Culinary artistry combining traditional Indian heritage with contemporary gastronomy.
        </p>
      </section>

      {/* Menu Categories */}
      <div className="px-6 space-y-12">
        {/* Starters */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[1px] flex-1 bg-outline-variant"></div>
            <h2 className="text-on-surface text-2xl font-bold font-headline">Starters</h2>
            <div className="h-[1px] flex-1 bg-outline-variant"></div>
          </div>
          
          <div className="space-y-6">
            <div className="p-4 bg-surface-container-highest rounded-xl flex justify-between items-start">
              <div className="pr-4">
                <h3 className="font-bold text-lg mb-1">Amritsari Paneer Tikka</h3>
                <p className="text-sm text-on-surface-variant">Cottage cheese marinated in traditional spices and cooked in a clay oven.</p>
              </div>
              <span className="font-headline font-bold text-primary">₹395</span>
            </div>
            
            <div className="p-4 bg-surface-container-highest rounded-xl flex justify-between items-start">
              <div className="pr-4">
                <h3 className="font-bold text-lg mb-1">Galouti Kebab</h3>
                <p className="text-sm text-on-surface-variant">Melt-in-the-mouth minced meat patties with a blend of secret spices.</p>
              </div>
              <span className="font-headline font-bold text-primary">₹545</span>
            </div>
            
            <div className="p-4 bg-surface-container-highest rounded-xl flex justify-between items-start">
              <div className="pr-4">
                <h3 className="font-bold text-lg mb-1">Dahi Ke Kebab</h3>
                <p className="text-sm text-on-surface-variant">Hung curd patties pan-fried to perfection, served with mint chutney.</p>
              </div>
              <span className="font-headline font-bold text-primary">₹345</span>
            </div>
          </div>
        </section>

        {/* Mains */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[1px] flex-1 bg-outline-variant"></div>
            <h2 className="text-on-surface text-2xl font-bold font-headline">Main Courses</h2>
            <div className="h-[1px] flex-1 bg-outline-variant"></div>
          </div>
          
          <div className="space-y-6">
            <div className="p-4 bg-surface-container-highest rounded-xl flex justify-between items-start">
              <div className="pr-4">
                <h3 className="font-bold text-lg mb-1 flex items-center gap-2">Dal Makhani <span className="px-2 py-0.5 rounded text-[10px] bg-secondary-container text-on-secondary-container font-bold uppercase tracking-wider">Chef&apos;s Special</span></h3>
                <p className="text-sm text-on-surface-variant">Black lentils simmered overnight on slow fire, enriched with butter and cream.</p>
              </div>
              <span className="font-headline font-bold text-primary">₹385</span>
            </div>
            
            <div className="p-4 bg-surface-container-highest rounded-xl flex justify-between items-start">
              <div className="pr-4">
                <h3 className="font-bold text-lg mb-1">Nalli Nihari</h3>
                <p className="text-sm text-on-surface-variant">Slow-cooked lamb shank stew garnished with ginger juliennes and fresh coriander.</p>
              </div>
              <span className="font-headline font-bold text-primary">₹725</span>
            </div>
            
            <div className="p-4 bg-surface-container-highest rounded-xl flex justify-between items-start">
              <div className="pr-4">
                <h3 className="font-bold text-lg mb-1">Murgh Makhani</h3>
                <p className="text-sm text-on-surface-variant">Tandoor cooked chicken tikka in a rich, velvety tomato and fenugreek gravy.</p>
              </div>
              <span className="font-headline font-bold text-primary">₹495</span>
            </div>
          </div>
        </section>

        {/* Desserts */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[1px] flex-1 bg-outline-variant"></div>
            <h2 className="text-on-surface text-2xl font-bold font-headline">Desserts</h2>
            <div className="h-[1px] flex-1 bg-outline-variant"></div>
          </div>
          
          <div className="space-y-6">
            <div className="p-4 bg-surface-container-highest rounded-xl flex justify-between items-start">
              <div className="pr-4">
                <h3 className="font-bold text-lg mb-1">Kesari Rasmalai</h3>
                <p className="text-sm text-on-surface-variant">Soft cottage cheese dumplings poached in saffron infused sweetened milk.</p>
              </div>
              <span className="font-headline font-bold text-primary">₹245</span>
            </div>
            
            <div className="p-4 bg-surface-container-highest rounded-xl flex justify-between items-start">
              <div className="pr-4">
                <h3 className="font-bold text-lg mb-1">Gulab Jamun with Rabri</h3>
                <p className="text-sm text-on-surface-variant">Warm reduced milk spherical dumplings soaked in rose syrup, over chilled rabri.</p>
              </div>
              <span className="font-headline font-bold text-primary">₹225</span>
            </div>
          </div>
        </section>
      </div>

      {/* Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex gap-2 border-t border-outline-variant bg-surface px-4 pb-3 pt-2">
        <Link className="flex flex-1 flex-col items-center justify-end gap-1 text-on-surface-variant" href="/">
          <div className="flex h-8 items-center justify-center">
            <span className="material-symbols-outlined">house</span>
          </div>
          <p className="text-xs font-medium leading-normal tracking-[0.015em]">Home</p>
        </Link>
        <Link className="flex flex-1 flex-col items-center justify-end gap-1 rounded-full text-on-surface" href="/menu">
          <div className="flex h-8 items-center justify-center">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>restaurant</span>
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
