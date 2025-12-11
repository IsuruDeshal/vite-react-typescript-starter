import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: "Why choose codenexis.dev as your web developer in Sri Lanka?",
      answer: "codenexis.dev is Sri Lanka's leading web development company with 5+ years of experience, 150+ completed projects, and 98% client satisfaction. We specialize in modern technologies like React, Node.js, MongoDB, Firebase, and WordPress. Our team delivers fast, responsive, and SEO-optimized websites with 24/7 technical support and 1 year free maintenance."
    },
    {
      question: "What web development services do you offer in Sri Lanka?",
      answer: "We offer comprehensive web development services including corporate website design, e-commerce platforms, LMS systems, portfolio websites, restaurant/salon websites, WordPress development, custom web applications, mobile-responsive designs, SEO optimization, and ongoing maintenance. All our websites are built with the latest technologies and best practices."
    },
    {
      question: "How much does it cost to build a website in Sri Lanka?",
      answer: "Our website packages start from LKR 62,500 for basic websites and go up to LKR 375,000 for premium e-commerce and LMS platforms. All packages include 1 year free maintenance, 24/7 technical support, SEO setup, and mobile-responsive design. We offer custom quotes based on your specific requirements."
    },
    {
      question: "How long does it take to build a website?",
      answer: "Depending on complexity, our delivery time ranges from 5 days for basic websites to 15-25 days for advanced e-commerce or LMS platforms. We follow agile development methodology and keep you updated throughout the process. Premium packages include unlimited design revisions and custom 3D animations."
    },
    {
      question: "Do you provide SEO services for websites in Sri Lanka?",
      answer: "Yes! All our websites come with foundational SEO setup including schema markup, sitemap, robots.txt, and meta tags. Our advanced packages include core web vitals optimization, local SEO for Sri Lankan businesses, keyword research for Sinhala/English markets, and ongoing SEO retainer services with monthly ranking reports."
    },
    {
      question: "What technologies do you use for web development?",
      answer: "We use cutting-edge technologies including HTML5, CSS3, React for frontend, Node.js for backend, MongoDB and Firebase for databases, and WordPress for CMS solutions. All our websites are built with clean, maintainable code following industry best practices and are optimized for speed and performance."
    },
    {
      question: "Do you provide website maintenance and support?",
      answer: "Absolutely! Every package includes 1 year of FREE maintenance covering security updates, minor edits, and 24/7 technical support. We also offer extended maintenance plans including weekly/monthly checks, content updates, backup services, and priority emergency fixes. Our support team is available via WhatsApp, email, and phone."
    },
    {
      question: "Can you help with e-commerce websites in Sri Lanka?",
      answer: "Yes! We specialize in building e-commerce websites using WooCommerce and custom solutions. Our e-commerce packages include payment gateway integration, inventory management, order tracking, customer accounts, and mobile commerce optimization. Prices start from LKR 87,500 for online stores with full e-commerce functionality."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative bg-black py-16 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-purple-900/[0.03] rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-cyan-900/[0.03] rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.1] backdrop-blur-sm mb-6">
            <span className="text-sm text-cyan-400 font-medium uppercase tracking-wider">FAQ</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Frequently Asked{' '}
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-lg text-gray-400">
            Everything you need to know about our web development services in Sri Lanka
          </p>
        </div>

        {/* FAQ Items */}
        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="group relative rounded-2xl backdrop-blur-xl bg-white/[0.03] border border-white/[0.1] hover:border-white/[0.15] transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 text-left flex items-start justify-between gap-4"
              >
                <h3 className="text-lg font-semibold text-white pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0 mt-1">
                  {openIndex === index ? (
                    <Minus className="w-5 h-5 text-cyan-400" />
                  ) : (
                    <Plus className="w-5 h-5 text-gray-400 group-hover:text-purple-400 transition-colors" />
                  )}
                </div>
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6">
                  <div className="pt-2 border-t border-white/[0.08]">
                    <p className="text-gray-400 leading-relaxed mt-4">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-500 text-sm mb-4">Still have questions?</p>
          <a
            href="https://wa.me/94767794217"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex px-8 py-3 rounded-xl bg-gradient-to-r from-green-600 to-green-500 text-white font-semibold hover:shadow-lg hover:shadow-green-500/30 hover:scale-105 transition-all duration-300"
          >
            Contact Us on WhatsApp
          </a>
        </div>
      </div>

      {/* Structured Data for FAQ */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.answer
            }
          }))
        })}
      </script>
    </section>
  );
}

