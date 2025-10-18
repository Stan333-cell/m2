import { Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Alexandru Popescu',
      location: 'București',
      rating: 5,
      text: 'Servicii excepționale! Au venit la birou și au făcut mașina să arate ca nouă. Atenția la detalii este impresionantă. Recomand cu încredere!',
      date: 'Martie 2024'
    },
    {
      name: 'Maria Ionescu',
      location: 'Ilfov',
      rating: 5,
      text: 'Cea mai bună experiență de detailing pe care am avut-o. Produsele folosite sunt premium și se vede diferența. Profesioniști adevărați!',
      date: 'Februarie 2024'
    },
    {
      name: 'Andrei Dumitrescu',
      location: 'București',
      rating: 5,
      text: 'M-am săturat de cozile de la spălătoriile clasice. MF Mobile Detailing a fost soluția perfectă - vin la tine acasă și fac o treabă impecabilă!',
      date: 'Martie 2024'
    },
    {
      name: 'Elena Georgescu',
      location: 'Pipera',
      rating: 5,
      text: 'Interiorul mașinii mele arată absolut fantastic după tratamentul de piele. Simt că am mașină nouă. Mulțumesc echipei MF!',
      date: 'Ianuarie 2024'
    },
    {
      name: 'Cristian Munteanu',
      location: 'Voluntari',
      rating: 5,
      text: 'Prețuri corecte, servicii de top și oameni dedicați. Au curățat mașina în detaliu și au fost foarte profesioniști. Revin sigur!',
      date: 'Februarie 2024'
    },
    {
      name: 'Diana Radu',
      location: 'București',
      rating: 5,
      text: 'Recomand cu mare drag! Rapiditate, profesionalism și rezultate care depășesc așteptările. Cea mai curată a fost mașina după serviciile lor.',
      date: 'Martie 2024'
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Ce Spun <span className="text-[#C9A961]">Clienții Noștri</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Feedback real de la clienți mulțumiți din București și împrejurimi
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-zinc-950 p-8 rounded-lg border border-[#C9A961]/20 hover:border-[#C9A961] transition-all duration-300 hover:transform hover:-translate-y-2"
            >
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-[#C9A961] fill-current" />
                ))}
              </div>

              <p className="text-gray-300 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              <div className="flex items-center justify-between pt-6 border-t border-[#C9A961]/10">
                <div>
                  <h4 className="text-white font-bold">{testimonial.name}</h4>
                  <p className="text-gray-500 text-sm">{testimonial.location}</p>
                </div>
                <span className="text-gray-600 text-xs">{testimonial.date}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-[#C9A961] hover:text-[#B89951] font-semibold transition-colors duration-200"
          >
            Vezi mai multe recenzii pe Google
            <span className="ml-2">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
