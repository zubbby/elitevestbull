import { TRADING_PARTNERS } from '../content/partners.js';

export function PartnersGrid() {
  return (
    <section className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Our Trading Partners</h2>
          <p className="text-lg text-gray-600">
            Integrated with leading global trading platforms and brokers
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {TRADING_PARTNERS.map((partner) => (
            <a
              key={partner.name}
              href={partner.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center p-6 bg-white border border-gray-200 rounded-lg hover:shadow-xl hover:border-blue-400 transition-all duration-300 group"
              title={`${partner.name} - ${partner.type}`}
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="h-16 object-contain mb-3 group-hover:scale-110 transition-transform"
              />
              <h3 className="text-sm font-semibold text-gray-900 text-center">
                {partner.name}
              </h3>
              <p className="text-xs text-gray-500 text-center mt-1">
                {partner.type}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
