import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Badge } from './ui/badge';
import { 
  Clock, 
  TrendingUp, 
  AlertCircle, 
  DollarSign, 
  Users, 
  Megaphone, 
  Settings, 
  Play, 
  MessageCircle,
  ArrowRight,
  CheckCircle,
  Star,
  Shield,
  Zap,
  Target,
  BarChart3
} from 'lucide-react';
import { mockData } from '../mock';

const LandingPage = () => {
  const [roiData, setRoiData] = useState({
    employees: '',
    hours: '',
    hourlyRate: ''
  });
  const [calculatedSavings, setCalculatedSavings] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);

  const iconComponents = {
    Clock, TrendingUp, AlertCircle, DollarSign, Users, Megaphone, Settings
  };

  const calculateROI = () => {
    const { employees, hours, hourlyRate } = roiData;
    if (employees && hours && hourlyRate) {
      const weeklyManualCost = employees * hours * hourlyRate;
      const automationSavings = weeklyManualCost * 0.7; // Assume 70% time savings
      const annualSavings = automationSavings * 52;
      setCalculatedSavings(Math.round(annualSavings));
    }
  };

  const CompanyLogo = ({ company }) => (
    <div className="flex items-center justify-center p-4 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center mr-3">
        <span className="text-sm font-bold text-gray-600">{company.logo}</span>
      </div>
      <span className="text-sm font-medium text-gray-700">{company.name}</span>
    </div>
  );

  const ProblemCard = ({ problem }) => {
    const IconComponent = iconComponents[problem.icon];
    return (
      <Card className="h-full hover:shadow-lg transition-all duration-300 border-l-4 border-l-teal-500">
        <CardHeader>
          <div className="w-12 h-12 bg-teal-50 rounded-lg flex items-center justify-center mb-4">
            <IconComponent className="w-6 h-6 text-teal-600" />
          </div>
          <CardTitle className="text-lg font-semibold text-gray-900">{problem.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 leading-relaxed">{problem.description}</p>
        </CardContent>
      </Card>
    );
  };

  const ServiceCard = ({ service }) => {
    const IconComponent = iconComponents[service.icon];
    return (
      <Card className="h-full hover:shadow-xl transition-all duration-300 group cursor-pointer">
        <CardHeader>
          <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-teal-50 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <IconComponent className="w-8 h-8 text-blue-600" />
          </div>
          <CardTitle className="text-xl font-bold text-gray-900">{service.title}</CardTitle>
          <p className="text-gray-600">{service.description}</p>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {service.features.map((feature, index) => (
              <li key={index} className="flex items-center text-sm text-gray-600">
                <CheckCircle className="w-4 h-4 text-teal-500 mr-2 flex-shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    );
  };

  const TestimonialCard = ({ testimonial }) => (
    <Card className="h-full bg-gradient-to-br from-white to-gray-50 hover:shadow-xl transition-all duration-300">
      <CardHeader>
        <div className="flex items-center mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-teal-100 rounded-full flex items-center justify-center mr-4">
            <span className="text-sm font-bold text-blue-600">{testimonial.logo}</span>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
            <p className="text-sm text-gray-600">{testimonial.role}</p>
          </div>
        </div>
        <div className="flex mb-3">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          ))}
        </div>
      </CardHeader>
      <CardContent>
        <blockquote className="text-gray-700 italic mb-6">"{testimonial.quote}"</blockquote>
        <div className="grid grid-cols-1 gap-3">
          <Badge variant="secondary" className="justify-center py-2 bg-teal-50 text-teal-700 border-teal-200">
            {testimonial.metrics.savings}
          </Badge>
          <Badge variant="secondary" className="justify-center py-2 bg-blue-50 text-blue-700 border-blue-200">
            {testimonial.metrics.time}
          </Badge>
          <Badge variant="secondary" className="justify-center py-2 bg-green-50 text-green-700 border-green-200">
            {testimonial.metrics.accuracy}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100 bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-teal-500 rounded-lg flex items-center justify-center mr-3">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-900">Nexus Automate</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#solutions" className="text-gray-600 hover:text-gray-900 transition-colors">Çözümler</a>
              <a href="#testimonials" className="text-gray-600 hover:text-gray-900 transition-colors">Başarı Hikayeleri</a>
              <a href="#roi" className="text-gray-600 hover:text-gray-900 transition-colors">ROI Hesaplayıcı</a>
              <a href="#faq" className="text-gray-600 hover:text-gray-900 transition-colors">SSS</a>
            </nav>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" className="hidden sm:inline-flex">Giriş Yap</Button>
              <Button className="bg-teal-600 hover:bg-teal-700">Başlayın</Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-6 bg-teal-50 text-teal-700 border-teal-200 hover:bg-teal-100">
                <Zap className="w-3 h-3 mr-1" />
                500+ İşletmenin Güveni
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Büyümeye Odaklanın, Tekrarlayan İşlerle Uğraşmayın
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Finans, İK ve pazarlama süreçlerinizi otomatikleştirerek verimliliğinizi %40'a kadar artırın. 
                Akıllı otomasyon ile iş operasyonlarınızı dönüştürün.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button size="lg" className="bg-teal-600 hover:bg-teal-700 text-lg px-8 py-4">
                  <Play className="w-5 h-5 mr-2" />
                  Ücretsiz Demo Keşfedin
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8 py-4 border-2 border-gray-300 hover:border-gray-400">
                  Fiyat Teklifi Alın
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <Shield className="w-4 h-4 mr-2" />
                Kurumsal düzeyde güvenlik • Kurulum ücreti yok • 30 günlük ücretsiz deneme
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8 relative z-10">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <span className="text-sm text-gray-600">Manuel Görev İşleme</span>
                    <span className="text-red-600 font-semibold">8 saat</span>
                  </div>
                  <div className="flex items-center justify-center py-2">
                    <ArrowRight className="w-6 h-6 text-teal-600" />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-teal-50 rounded-lg">
                    <span className="text-sm text-gray-600">Otomatik İşleme</span>
                    <span className="text-teal-600 font-semibold">45 dakika</span>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <span className="text-2xl font-bold text-teal-600">%85 Zaman Tasarrufu</span>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-teal-200 rounded-full opacity-20"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-200 rounded-full opacity-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Güvenilen Markalar</h2>
            <p className="text-gray-600">Sektör lideri şirketler otomasyon çözümlerimize güveniyor</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {mockData.trustedByCompanies.map((company, index) => (
              <CompanyLogo key={index} company={company} />
            ))}
          </div>
        </div>
      </section>

      {/* Problems & Solutions */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Nasıl Çalışır?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Yaygın iş zorluklarını tespit ediyor ve verimsizlikleri ortadan kaldırıp büyümeyi 
              destekleyen akıllı otomasyon çözümleri sunuyoruz.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {mockData.problems.map((problem, index) => (
              <ProblemCard key={index} problem={problem} />
            ))}
          </div>
        </div>
      </section>

      {/* Demo Video Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Otomasyonu Eylemde Görün</h2>
            <p className="text-xl text-gray-600">Platformumuzun karmaşık iş akışlarını basit, otomatik süreçlere nasıl dönüştürdüğünü izleyin</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="relative bg-gradient-to-br from-gray-900 to-gray-700 rounded-2xl overflow-hidden shadow-2xl cursor-pointer group">
              <div className="aspect-video flex items-center justify-center">
                <div className="absolute inset-0 bg-black bg-opacity-40"></div>
                <div className="relative z-10 text-center">
                  <div className="w-20 h-20 bg-white bg-opacity-20 backdrop-blur-sm rounded-full flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 text-white ml-1" />
                  </div>
                  <h3 className="text-white text-xl font-semibold mb-2">2 Dakikalık Demo</h3>
                  <p className="text-gray-200">İş süreçlerinizi nasıl otomatikleştirdiğimizi görün</p>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-teal-600/20"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Automation Services */}
      <section id="solutions" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Otomasyon Çözümlerimiz</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tüm iş departmanlarınızda kapsamlı otomasyon, 
              verimliliği maksimize etmek ve manuel çalışmayı minimize etmek için tasarlandı.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {mockData.automationServices.map((service, index) => (
              <ServiceCard key={index} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Başarı Hikayeleri ve Ölçülebilir Sonuçlar</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Otomasyon çözümlerimizle olağanüstü sonuçlar elde eden gerçek işletmeler
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {mockData.testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* ROI Calculator */}
      <section id="roi" className="py-20 bg-gradient-to-br from-blue-50 to-teal-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">ROI Hesaplayıcı</h2>
            <p className="text-xl text-gray-600">
              Otomasyon ile potansiyel tasarruflarınızı hesaplayın
            </p>
          </div>
          <Card className="p-8 shadow-xl">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Görevdeki Çalışan Sayısı
                  </label>
                  <input
                    type="number"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="örn. 5"
                    value={roiData.employees}
                    onChange={(e) => setRoiData({...roiData, employees: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Haftalık Harcanan Saat
                  </label>
                  <input
                    type="number"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="örn. 20"
                    value={roiData.hours}
                    onChange={(e) => setRoiData({...roiData, hours: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ortalama Saatlik Ücret (₺)
                  </label>
                  <input
                    type="number"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    placeholder="örn. 250"
                    value={roiData.hourlyRate}
                    onChange={(e) => setRoiData({...roiData, hourlyRate: e.target.value})}
                  />
                </div>
                <Button 
                  onClick={calculateROI}
                  className="w-full bg-teal-600 hover:bg-teal-700 py-3"
                  size="lg"
                >
                  <BarChart3 className="w-5 h-5 mr-2" />
                  Tasarruf Hesapla
                </Button>
              </div>
              <div className="flex items-center justify-center">
                {calculatedSavings ? (
                  <div className="text-center p-8 bg-gradient-to-br from-teal-50 to-green-50 rounded-xl border-2 border-teal-200">
                    <Target className="w-12 h-12 text-teal-600 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Potansiyel Yıllık Tasarruf</h3>
                    <p className="text-4xl font-bold text-teal-600 mb-2">₺{calculatedSavings.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">%70 otomasyon verimliliğine dayalı</p>
                  </div>
                ) : (
                  <div className="text-center text-gray-500">
                    <BarChart3 className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p>Potansiyel tasarruflarınızı görmek için detayları doldurun</p>
                  </div>
                )}
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Everything you need to know about our automation solutions</p>
          </div>
          <Accordion type="single" collapsible className="space-y-4">
            {mockData.faqData.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border border-gray-200 rounded-lg px-6">
                <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-teal-600">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of companies that have already automated their way to success. 
            Start your free demo today and see the difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-4">
              <Play className="w-5 h-5 mr-2" />
              Start Free Demo
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-4">
              Get Expert Consultation
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-teal-500 rounded-lg flex items-center justify-center mr-3">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold">Nexus Automate</span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                Empowering businesses with intelligent automation solutions that drive growth, 
                efficiency, and success in the digital age.
              </p>
              <div className="flex items-center text-sm text-gray-400">
                <Shield className="w-4 h-4 mr-2" />
                SOC 2 Compliant • End-to-end Encryption
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Solutions</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Finance Automation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">HR & Onboarding</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Marketing & Sales</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Operations</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Nexus Automate. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* AI Chatbot */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className={`mb-4 transition-all duration-300 ${chatOpen ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-2 pointer-events-none'}`}>
          <Card className="w-80 shadow-xl">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center mr-2">
                    <MessageCircle className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-semibold text-sm">Nexus Assistant</span>
                </div>
                <button onClick={() => setChatOpen(false)} className="text-gray-400 hover:text-gray-600">
                  ×
                </button>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="bg-gray-50 rounded-lg p-3 mb-3">
                <p className="text-sm text-gray-700">Hi! How can we help you automate your business today?</p>
              </div>
              <input 
                type="text" 
                placeholder="Type your message..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </CardContent>
          </Card>
        </div>
        <Button
          onClick={() => setChatOpen(!chatOpen)}
          className="w-14 h-14 rounded-full bg-teal-600 hover:bg-teal-700 shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
};

export default LandingPage;