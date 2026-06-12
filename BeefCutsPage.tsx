import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info, ChefHat } from 'lucide-react';

interface BeefCut {
  id: string;
  name: string;
  location: string;
  description: string;
  cookingMethods: string[];
  tenderness: string;
  price: string;
}

const BeefCutsPage = () => {
  const [selectedCut, setSelectedCut] = useState<BeefCut | null>(null);

  const beefCuts: BeefCut[] = [
    {
      id: 'chuck',
      name: 'Chuck',
      location: 'Neck to 5th rib',
      description: 'The chuck extends from the neck to the fifth rib. Cuts are often more tough as it is close to the always-moving neck. Although tougher, chuck cuts are moist and full of flavor, with collagen that partially melts during cooking.',
      cookingMethods: ['Slow cooking', 'Braising', 'Ground beef', 'Stews'],
      tenderness: 'Moderate',
      price: '$$',
    },
    {
      id: 'brisket',
      name: 'Brisket',
      location: 'Breast/Lower chest',
      description: 'Taken from the breast or lower chest, just behind the fore-shank. The brisket muscles support about 60% of the body weight, requiring significant connective tissue. Must be cooked correctly to tenderize.',
      cookingMethods: ['Slow cooking', 'Smoking', 'Braising'],
      tenderness: 'Tough (when raw)',
      price: '$$',
    },
    {
      id: 'rib',
      name: 'Rib',
      location: '6th to 12th rib',
      description: 'Cut from the sixth to the twelfth rib. Here you find back ribs, rib roast, rib-eye steak, and entrecôte. Cuts from the rib primal are very tender, making them ideal for various cooking methods.',
      cookingMethods: ['Grilling', 'Roasting', 'Broiling', 'Charcoal'],
      tenderness: 'Very Tender',
      price: '$$$',
    },
    {
      id: 'plate',
      name: 'Plate',
      location: 'Lower rib section',
      description: 'The plate is where you find skirt steak, short ribs, and cuts for ground beef. Skirt steak is the diaphragm muscle—thin but packed with flavor, perfect for quick high-heat cooking.',
      cookingMethods: ['Quick grilling', 'Stir-fry', 'Ground beef'],
      tenderness: 'Moderate',
      price: '$',
    },
    {
      id: 'shank',
      name: 'Shank',
      location: 'Leg portion',
      description: 'The beef shank is the leg portion—extremely tough with lots of connective tissue, making it sinewy and dry when cooked. Best cooked slowly as stew. Packed with flavor and perfect for soups.',
      cookingMethods: ['Slow stewing', 'Soups', 'Low-fat ground beef'],
      tenderness: 'Tough',
      price: '$',
    },
    {
      id: 'shortloin',
      name: 'Short Loin',
      location: 'Mid-back section',
      description: 'The primal cut where you find the most sought-after subdivision cuts. These cuts are lean but do lack some of the flavor that tougher cuts produce. Home of the famous T-bone steak.',
      cookingMethods: ['Grilling', 'Pan-frying', 'Broiling'],
      tenderness: 'Very Tender',
      price: '$$$$',
    },
    {
      id: 'tenderloin',
      name: 'Tenderloin',
      location: 'Inside short loin',
      description: 'The most tender cut of beef available—and the most expensive. This area on the cow doesn\'t get much of a workout, making it exceptionally tender. Perfect for filet mignon.',
      cookingMethods: ['Quick searing', 'Roasting', 'Grilling'],
      tenderness: 'Most Tender',
      price: '$$$$',
    },
    {
      id: 'sirloin',
      name: 'Sirloin',
      location: 'Behind short loin',
      description: 'Taken from behind the short-loin, a very tender cut. Broken down into top sirloin and bottom sirloin. Often the steak lover\'s first choice—slightly tougher than short loin but with more flavor.',
      cookingMethods: ['Quick roasting', 'Grilling', 'Broiling'],
      tenderness: 'Tender',
      price: '$$$',
    },
    {
      id: 'flank',
      name: 'Flank',
      location: 'Lower chest/abdomen',
      description: 'Taken from the lower section of the chest—a relatively long and flat cut with lots of meat fibers. Best cooked over high heat for a short period. Always cut against the grain for best results.',
      cookingMethods: ['High-heat grilling', 'Stir-fry', 'Marinading'],
      tenderness: 'Moderate-Tough',
      price: '$$',
    },
    {
      id: 'round',
      name: 'Round',
      location: 'Rear/Hindquarters',
      description: 'Also known as the "rump," found at the back of the cow. A tough cut close to frequently exercised back leg muscles. Less fatty than front cuts. Best for roasts cooked medium rare and sliced thinly.',
      cookingMethods: ['Roasting', 'Thin slicing', 'Deli meats'],
      tenderness: 'Tough',
      price: '$$',
    },
    {
      id: 'oxtail',
      name: 'Oxtail',
      location: 'Tail',
      description: 'Typically skinned and cut into short lengths. Each cut has a section of tailbone and marrow. Though it doesn\'t hold much meat, it\'s packed with flavor. The sauce it produces is the hero.',
      cookingMethods: ['Slow stewing', 'Braising'],
      tenderness: 'Tough (requires slow cooking)',
      price: '$$',
    },
  ];

  const primalSections = [
    {
      title: 'Forequarter',
      color: 'bg-brand-600',
      lightColor: 'bg-brand-100 text-brand-800',
      cuts: ['Chuck', 'Brisket', 'Rib', 'Plate', 'Shank (Fore-shank)'],
    },
    {
      title: 'Hindquarter',
      color: 'bg-meat-600',
      lightColor: 'bg-meat-100 text-meat-800',
      cuts: ['Short Loin', 'Tenderloin', 'Sirloin', 'Flank', 'Round', 'Shank (Hind-shank)', 'Oxtail'],
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-brand-800">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.pexels.com/photos/1152241/pexels-photo-1152241.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Beef cuts"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-brand-700 text-white rounded-full text-sm font-medium mb-6">
              <Info className="w-4 h-4" />
              Educational Guide
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">
              Beef Cuts Guide
            </h1>
            <p className="text-xl text-brand-200 leading-relaxed">
              Ever wondered what part of the cow a certain cut comes from? This guide
              breaks down the animal and explains where various cuts originate.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h2 className="font-heading font-bold text-2xl text-brand-800 mb-4">
                Understanding Beef Cuts
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Cuts of beef are divided into primal cuts and subdivisions within those
                sections. The animal's legs and neck muscles do the most work, as a result,
                the meat taken from here is generally quite tough.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Something to remember: the meat becomes more tender as the distance from
                "hoof and horn" increases.
              </p>
              <div className="bg-brand-50 rounded-lg p-4 mt-6">
                <p className="text-brand-700 text-sm">
                  <strong>Tip:</strong> Beef carcasses are split along the axis of symmetry
                  into "halves", then across into front and back "quarters" (forequarters
                  and hindquarters).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Primal Sections */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6">
            {primalSections.map((section) => (
              <div key={section.title} className="rounded-2xl overflow-hidden shadow-lg">
                <div className={`${section.color} p-4`}>
                  <h3 className="text-xl font-heading font-bold text-white">
                    {section.title}
                  </h3>
                </div>
                <div className="p-6 bg-white">
                  <div className="flex flex-wrap gap-2">
                    {section.cuts.map((cut) => (
                      <span
                        key={cut}
                        className={`px-3 py-1 ${section.lightColor} rounded-full text-sm font-medium`}
                      >
                        {cut}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beef Cuts Diagram */}
      <section className="py-16 bg-cream-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title mb-4">Interactive Beef Cuts</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Click on any cut below to learn more about it, including where it comes from,
              cooking methods, and tenderness level.
            </p>
          </div>

          {/* Cuts Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
            {beefCuts.map((cut) => (
              <button
                key={cut.id}
                onClick={() => setSelectedCut(cut)}
                className={`p-4 rounded-xl text-left transition-all ${
                  selectedCut?.id === cut.id
                    ? 'bg-brand-700 text-white shadow-lg scale-105'
                    : 'bg-white shadow-md hover:shadow-lg hover:-translate-y-1'
                }`}
              >
                <h4
                  className={`font-heading font-semibold ${
                    selectedCut?.id === cut.id ? 'text-white' : 'text-brand-800'
                  }`}
                >
                  {cut.name}
                </h4>
                <p
                  className={`text-sm ${
                    selectedCut?.id === cut.id ? 'text-brand-200' : 'text-gray-500'
                  }`}
                >
                  {cut.location}
                </p>
              </button>
            ))}
          </div>

          {/* Selected Cut Details */}
          {selectedCut && (
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden animate-scale-in">
              <div className="md:flex">
                <div className="md:w-1/3 bg-brand-700 p-8 flex flex-col justify-center">
                  <h3 className="text-3xl font-heading font-bold text-white mb-2">
                    {selectedCut.name}
                  </h3>
                  <p className="text-brand-200 mb-4">{selectedCut.location}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-brand-300 text-sm">Price range:</span>
                    <span className="text-white font-semibold">{selectedCut.price}</span>
                  </div>
                </div>
                <div className="md:w-2/3 p-8">
                  <div className="mb-6">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-brand-600 font-semibold">Tenderness:</span>
                      <span className="text-gray-700">{selectedCut.tenderness}</span>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{selectedCut.description}</p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <ChefHat className="w-5 h-5 text-brand-600" />
                      <h4 className="font-semibold text-brand-800">Recommended Cooking Methods</h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedCut.cookingMethods.map((method) => (
                        <span
                          key={method}
                          className="px-3 py-1 bg-brand-100 text-brand-700 rounded-full text-sm"
                        >
                          {method}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Detailed Sections */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          {/* Forequarter Details */}
          <div className="mb-16">
            <h2 className="section-title mb-8 text-center">
              Forequarter Cuts
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Chuck */}
              <div className="bg-cream-50 rounded-xl p-6">
                <h3 className="font-heading font-bold text-xl text-brand-800 mb-4">Chuck</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  The chuck extends from the neck to the fifth rib. Cuts are often more
                  tough as it is close to the neck. High in protein with lots of connective
                  tissue including collagen, which partially melts during cooking.
                </p>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-brand-700 mb-2">Popular Cuts:</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li><strong>Chuck Roll Roast:</strong> Large, boneless cut best suited to 'low and slow' cooking.</li>
                    <li><strong>Cross-Rib Roast:</strong> From the shoulder area, juicy and flavorful when cooked slowly.</li>
                    <li><strong>7-Bone Roast:</strong> Rectangular cut containing shoulder bones, known by the '7' shape.</li>
                    <li><strong>Short Ribs:</strong> Particularly meaty from this area, perfect for braising.</li>
                  </ul>
                </div>
              </div>

              {/* Brisket */}
              <div className="bg-cream-50 rounded-xl p-6">
                <h3 className="font-heading font-bold text-xl text-brand-800 mb-4">Brisket</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Taken from the breast or lower chest. The brisket muscles support about
                  60% of the body weight of standing/moving cattle, requiring significant
                  connective tissue.
                </p>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-brand-700 mb-2">Cooking Tips:</h4>
                  <p className="text-sm text-gray-600">
                    Slow cooking over indirect heat is preferred. The more time brisket
                    is cooked, the more time it allows for collagen to break down, resulting
                    in a more tender finished product. Perfect for smoking or braising.
                  </p>
                </div>
              </div>

              {/* Rib */}
              <div className="bg-cream-50 rounded-xl p-6">
                <h3 className="font-heading font-bold text-xl text-brand-800 mb-4">Rib</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Cut from the sixth to the twelfth rib. Here you find back ribs, rib roast,
                  rib-eye steak, and entrecôte. Cuts from the rib primal are very tender.
                </p>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-brand-700 mb-2">Star Cuts:</h4>
                  <p className="text-sm text-gray-600">
                    The rib eye steak is taken from the centre best portion of the rib
                    and is well known for its tenderness. Perfect for grilling, broiling,
                    or cooking over charcoal.
                  </p>
                </div>
              </div>

              {/* Plate & Shank */}
              <div className="bg-cream-50 rounded-xl p-6">
                <h3 className="font-heading font-bold text-xl text-brand-800 mb-4">Plate & Shank</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  The plate is where you find skirt steak and short ribs. The shank is
                  extremely tough and sinewy but packed with flavor.
                </p>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-brand-700 mb-2">Uses:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Skirt steak: Quick high-heat cooking, perfect for stir-fry</li>
                    <li>• Shank: Slow cooking in stews and soups</li>
                    <li>• Plate: Ground beef for hamburger patties</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Hindquarter Details */}
          <div>
            <h2 className="section-title mb-8 text-center">
              Hindquarter Cuts
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Short Loin & Tenderloin */}
              <div className="bg-brand-50 rounded-xl p-6">
                <h3 className="font-heading font-bold text-xl text-brand-800 mb-4">
                  Short Loin & Tenderloin
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  The primal cut where the most sought-after and expensive cuts are found.
                  These cuts are lean. The short loin produces approximately 14 steaks.
                </p>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-brand-700 mb-2">Premium Cuts:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li><strong>T-bone steak:</strong> The classic, from the short loin</li>
                    <li><strong>Porterhouse steak:</strong> Large T-bone variant</li>
                    <li><strong>Tenderloin:</strong> Most tender cut available</li>
                    <li><strong>Filet Mignon:</strong> Premium tenderloin cut</li>
                  </ul>
                </div>
              </div>

              {/* Sirloin */}
              <div className="bg-brand-50 rounded-xl p-6">
                <h3 className="font-heading font-bold text-xl text-brand-800 mb-4">Sirloin</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Taken from behind the short-loin, this very tender cut is broken down
                  into top sirloin and bottom sirloin. Often the steak lover's first choice.
                </p>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-brand-700 mb-2">Characteristics:</h4>
                  <p className="text-sm text-gray-600">
                    Thought to have more flavor than short-loin, though slightly tougher.
                    Tolerates high temperatures, making it ideal for quick roasting or
                    slow roasting.
                  </p>
                </div>
              </div>

              {/* Flank & Round */}
              <div className="bg-brand-50 rounded-xl p-6">
                <h3 className="font-heading font-bold text-xl text-brand-800 mb-4">Flank & Round</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  The flank is a long, flat cut with lots of meat fibers. The round
                  (or rump) is tough, being close to frequently exercised back leg muscles.
                </p>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-brand-700 mb-2">Cooking Tips:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Flank: High heat, short time. Always cut against the grain.</li>
                    <li>• Round: Best medium rare, sliced very thinly against the grain.</li>
                    <li>• Both: Less fatty than front cuts.</li>
                  </ul>
                </div>
              </div>

              {/* Oxtail */}
              <div className="bg-brand-50 rounded-xl p-6">
                <h3 className="font-heading font-bold text-xl text-brand-800 mb-4">Oxtail</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Typically skinned and cut into short lengths. Each cut has a section
                  of tailbone and marrow. Though it doesn't hold much meat, the flavor
                  is exceptional.
                </p>
                <div className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-brand-700 mb-2">Health Benefits:</h4>
                  <p className="text-sm text-gray-600">
                    Rich in Calcium, Vitamin B12, Iron, and Vitamin B6. The hero of an
                    oxtail recipe is the sauce—marrow and fat cooked down over time creates
                    an incredibly delicious result.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-700">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-4">
            Ready to Order Premium Beef?
          </h2>
          <p className="text-brand-200 max-w-2xl mx-auto mb-8">
            Contact us for fresh, quality beef cuts. We have the full range from
            tenderloin to brisket at competitive prices.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-primary bg-white text-brand-800 hover:bg-cream-100">
              Contact Us
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/products" className="btn-secondary border-white text-white hover:bg-white hover:text-brand-800">
              View All Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BeefCutsPage;
