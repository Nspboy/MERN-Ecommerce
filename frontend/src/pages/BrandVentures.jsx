import React from 'react';

const Header = () => {
  return (
    <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b border-gray-100">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-red-600 text-white">⚑</span>
          <span className="font-semibold">BrandVentures</span>
        </div>
        <nav className="hidden items-center gap-8 text-sm text-gray-600 md:flex">
          <a href="#about" className="hover:text-gray-900">About</a>
          <a href="#companies" className="hover:text-gray-900">Companies</a>
          <a href="#membership" className="hover:text-gray-900">Membership</a>
          <a href="#partners" className="hover:text-gray-900">Partners</a>
          <a href="#contact" className="hover:text-gray-900">Contact</a>
        </nav>
        <div className="flex items-center gap-3">
          <button className="rounded-full border border-red-500 px-4 py-1.5 text-sm text-red-600 hover:bg-red-50">Login</button>
          <button className="hidden rounded-full bg-red-600 px-4 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-red-700 sm:inline-block">Join as Partner</button>
        </div>
      </div>
    </header>
  );
};

const Hero = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid items-center gap-10 md:grid-cols-2">
        {/* Left copy */}
        <div>
          <h1 className="text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
            Building the Future of <span className="text-red-600">EdTech</span>
            <br /> Partnerships
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600">
            SAP Leader, Coach & Speaker connecting innovative brands with growth opportunities. Join our ecosystem of forward‑thinking companies.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button className="rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-red-700">Join as Partner</button>
            <button className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Learn More</button>
          </div>
          <dl className="mt-10 grid w-full grid-cols-3 gap-6 sm:max-w-md">
            <div>
              <dt className="text-2xl font-bold text-slate-900">50+</dt>
              <dd className="text-xs text-slate-500">Partner Companies</dd>
            </div>
            <div>
              <dt className="text-2xl font-bold text-slate-900">10K+</dt>
              <dd className="text-xs text-slate-500">Leads Generated</dd>
            </div>
            <div>
              <dt className="text-2xl font-bold text-slate-900">95%</dt>
              <dd className="text-xs text-slate-500">Success Rate</dd>
            </div>
          </dl>
        </div>

        {/* Right visual */}
        <div className="relative mx-auto flex h-80 w-80 items-center justify-center rounded-full bg-white shadow-sm ring-8 ring-red-600 md:h-[22rem] md:w-[22rem]">
          <img
            className="h-[92%] w-[92%] rounded-full object-cover"
            src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=1000&auto=format&fit=crop"
            alt="Partner headshot"
          />
          <span className="absolute -right-3 top-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white shadow ring-2 ring-red-600">🏅</span>
        </div>
      </div>
    </section>
  );
};

const Partners = () => {
  const items = [
    { name: 'TechCorp', bg: 'bg-slate-900', text: 'text-white' },
    { name: 'EduPlatform', bg: 'bg-emerald-900', text: 'text-emerald-100' },
    { name: 'LearnSolutions', bg: 'bg-orange-900', text: 'text-orange-100' },
    { name: 'InnovateLab', bg: 'bg-indigo-900', text: 'text-indigo-100' },
  ];
  return (
    <section id="partners" className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">Trusted Partners</h2>
          <p className="mt-2 text-slate-600">Leading companies that trust our platform</p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div key={item.name} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
              <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-xl ${item.bg} ${item.text}`}>★</div>
              <p className="text-center text-sm font-semibold text-slate-800">{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const cards = [
    {
      quote:
        'The partnership with BrandVentures transformed our lead generation. We saw a 300% increase in qualified prospects within the first quarter.',
      name: 'Sarah Chen',
      title: 'CEO, EduTech Solutions',
      avatar:
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop',
    },
    {
      quote:
        'Outstanding platform and support. The strategic guidance and network access have been invaluable for our growth trajectory.',
      name: 'Michael Rodriguez',
      title: 'Founder, SkillBoost',
      avatar:
        'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?q=80&w=200&auto=format&fit=crop',
    },
  ];

  return (
    <section className="bg-slate-50 pb-24 pt-6">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {cards.map((c) => (
          <figure key={c.name} className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-slate-100">
            <blockquote className="text-slate-700">“{c.quote}”</blockquote>
            <figcaption className="mt-6 flex items-center gap-4">
              <img className="h-10 w-10 rounded-full object-cover" src={c.avatar} alt={c.name} />
              <div>
                <p className="text-sm font-semibold text-slate-900">{c.name}</p>
                <p className="text-xs text-slate-500">{c.title}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

const HelpButton = () => (
  <button
    type="button"
    aria-label="Help"
    className="fixed bottom-6 right-6 inline-flex h-10 w-10 items-center justify-center rounded-full bg-indigo-700 text-white shadow-lg hover:bg-indigo-800"
  >
    ?
  </button>
);

const BrandVentures = () => {
  return (
    <div className="bg-white">
      <Header />
      <Hero />
      <Partners />
      <Testimonials />
      <HelpButton />
    </div>
  );
};

export default BrandVentures;
