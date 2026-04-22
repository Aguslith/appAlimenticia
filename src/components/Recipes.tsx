import { motion } from 'motion/react';
import { Heart, Clock, Flame, ArrowRight, Zap, Dumbbell, Leaf, Timer, SlidersHorizontal } from 'lucide-react';
import { playClick } from '../lib/sounds';
import { cn } from '../lib/utils';

export default function Recipes() {
  const recipes = [
    {
      id: 1,
      title: 'Mediterranean Harvest Bowl',
      time: '15 mins',
      calories: '420 kcal',
      protein: '24g',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXD6M6qcYY9bY6V7vccNEs3I4U9EFJPW2ts3FENvaV1KzOH2xGUIDLGulAlCOOmnhe8CHC1kBtv9lT9ntS5tEv9Ufx6BsISJrO9Uyc4qOfTPKl3KhrmCUeiGz5woYe5jM3bUM-W44ZiIuWNN-C6Nuz91M0xwMlREoY9U1jdYkwser4t6mVsUyEHz7-wc8Ye2BgwFaCFZyUWOOnrfyYCA0AeMfp3qMiAEJ5ZbjtyG_IjN4SuvqgulXuLpj6QrjWN54Erm9Gq0EsC3o',
      tags: ['Featured', 'High Fiber'],
      featured: true
    },
    {
      id: 2,
      title: 'Fresh Salmon Poke',
      time: '20m',
      calories: '380 kcal',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCRJr_coHVvbae3HfdIF7gOdqEVgQ4Dxbu2A6z8JrGbmv0d_clUoQRilyD4kDusNyj8DZlFhAthH2PdN-wyIpM9niPgL69RgnuN5LrrLmpeIWTR0NNkDY5pLln1UnOZRk0UsjxSE93rVQWW0PRyNwyOimctrF_Yl4DfJMTIlCCFVnHD5YLddLHMD0-5XhEhvv9-D89TiEDhP08MkO89qtQfsD2LDvE9lOk39IGqXH5WLVdIRYpHWk4xr24uucLQgSax9dd3qGTDTCU',
      type: 'Lunch'
    },
    {
      id: 3,
      title: 'Garlic Lemon Asparagus',
      time: '12m',
      calories: '120 kcal',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMQaI8iCE3UUNMTOWa7tq3VONNBHHAtWT8QsYopS3ILp0bdg7NwCheMoihc9Pzt_NmtbBlu_egy1HZKMAr8psegLgeJcK_VUhtWM_7eMnJn6s2ylm8f-a3DMEn2PY1L4yrLeEOMm-GDv_grFwMHo0D6DziqpWH2rpMGakZuMpNzc4L0M_VRn6DkThrURh5x9yMgy3TLx96InJQ7BBXui9bT8vujTx5WcGZ3Q30rfgBS2P9h6qlQ7gRnqGYv3DYZN6hDSNFwbpSgEg',
      type: 'Side'
    }
  ];

  return (
    <div className="space-y-12">
      <header className="max-w-3xl">
        <h1 className="text-5xl font-extrabold text-primary tracking-tight mb-4">Generador de Recetas</h1>
        <p className="text-xl text-on-surface-variant leading-relaxed">Comidas nutritivas personalizadas diseñadas específicamente para tu meta diaria de <span className="font-bold text-secondary">2,100 kcal</span>.</p>
      </header>

      <section className="flex items-center gap-4 overflow-x-auto no-scrollbar pb-2">
        <button className="px-6 py-3 rounded-full bg-primary text-white font-semibold whitespace-nowrap shadow-md">Todas</button>
        {[
          { label: 'Bajo en Calorías', icon: Zap },
          { label: 'Alta Proteína', icon: Dumbbell },
          { label: 'Vegano', icon: Leaf },
          { label: 'Menos de 20 min', icon: Timer },
        ].map((filter) => (
          <button key={filter.label} className="px-6 py-3 rounded-full bg-surface-container-high text-on-surface-variant font-medium whitespace-nowrap hover:bg-surface-container-highest transition-colors flex items-center gap-2">
            <filter.icon size={16} />
            {filter.label}
          </button>
        ))}
        <div className="h-8 w-px bg-outline-variant/30 mx-2"></div>
        <button className="px-4 py-3 rounded-full bg-surface-container-low text-secondary border border-outline-variant/20 hover:bg-surface-container-high transition-colors">
          <SlidersHorizontal size={20} />
        </button>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {recipes.map((recipe) => (
          <motion.div 
            key={recipe.id}
            whileHover={{ y: -8 }}
            className={cn(
              "group relative overflow-hidden rounded-[2rem] bg-white shadow-sm transition-all hover:shadow-xl editorial-shadow",
              recipe.featured ? "lg:col-span-2" : ""
            )}
          >
            <div className={cn("relative overflow-hidden", recipe.featured ? "aspect-[16/9]" : "aspect-square")}>
              <img 
                src={recipe.img} 
                alt={recipe.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-6 left-6 flex gap-2">
                {recipe.tags?.map(tag => (
                  <span key={tag} className="bg-white/90 backdrop-blur-md text-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">{tag}</span>
                ))}
                {recipe.type && (
                  <span className="bg-white/90 backdrop-blur-md text-primary px-3 py-1 rounded-lg text-xs font-bold">{recipe.type}</span>
                )}
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); playClick(); }}
                className="absolute top-6 right-6 w-12 h-12 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-primary shadow-lg hover:scale-110 transition-transform"
              >
                <Heart size={20} />
              </button>
            </div>
            <div className="p-8">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className={cn("font-bold text-on-surface mb-2", recipe.featured ? "text-3xl" : "text-xl")}>{recipe.title}</h3>
                  <div className="flex items-center gap-6 text-on-surface-variant">
                    <div className="flex items-center gap-1.5">
                      <Clock size={18} />
                      <span className="font-medium">{recipe.time}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Flame size={18} className="text-secondary" />
                      <span className="font-bold text-primary">{recipe.calories}</span>
                    </div>
                  </div>
                </div>
                {recipe.protein && (
                  <div className="flex flex-col items-end">
                    <span className="text-sm font-bold text-secondary uppercase tracking-tighter mb-1">Proteína</span>
                    <span className="text-xl font-extrabold text-primary">{recipe.protein}</span>
                  </div>
                )}
                {!recipe.featured && (
                  <button className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                    <ArrowRight size={16} />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <footer className="mt-20 flex flex-col items-center">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-outline-variant/20 to-transparent mb-8"></div>
        <p className="text-on-surface-variant font-medium mb-6">Mostrando 3 de 124 coincidencias personalizadas</p>
        <button 
          onClick={() => playClick()}
          className="px-12 py-4 rounded-2xl border-2 border-primary text-primary font-bold hover:bg-primary hover:text-white transition-all duration-300"
        >
          Cargar Más Descubrimientos
        </button>
      </footer>
    </div>
  );
}
