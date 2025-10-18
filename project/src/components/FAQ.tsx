import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const faqs = [
    {
      question: 'Cât durează un serviciu complet de detailing?',
      answer: 'Durata depinde de pachetul ales și starea vehiculului. Un pachet Basic durează aproximativ 1-2 ore, pachetul Premium 2-3 ore, iar pachetul Ultimate poate dura 4-5 ore. Suntem meticuși și nu grăbim procesul pentru a asigura cele mai bune rezultate.'
    },
    {
      question: 'Oferim servicii mobile în toată București?',
      answer: 'Da! Ne deplasăm în București, Ilfov și împrejurimi. Venim direct la tine acasă, la birou sau orice altă locație convenabilă. Nu mai trebuie să pierzi timpul la cozi la spălătorii auto clasice.'
    },
    {
      question: 'Ce include pachetul de ceramic coating?',
      answer: 'Pachetul de ceramic coating include curățare completă exterioară, decontaminare caroserie, polish pentru îndepărtarea zgârieturilor ușoare, aplicare strat ceramic profesional și protecție de lungă durată. Protecția durează între 2-5 ani în funcție de întreținere și oferă protecție împotriva razelor UV, apei, murdăriei și zgârieturilor minore.'
    },
    {
      question: 'Puteți îndepărta zgârieturile de pe mașină?',
      answer: 'Depinde de adâncimea zgârieturilor. Zgârieturile superficiale și swirl marks pot fi îndepărtate prin polish profesional. Pentru zgârieturile mai adânci care pătrund în primer sau metal, este nevoie de vopsire profesională. Evaluăm fiecare caz și oferim recomandări oneste.'
    },
    {
      question: 'Cât de des ar trebui să fac detailing la mașină?',
      answer: 'Recomandăm un detailing exterior complet la fiecare 2-3 luni și unul interior la fiecare 3-4 luni, în funcție de utilizare. Pentru mașinile expuse zilnic la trafic intens sau parcare în aer liber, un detailing mai frecvent ajută la menținerea aspectului și protecția investiției tale.'
    },
    {
      question: 'Ce produse folosiți pentru serviciile de detailing?',
      answer: 'Folosim exclusiv produse profesionale premium de la branduri internaționale recunoscute în industrie. Toate produsele sunt eco-friendly, sigure pentru caroserie, plastic, piele și alte suprafețe delicate. Nu folosim produse agresive sau substanțe chimice dăunătoare.'
    },
    {
      question: 'Este nevoie să fiu prezent în timpul serviciului?',
      answer: 'Nu este obligatoriu să fii prezent pe toată durata serviciului. Mulți clienți preferă să își vadă de treburi în timp ce noi lucrăm. Este suficient să fim de acord asupra locației, să ne oferi acces la vehicul și apă (dacă este cazul), iar la final te contactăm pentru a vedea rezultatul.'
    },
    {
      question: 'Oferiți garanție pentru serviciile prestate?',
      answer: 'Da! Oferim garanție de satisfacție 100%. Dacă nu ești mulțumit de rezultat, revenim și corectăm orice problemă gratuit. Calitatea serviciilor noastre și satisfacția clientului sunt prioritățile noastre principale.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-zinc-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Întrebări <span className="text-[#C9A961]">Frecvente</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Răspunsuri la cele mai comune întrebări despre serviciile noastre
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-black border border-[#C9A961]/20 rounded-lg overflow-hidden hover:border-[#C9A961]/50 transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <h3 className="text-lg font-semibold text-white pr-4">
                  {faq.question}
                </h3>
                <ChevronDown
                  className={`w-6 h-6 text-[#C9A961] flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-6">
                  <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-400 mb-4">Mai ai întrebări?</p>
          <button
            onClick={() => scrollToSection('contact')}
            className="text-[#C9A961] font-semibold hover:text-[#B89951] transition-colors duration-200 inline-flex items-center text-lg"
          >
            Contactează-ne
            <span className="ml-2">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
