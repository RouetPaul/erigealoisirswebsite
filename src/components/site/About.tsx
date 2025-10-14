export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="py-20 bg-white relative overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'url(https://cdn.webindiz.fr/4ca51e4f-43a9-4162-bdaa-5a0da7389ee3%20Large.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="container-site">
        <h2 id="about-title" className="text-2xl font-bold text-[#60617E]">
          Qui sommes-nous
        </h2>
        <div className="mt-6 grid gap-8 lg:grid-cols-2 items-start">
          <p className="text-gray-800 max-w-prose">
            Le <b>Groupe Erigea Loisirs</b> est un acteur <b>innovant</b> et aujourd’hui{' '}
            <b>majeur du loisir indoor urbain</b>, à la croisée entre <b>divertissement familial</b>
            , <b>loisirs digitaux</b> et <b>expériences immersives</b>.
            <br />
            <br />
            Créé en <b>2017</b>, il regroupe aujourd’hui <b>12 centres</b> en <b>Île-de-France</b>,
            avec plus de <b>1,7 million de visiteurs</b> et une{' '}
            <b>dynamique de croissance exceptionnelle (+400 % entre 2024 et 2025)</b>.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              // Smile World
              'https://cdn.webindiz.fr/1fa2744a-edb2-447a-b6ef-c4a11a46cf32.png',
              // Laser World
              'https://cdn.webindiz.fr/logo_laserworld_white%20(1).png',
              // Padel World
              'https://cdn.webindiz.fr/43d87af3-021e-4b0e-ab58-a779e5d2f33a.png',
              // Climb World
              'https://cdn.webindiz.fr/aa185b85-eda0-45ed-9ef3-90aa2e10ed7a.png',
            ].map((src) => (
              <div key={src} className="relative aspect-[3/2] bg-white rounded-md overflow-hidden">
                <img
                  src={src}
                  alt="Logo partenaire"
                  className="h-full w-full object-contain saturate-0 grayscale"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
