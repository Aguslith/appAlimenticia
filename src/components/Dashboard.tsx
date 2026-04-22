import { motion } from 'motion/react';
import { Bell, Settings, Utensils, Wheat, Droplet } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Dashboard() {
  return (
    <div className="space-y-10">
      <header className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <h1 className="text-4xl lg:text-5xl font-extrabold text-primary">Tablero de Nutrición</h1>
          <p className="text-on-surface-variant mt-2">Información personalizada para el Lunes, 23 de Octubre</p>
        </div>
        <div className="flex gap-4">
          <button className="w-12 h-12 flex items-center justify-center rounded-2xl bg-surface-container-high text-primary transition-colors hover:bg-surface-container-highest">
            <Bell size={20} />
          </button>
          <button className="w-12 h-12 flex items-center justify-center rounded-2xl bg-surface-container-high text-primary transition-colors hover:bg-surface-container-highest">
            <Settings size={20} />
          </button>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-8">
        {/* BMI Section */}
        <section className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-2xl p-8 shadow-sm flex flex-col md:flex-row items-center gap-10 editorial-shadow">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-primary mb-6">Índice de Masa Corporal</h2>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-6xl font-extrabold text-on-surface tracking-tighter">23.4</span>
              <span className="text-secondary font-bold text-lg px-3 py-1 bg-secondary-container rounded-full">Saludable</span>
            </div>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-8 max-w-sm">
              Tu IMC indica un rango de peso saludable. Mantener este equilibrio favorece la salud metabólica a largo plazo y la estabilidad energética.
            </p>
            
            <div className="relative w-full h-12 mt-4">
              <div className="absolute inset-0 flex rounded-full overflow-hidden bg-surface-container-high">
                <div className="h-full bg-tertiary-container w-[18%] opacity-50"></div>
                <div className="h-full bg-secondary w-[32%]"></div>
                <div className="h-full bg-tertiary w-[25%] opacity-50"></div>
                <div className="h-full bg-red-500 w-[25%] opacity-50"></div>
              </div>
              <div className="absolute left-[42%] top-[-8px] flex flex-col items-center">
                <div className="w-4 h-4 bg-on-surface rounded-full border-4 border-white shadow-md"></div>
                <div className="w-0.5 h-16 bg-on-surface/10"></div>
              </div>
              <div className="flex justify-between mt-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest px-2">
                <span>15</span>
                <span>18.5</span>
                <span>25</span>
                <span>30</span>
                <span>40+</span>
              </div>
            </div>
          </div>
          <div className="w-full md:w-64 aspect-square rounded-2xl overflow-hidden shadow-inner">
            <img 
              alt="Mindful movement" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2tgnU_6iGRhR9Gc9UMd8Nw8c4Ixh8D9ZuawC1sCTVz1L5ent3IDTIWNneG_zqe394t2-s3bzd7LSh9MRGrBcNUCPOBjWEsiI7cbtSws0JsSU0bvYznfzCqr6HXd4d5TMg2h8rkCiYMXHhJ065Lfg-W9gG0D76LbzF1RlZKrdKPP9Dc3SIGdI3aSjwaQuViTziHbeYsgB2iOteBOTh0XI4LcQ38h_mX01V_BydXHwGWdtfWlow3leX8taKXltmxbl2fJiwJtXvDxY" 
              referrerPolicy="no-referrer"
            />
          </div>
        </section>

        {/* Daily Intake */}
        <section className="col-span-12 lg:col-span-4 bg-surface-container-lowest rounded-2xl p-8 shadow-sm flex flex-col justify-between editorial-shadow">
          <div>
            <h2 className="text-2xl font-bold text-primary mb-8">Ingesta Diaria</h2>
            <div className="relative flex items-center justify-center py-10">
              <svg className="w-48 h-48 -rotate-90">
                <circle className="text-surface-container-high" cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeWidth="12" />
                <motion.circle 
                  initial={{ strokeDashoffset: 552.9 }}
                  animate={{ strokeDashoffset: 138 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="text-primary" 
                  cx="96" cy="96" fill="transparent" r="88" stroke="currentColor" strokeDasharray="552.9" strokeLinecap="round" strokeWidth="12" 
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-4xl font-extrabold tracking-tight">1,640</span>
                <span className="text-on-surface-variant text-xs uppercase tracking-widest font-semibold">Calorías restantes</span>
              </div>
            </div>
            <div className="mt-8 space-y-4">
              <div className="flex justify-between items-center p-4 bg-surface-container-low rounded-2xl">
                <span className="text-sm font-medium">Consumido</span>
                <span className="text-sm font-bold">760 kcal</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-surface-container-low rounded-2xl">
                <span className="text-sm font-medium">Meta Diaria</span>
                <span className="text-sm font-bold text-primary">2,400 kcal</span>
              </div>
            </div>
          </div>
        </section>

        {/* Macros */}
        <section className="col-span-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { label: 'Proteína', value: '92g', target: '115g', percent: 80, icon: Utensils, color: 'primary' },
            { label: 'Carbohidratos', value: '112g', target: '250g', percent: 45, icon: Wheat, color: 'secondary' },
            { label: 'Grasas', value: '42g', target: '70g', percent: 60, icon: Droplet, color: 'tertiary' },
          ].map((macro) => (
            <div key={macro.label} className="bg-surface-container-low rounded-2xl p-6 hover:bg-surface-container-lowest transition-all editorial-shadow">
              <div className="flex justify-between items-start mb-4">
                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", `bg-${macro.color}-container`)}>
                  <macro.icon size={20} className={`text-${macro.color}`} />
                </div>
                <span className={cn("text-xs font-bold px-2 py-1 rounded-lg", `bg-${macro.color}-container text-${macro.color}`)}>{macro.percent}%</span>
              </div>
              <p className="text-sm uppercase tracking-widest text-on-surface-variant font-semibold">{macro.label}</p>
              <p className="text-2xl font-bold text-primary mt-1">{macro.value} <span className="text-sm font-normal text-on-surface-variant">/ {macro.target}</span></p>
              <div className="mt-4 h-2 bg-surface-container-high rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${macro.percent}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className={cn("h-full rounded-full", `bg-${macro.color}`)} 
                />
              </div>
            </div>
          ))}
        </section>

        {/* Seasonal Superfoods */}
        <section className="col-span-12 mt-8">
          <div className="relative overflow-hidden rounded-2xl h-64 flex items-center p-12 group">
            <div className="absolute inset-0 z-0">
              <img 
                alt="Healthy bowl" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4WWDbBN8_Lfm1juSa6euMvlUY6u3mIy0O0I-AAc88sfaLMofJ5i3NRTOMaVHUM_1OU0a3_HpS2DKIYbQXWebQM92xDAhxYnCsvC-4nL6XGmXU3Zla_WgHQdjujaO1tPr3teVAUybNa48arQpY895aX_zSeEXM8weKkY0bbiYRwKfm0S0JrH6fpARIBPibaO4GedAfdySpcz2DL8m9G5971nMzzp7B54RTyBy_IARg0XduMs3CAKaA_JskixpFzr3jrZ3Xo0oKM18" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/40 backdrop-blur-[2px]"></div>
            </div>
            <div className="relative z-10 max-w-lg">
              <h3 className="text-3xl font-bold text-white mb-4">Descubre Superalimentos de Temporada</h3>
              <p className="text-white/80 mb-6">Explora nuestra lista curada de cosechas de otoño para aumentar tu ingesta de micronutrientes de forma natural.</p>
              <button className="bg-white text-primary px-8 py-3 rounded-2xl font-bold hover:bg-surface transition-colors">
                Leer Diario
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
