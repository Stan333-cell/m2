import { Award, Leaf, ThumbsUp, Eye, MapPin } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: <Award className="w-10 h-10" />,
      title: 'Detaliști Certificați',
      description: 'Echipă profesionistă cu experiență vastă și certificări în detailing auto premium'
    },
    {
      icon: <Leaf className="w-10 h-10" />,
      title: 'Produse Premium Eco-Friendly',
      description: 'Folosim doar cele mai bune produse profesionale, sigure pentru mașina ta și mediu'
    },
    {
      icon: <ThumbsUp className="w-10 h-10" />,
      title: 'Garanție Satisfacție 100%',
      description: 'Calitatea serviciilor noastre este garantată. Clientul nostru este prioritatea noastră'
    },
    {
      icon: <Eye className="w-10 h-10" />,
      title: 'Atenție la Fiecare Detaliu',
      description: 'Fiecare centimetru contează. Tratăm mașina ta cu maximă atenție și profesionalism'
    },
    {
      icon: <MapPin className="w-10 h-10" />,
      title: 'Serviciu Mobile Direct la Tine',
      description: 'Ne deplasăm în București, Ilfov și împrejurimi. Economisești timp și energie'
    }
  ];

  return (
    <section className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            De Ce Să Alegi <span className="text-[#C9A961]">MF Mobile Detailing?</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Ne diferențiem prin profesionalism, dedicare și rezultate excepționale
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-black/50 p-8 rounded-lg border border-[#C9A961]/20 hover:border-[#C9A961] transition-all duration-300 hover:transform hover:-translate-y-2"
            >
              <div className="text-[#C9A961] mb-4">
                {reason.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{reason.title}</h3>
              <p className="text-gray-400 leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-[#C9A961]/10 to-[#C9A961]/5 border border-[#C9A961]/20 rounded-lg p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            NU Mai Pierzi Timpul, NU Te Deplasezi
          </h3>
          <p className="text-gray-300 text-xl mb-6 max-w-3xl mx-auto">
            Totul din confortul personal. Ne deplasăm noi la tine și readucem strălucirea mașinii tale.
          </p>
          <p className="text-[#C9A961] text-2xl font-bold">
            Mașina ta merită tot ce este mai bun!
          </p>
        </div>
      </div>
    </section>
  );
}
