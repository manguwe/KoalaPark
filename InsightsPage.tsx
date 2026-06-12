import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Thermometer,
  ChefHat,
  BookOpen,
  ArrowRight,
  AlertTriangle,
  CheckCircle,
  Clock,
  Flame,
} from 'lucide-react';

type MeatCategory = 'beef' | 'lamb' | 'pork' | 'chicken';

interface TempLevel {
  label: string;
  temp: string;
  color: string;
  bgColor: string;
  description: string;
}

const InsightsPage = () => {
  const [activeMeat, setActiveMeat] = useState<MeatCategory>('beef');

  const tempData: Record<MeatCategory, TempLevel[]> = {
    beef: [
      { label: 'Rare', temp: '45°C – 50°C', color: 'text-red-700', bgColor: 'bg-red-50 border-red-200', description: 'Cool red center, very soft and juicy' },
      { label: 'Medium-Rare', temp: '50°C – 55°C', color: 'text-rose-700', bgColor: 'bg-rose-50 border-rose-200', description: 'Warm red center, tender and flavorful — the chef\'s preference' },
      { label: 'Medium', temp: '55°C – 60°C', color: 'text-orange-700', bgColor: 'bg-orange-50 border-orange-200', description: 'Pink center, slight firmness, juicy' },
      { label: 'Medium-Well', temp: '65°C – 70°C', color: 'text-amber-700', bgColor: 'bg-amber-50 border-amber-200', description: 'Slightly pink center, mostly firm' },
      { label: 'Well Done', temp: '70°C +', color: 'text-gray-700', bgColor: 'bg-gray-50 border-gray-200', description: 'No pink, fully cooked through' },
    ],
    lamb: [
      { label: 'Rare', temp: '60°C', color: 'text-red-700', bgColor: 'bg-red-50 border-red-200', description: 'Slightly pink center, soft texture' },
      { label: 'Medium-Rare', temp: '60°C – 65°C', color: 'text-rose-700', bgColor: 'bg-rose-50 border-rose-200', description: 'Warm pink center, optimal flavor' },
      { label: 'Medium', temp: '70°C', color: 'text-orange-700', bgColor: 'bg-orange-50 border-orange-200', description: 'Barely pink center, firm' },
      { label: 'Well Done', temp: '75°C +', color: 'text-gray-700', bgColor: 'bg-gray-50 border-gray-200', description: 'No pink, fully cooked' },
    ],
    pork: [
      { label: 'General Pork', temp: '63°C', color: 'text-rose-700', bgColor: 'bg-rose-50 border-rose-200', description: 'Safe internal temperature for pork cuts, allow to rest before serving' },
      { label: 'Christmas Ham', temp: '60°C – 63°C', color: 'text-amber-700', bgColor: 'bg-amber-50 border-amber-200', description: 'Pre-cooked ham: heat to 60°C. Raw ham: cook to 63°C minimum' },
    ],
    chicken: [
      { label: 'Fully Cooked', temp: '75°C – 80°C', color: 'text-orange-700', bgColor: 'bg-orange-50 border-orange-200', description: 'Always cook chicken through completely. No pink, clear juices' },
    ],
  };

  const meatTabs: { id: MeatCategory; label: string; emoji: string }[] = [
    { id: 'beef', label: 'Beef', emoji: '🥩' },
    { id: 'lamb', label: 'Lamb', emoji: '🍖' },
    { id: 'pork', label: 'Pork', emoji: '🥓' },
    { id: 'chicken', label: 'Chicken', emoji: '🍗' },
  ];

  const hamRecipeSteps = [
    { step: 1, title: 'Prepare the Ham', detail: 'Remove ham from refrigerator 1 hour before cooking to bring to room temperature. Score the skin in a diamond pattern with a sharp knife.' },
    { step: 2, title: 'Preheat Oven', detail: 'Preheat your oven to 190°C (375°F / Gas Mark 5). Place the ham in a roasting pan with a rack.' },
    { step: 3, title: 'Apply Glaze', detail: 'Mix honey, brown sugar, Dijon mustard, and a pinch of cloves. Apply generously over the scored surface.' },
    { step: 4, title: 'Roast', detail: 'Cook for 15 minutes per 500g (approximately 1 hour 30 minutes for a 3kg ham), or until the internal temperature reaches 63°C for raw ham, 60°C for pre-cooked.' },
    { step: 5, title: 'Rest & Serve', detail: 'Rest under foil for 20 minutes before carving. This allows the juices to redistribute throughout the meat.' },
  ];

  const cookingTips = [
    {
      icon: Thermometer,
      title: 'Use a Quality Thermometer',
      tip: 'Whether analogue or digital, a reputable thermometer is essential. Always insert away from the bone, in the thickest part of the meat.',
    },
    {
      icon: Clock,
      title: 'Always Rest Your Meat',
      tip: 'Once you reach your target temperature, remove the meat from heat and rest it, covered loosely with foil. Meat continues to cook and juices redistribute.',
    },
    {
      icon: AlertTriangle,
      title: 'Aim Slightly Underdone',
      tip: 'It\'s better to undershoot slightly—you can always return meat to heat. Overcooked meat cannot be saved. Target 2–3°C below your desired final temperature.',
    },
    {
      icon: Flame,
      title: 'Carry-Over Cooking',
      tip: 'Meat carries on cooking for a short time after being removed from heat. Factor in an additional 3–5°C rise during resting when checking your readings.',
    },
  ];

  const articles = [
    {
      category: 'Storage',
      title: 'How to Store Fresh Meat Properly',
      summary: 'Correct storage extends shelf life and maintains quality. Learn the ideal temperatures and containers for different cuts.',
      readTime: '3 min read',
      image: 'https://images.pexels.com/photos/2313686/pexels-photo-2313686.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      category: 'Cooking',
      title: 'The Secret to a Perfect Steak',
      summary: 'From selecting the right cut to achieving the perfect sear, our master butchers share their secrets for steakhouse-quality results at home.',
      readTime: '5 min read',
      image: 'https://images.pexels.com/photos/1152241/pexels-photo-1152241.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      category: 'Nutrition',
      title: 'Beef & Nutrition: What You Need to Know',
      summary: 'Understanding the nutritional profile of different beef cuts helps you make informed choices for a balanced diet.',
      readTime: '4 min read',
      image: 'https://images.pexels.com/photos/265393/pexels-photo-265393.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      category: 'Seasonal',
      title: 'Braai Season: Best Cuts for the Grill',
      summary: 'Not all cuts are created equal on the grill. We break down the best options for your next braai.',
      readTime: '4 min read',
      image: 'https://images.pexels.com/photos/1601145/pexels-photo-1601145.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative py-24 md:py-32 bg-brand-800">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.pexels.com/photos/1152241/pexels-photo-1152241.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Cooking guides"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-brand-700/60 backdrop-blur-sm text-white rounded-full text-sm font-medium mb-6">
              <BookOpen className="w-4 h-4" />
              Educational Resources
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Insights & Resources
            </h1>
            <p className="text-xl text-brand-200 leading-relaxed">
              Expert guides on cooking temperatures, recipes, and meat knowledge
              from the team at Koala Park Butchery & Abattoir.
            </p>
          </div>
        </div>
      </section>

      {/* Temperature Guide */}
      <section className="py-20 bg-cream-50" id="temperature-guide">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-brand-100 rounded-2xl mb-4">
              <Thermometer className="w-7 h-7 text-brand-700" />
            </div>
            <span className="text-brand-600 font-semibold tracking-wide uppercase text-sm block mb-2">
              Food Safety
            </span>
            <h2 className="section-title mb-4">Cooking Temperature Guide</h2>
            <p className="section-subtitle">
              Cooking meat to the correct internal temperature ensures bacteria growth stops
              and your food is safe and delicious.
            </p>
          </div>

          {/* Meat Selector */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {meatTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveMeat(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeMeat === tab.id
                    ? 'bg-brand-700 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 shadow hover:shadow-md hover:-translate-y-0.5'
                }`}
              >
                <span>{tab.emoji}</span>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Temperature Cards */}
          <div className="max-w-3xl mx-auto">
            <div className="grid gap-3">
              {tempData[activeMeat].map((level, index) => (
                <div
                  key={level.label}
                  className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-200 animate-fade-in ${level.bgColor}`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="w-24 shrink-0 text-right">
                    <span className={`font-heading font-bold text-lg ${level.color}`}>
                      {level.temp}
                    </span>
                  </div>
                  <div className="w-px h-10 bg-gray-200 shrink-0" />
                  <div className="flex-1">
                    <span className={`font-semibold ${level.color}`}>{level.label}</span>
                    <p className="text-gray-600 text-sm">{level.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-amber-800 text-sm">
                <strong>Reference Only:</strong> This guide is for reference use. Always ensure
                meat reaches a safe internal temperature. When in doubt, cook longer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cooking Tips */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-brand-600 font-semibold tracking-wide uppercase text-sm">
              Pro Tips
            </span>
            <h2 className="section-title mt-2 mb-4">Essential Cooking Tips</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cookingTips.map((tip) => (
              <div
                key={tip.title}
                className="bg-cream-50 rounded-xl p-6 hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-brand-100 rounded-xl flex items-center justify-center mb-4">
                  <tip.icon className="w-6 h-6 text-brand-700" />
                </div>
                <h3 className="font-heading font-semibold text-brand-800 mb-2">{tip.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{tip.tip}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Christmas Ham Recipe */}
      <section className="py-20 bg-cream-100" id="christmas-ham">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 text-red-700 rounded-full text-sm font-medium mb-4">
                <ChefHat className="w-4 h-4" />
                Featured Recipe
              </div>
              <h2 className="section-title mb-2">Christmas Ham</h2>
              <p className="text-brand-600 font-medium mb-6">
                The classic holiday centrepiece
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                A perfectly glazed Christmas ham is the ultimate showstopper for your
                holiday table. Using our premium Koala Park pork, this recipe delivers
                a beautiful, caramelised crust with a tender, juicy interior.
              </p>

              {/* Ingredients */}
              <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
                <h4 className="font-heading font-semibold text-brand-800 mb-4">
                  Glaze Ingredients
                </h4>
                <ul className="grid grid-cols-2 gap-2 text-sm text-gray-700">
                  {[
                    '1 whole leg ham (3–4 kg)',
                    '3 tbsp honey',
                    '2 tbsp brown sugar',
                    '1 tbsp Dijon mustard',
                    '½ tsp ground cloves',
                    '½ tsp ground ginger',
                    'Zest of 1 orange',
                    'Whole cloves for studding',
                  ].map((ingredient) => (
                    <li key={ingredient} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-brand-500 rounded-full shrink-0" />
                      {ingredient}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>Prep: 20 min</span>
                </div>
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4" />
                  <span>Cook: 1.5 hrs</span>
                </div>
                <div className="flex items-center gap-2">
                  <Thermometer className="w-4 h-4" />
                  <span>190°C oven</span>
                </div>
              </div>
            </div>

            <div>
              {/* Recipe image */}
              <img
                src="https://images.pexels.com/photos/1199960/pexels-photo-1199960.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Christmas ham"
                className="rounded-2xl shadow-xl w-full h-56 object-cover mb-6"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://images.pexels.com/photos/2313686/pexels-photo-2313686.jpeg?auto=compress&cs=tinysrgb&w=800';
                }}
              />

              {/* Steps */}
              <div className="space-y-4">
                <h4 className="font-heading font-semibold text-xl text-brand-800">
                  Method
                </h4>
                {hamRecipeSteps.map((step) => (
                  <div key={step.step} className="flex gap-4">
                    <div className="w-8 h-8 bg-brand-700 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0">
                      {step.step}
                    </div>
                    <div>
                      <p className="font-semibold text-brand-800 mb-0.5">{step.title}</p>
                      <p className="text-gray-600 text-sm leading-relaxed">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Temperature reminder */}
              <div className="mt-6 p-4 bg-brand-50 border border-brand-200 rounded-xl flex items-start gap-3">
                <Thermometer className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                <p className="text-brand-800 text-sm">
                  <strong>Temperature check:</strong> Raw ham should reach 63°C internally.
                  Pre-cooked ham needs to reach 60°C to be safely warmed through.
                  Always use a meat thermometer.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Resources */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-brand-600 font-semibold tracking-wide uppercase text-sm">
              Watch & Learn
            </span>
            <h2 className="section-title mt-2 mb-4">Video Resources</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Cooking tips, behind-the-scenes at our operations, and educational content
              from the Koala Park team.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Instagram embed placeholder 1 */}
            <div className="rounded-2xl overflow-hidden shadow-lg bg-gray-50 border border-gray-200">
              <div className="aspect-square bg-gradient-to-br from-brand-700 to-brand-900 flex flex-col items-center justify-center p-8 text-center">
                <ChefHat className="w-12 h-12 text-brand-300 mb-4" />
                <p className="text-white font-heading font-semibold text-lg mb-2">
                  Cooking Guides
                </p>
                <p className="text-brand-300 text-sm mb-6">
                  Tips and techniques from our expert butchers
                </p>
                <a
                  href="https://www.instagram.com/koalaparkzw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm transition-colors"
                >
                  View on Instagram
                </a>
              </div>
              <div className="p-4">
                <p className="font-medium text-gray-800">Cooking Tips & Techniques</p>
                <p className="text-gray-500 text-sm">@koalaparkzw on Instagram</p>
              </div>
            </div>

            {/* Video embed 2 */}
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <div className="aspect-video bg-brand-900 relative">
                <iframe
                  src="https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2FKoalaParkButcheryandAbattoir%2Fvideos%2F1198604655549460&show_text=0&mute=1"
                  className="w-full h-full"
                  style={{ border: 'none', overflow: 'hidden' }}
                  scrolling="no"
                  frameBorder="0"
                  allowFullScreen
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  title="Backgrounding Process"
                />
              </div>
              <div className="p-4 bg-white">
                <p className="font-medium text-gray-800">Backgrounding Explained</p>
                <p className="text-gray-500 text-sm">How we prepare cattle before the feedlot</p>
              </div>
            </div>

            {/* Instagram placeholder 3 */}
            <div className="rounded-2xl overflow-hidden shadow-lg bg-gray-50 border border-gray-200">
              <div className="aspect-square bg-gradient-to-br from-meat-700 to-meat-900 flex flex-col items-center justify-center p-8 text-center">
                <BookOpen className="w-12 h-12 text-meat-300 mb-4" />
                <p className="text-white font-heading font-semibold text-lg mb-2">
                  Recipes & Ideas
                </p>
                <p className="text-meat-300 text-sm mb-6">
                  Seasonal recipes using fresh Koala Park products
                </p>
                <a
                  href="https://www.facebook.com/KoalaParkButcheryandAbattoir"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm transition-colors"
                >
                  View on Facebook
                </a>
              </div>
              <div className="p-4">
                <p className="font-medium text-gray-800">Seasonal Recipes</p>
                <p className="text-gray-500 text-sm">Koala Park Butchery on Facebook</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Articles Preview */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-brand-600 font-semibold tracking-wide uppercase text-sm">
                Knowledge Base
              </span>
              <h2 className="section-title mt-2">Guides & Articles</h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {articles.map((article) => (
              <div key={article.title} className="card group">
                <div className="h-44 overflow-hidden relative">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <span className="absolute top-3 left-3 px-2 py-1 bg-brand-700 text-white text-xs rounded-full font-medium">
                    {article.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-heading font-semibold text-brand-800 mb-2 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-500 text-sm mb-3 line-clamp-3">{article.summary}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">{article.readTime}</span>
                    <span className="text-brand-600 text-sm font-medium flex items-center gap-1">
                      Read <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-4">
            Questions About Our Products?
          </h2>
          <p className="text-brand-200 max-w-xl mx-auto mb-8">
            Our team of experts is happy to advise on cuts, cooking methods, and anything
            else you need to know about our meat products.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-primary bg-white text-brand-800 hover:bg-cream-100">
              <CheckCircle className="w-5 h-5" />
              Ask Our Butchers
            </Link>
            <Link to="/beef-cuts" className="btn-secondary border-white text-white hover:bg-white hover:text-brand-800">
              Beef Cuts Guide
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InsightsPage;
