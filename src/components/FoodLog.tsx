import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, PlusCircle, Coffee, Leaf, X, ArrowRight, Loader2 } from 'lucide-react';
import { searchUSDAFood, getMacroInfo, USDAFoodItem } from '../lib/usda';
import { cn } from '../lib/utils';

//firebase
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../lib/firebase";

export default function FoodLog() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<USDAFoodItem[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [loggedMeals, setLoggedMeals] = useState([
    {
      id: 'breakfast',
      title: 'Desayuno',
      calories: '415 kcal',
      color: 'primary',
      items: [
        { name: 'Huevos Orgánicos (2)', info: '140 kcal • 12g Proteína', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB692WNJjFPOVotrnKCKz9V0K2WngHowg5c9ZAPEFVQXki-aV5pRFuWVIfRdpE1adfO-waJiBThpPak_Fhebs99HU2S88eocA7NgUJveBX5QcEk6qZbpVED4p4a9u2ykuquc1WviWMj8yXWhADRpLEPt4ZXyK6pxszO9QZFJrtX7XZu5OFiF11_n-7uoENI-YMy2MCCbWnXIx-QD1NRpwXmJwyF98rGfoi88182Coeqa-QHKvbCcCPqzDu-vurPfTj_LiImv0l6yEI' },
        { name: 'Masa Madre Artesanal', info: '275 kcal • 48g Carbohidratos', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADsuxy55aI-xMkSpChVRRvf15qrjAQFpJ1aEY8XbBoYW8IiZztKHuinv6dNAvMJuB71cKTaLJne4iF9LgCBc_f6qT_qyvflIGwFRD0hPaAsXDu5MphiJZpAfyieMtJxD1pl2-bUTRuAuzDj1o_527FqckRaGwTXbFQLi5N4wUkGzWrEDxjNqoIq2x5_zCv8X2tRQzMiCb2Bz-PoHfS2zo6ARbrAuXUiZxu3W2FKVW37dmXtCuVqXXNE8tLqQyMj6XekQGWHIK8sks' }
      ]
    },
    {
      id: 'lunch',
      title: 'Almuerzo',
      calories: '680 kcal',
      color: 'secondary',
      items: [
        { name: 'Bowl de Quinoa Harvest', info: '680 kcal • Garbanzos, Kale, Tahini', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCLIdLrto5sAq2a1lQcb31MmLqTRvxyDV2Q3O8t871UXObXogK_OBCcjRadIxZhedvQB8AMMFHKWThE7W_REDVydNlmvkHDWxAGyrIBlDQenwLWwWNia_PRs2yYWERTr7hmnNTk3PAeiAJDbbBlbeg_uvjgv9uPeYnYw_LlOuoDZLrFo_kfftA0OAHCs-wnrDVakV_1oGyXHh8DppW4QtXzCUBf6hf65AfNHrHXDYkECpoQdDqMzlna67I6k915REu1-i51hq48uLg' }
      ]
    }
  ]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (query.trim().length > 2) {
        setIsSearching(true);
        const data = await searchUSDAFood(query);
        setResults(data);
        setIsSearching(false);
      } else {
        setResults([]);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  const addFoodToLog = (food: USDAFoodItem) => {
    const macros = getMacroInfo(food);
    const newItem = {
      name: food.description,
      info: `${macros.calories} kcal • ${macros.protein}g P • ${macros.carbs}g C • ${macros.fats}g G`,
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB692WNJjFPOVotrnKCKz9V0K2WngHowg5c9ZAPEFVQXki-aV5pRFuWVIfRdpE1adfO-waJiBThpPak_Fhebs99HU2S88eocA7NgUJveBX5QcEk6qZbpVED4p4a9u2ykuquc1WviWMj8yXWhADRpLEPt4ZXyK6pxszO9QZFJrtX7XZu5OFiF11_n-7uoENI-YMy2MCCbWnXIx-QD1NRpwXmJwyF98rGfoi88182Coeqa-QHKvbCcCPqzDu-vurPfTj_LiImv0l6yEI'
    };

    setLoggedMeals(prev => {
      const newMeals = [...prev];
      // By default add to lunch for demo
      newMeals[1].items.push(newItem);
      return newMeals;
    });
    setQuery('');
    setResults([]);
  };

  return (
    <div className="max-w-5xl mx-auto grid grid-cols-12 gap-8">
      {/* Left Column: Search & Quick Log */}
      <div className="col-span-12 lg:col-span-5 space-y-8">
        <section className="bg-surface-container-low p-6 rounded-3xl editorial-shadow">
          <h2 className="text-xl font-bold mb-4 px-2">Encuentra Nutrición</h2>
          <div className="relative group">
            {isSearching ? (
              <Loader2 className="absolute left-4 top-1/2 -translate-y-1/2 text-primary animate-spin" size={20} />
            ) : (
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={20} />
            )}
            <input 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-white border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary/20 transition-all text-on-surface placeholder:text-on-surface-variant/60 shadow-sm" 
              placeholder="Buscar comida en USDA..." 
              type="text"
            />
          </div>

          <AnimatePresence>
            {results.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-4 space-y-2 max-h-64 overflow-y-auto no-scrollbar"
              >
                {results.map((food) => (
                  <button 
                    key={food.fdcId}
                    onClick={() => addFoodToLog(food)}
                    className="w-full flex items-center justify-between p-3 bg-white rounded-2xl hover:bg-primary/5 transition-all text-left border border-transparent hover:border-primary/10 shadow-sm"
                  >
                    <div className="flex-1 mr-4">
                      <p className="font-bold text-sm line-clamp-1">{food.description}</p>
                      <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">
                        {getMacroInfo(food).calories} kcal • {getMacroInfo(food).protein}g P
                      </p>
                    </div>
                    <PlusCircle className="text-primary shrink-0" size={20} />
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-6 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant px-2 mb-2">Sugerencias Rápidas</p>
            <button className="w-full flex items-center justify-between p-3 bg-white rounded-2xl hover:bg-white/80 transition-colors shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary-container flex items-center justify-center text-secondary">
                  <Leaf size={20} />
                </div>
                <div className="text-left">
                  <p className="font-bold text-sm">Tostada de Aguacate</p>
                  <p className="text-xs text-on-surface-variant">240 kcal • masa madre</p>
                </div>
              </div>
              <PlusCircle className="text-primary" size={20} />
            </button>
          </div>
        </section>

        <section className="grid grid-cols-2 gap-4">
          <div className="bg-primary-container/10 p-6 rounded-3xl col-span-2">
            <p className="text-sm font-bold text-primary mb-4">Balance de Macronutrientes</p>
            <div className="flex gap-4">
              <div className="flex-1">
                <div className="h-2 bg-white rounded-full mb-2">
                  <div className="h-full bg-primary rounded-full" style={{ width: '45%' }}></div>
                </div>
                <p className="text-[10px] font-bold uppercase text-primary/60">Proteína 82g</p>
              </div>
              <div className="flex-1">
                <div className="h-2 bg-white rounded-full mb-2">
                  <div className="h-full bg-secondary rounded-full" style={{ width: '60%' }}></div>
                </div>
                <p className="text-[10px] font-bold uppercase text-secondary/60">Carbs 145g</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Right Column: The Journal */}
      <div className="col-span-12 lg:col-span-7">
        <div className="space-y-10">
          {loggedMeals.map((meal) => (
            <div key={meal.id} className="relative pl-8 border-l-2 border-surface-container-high pb-4">
              <div className={cn("absolute -left-2.5 top-0 w-5 h-5 rounded-full ring-4 ring-surface", `bg-${meal.color}`)}></div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold">{meal.title}</h3>
                <span className="text-on-surface-variant font-medium">{meal.calories}</span>
              </div>
              <div className="space-y-4">
                {meal.items.map((item, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    whileHover={{ x: 4 }}
                    className="bg-white p-4 rounded-2xl shadow-sm flex items-center justify-between editorial-shadow"
                  >
                    <div className="flex items-center gap-4">
                      <img src={item.img} alt={item.name} className="w-16 h-16 rounded-xl object-cover" referrerPolicy="no-referrer" />
                      <div>
                        <p className="font-bold text-sm">{item.name}</p>
                        <p className="text-xs text-on-surface-variant">{item.info}</p>
                      </div>
                    </div>
                    <button className="text-on-surface-variant hover:text-red-500 transition-colors">
                      <X size={20} />
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}

          {/* Dinner - Empty State */}
          <div className="relative pl-8 border-l-2 border-surface-container-high pb-4">
            <div className="absolute -left-2.5 top-0 w-5 h-5 bg-surface-container-high rounded-full ring-4 ring-surface"></div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-on-surface/40">Cena</h3>
              <button className="flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all">
                <span className="text-sm">Registrar Cena</span>
                <ArrowRight size={16} />
              </button>
            </div>
            <div className="h-32 border-2 border-dashed border-outline-variant rounded-3xl flex items-center justify-center bg-surface-container-low/50">
              <p className="text-on-surface-variant text-sm italic">¿Qué hay en el menú esta noche?</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}  