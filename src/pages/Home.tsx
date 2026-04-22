import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="font-body selection:bg-primary selection:text-on-primary min-h-screen flex flex-col">
      <main className="flex-grow relative flex items-center justify-center nebula-gradient overflow-hidden">
        {/* Atmospheric Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-tertiary/10 blur-[150px] rounded-full"></div>
        </div>

        {/* Node Ecosystem Container */}
        <div className="relative z-10 w-full max-w-6xl aspect-video flex items-center justify-center">
          {/* Central Anchor */}
          <div className="text-center">
            <h1 className="font-headline text-7xl md:text-9xl font-black tracking-tighter text-on-surface mb-4 drop-shadow-[0_0_30px_rgba(124,175,255,0.3)]">
              PORTAFOLIO
            </h1>
            <p className="font-body text-outline uppercase tracking-[0.4em] text-sm">Explora el ecosistema digital</p>
          </div>

          {/* Interconnected Nodes (Asymmetric Layout) */}
          
          {/* Node 1: Personal (Top Left) */}
          <div className="absolute top-[10%] left-[15%] group">
            <div className="w-1 h-24 node-connector absolute bottom-full left-1/2 -translate-x-1/2 rotate-[15deg] origin-bottom"></div>
            <Link to="/personal" className="block relative bg-gradient-to-br from-primary to-secondary p-8 rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.4)] hover:shadow-[0_0_30px_rgba(149,146,255,0.4)] transition-all duration-500 hover:-translate-y-2">
              <span className="material-symbols-outlined text-on-primary block text-4xl mb-2" style={{ fontVariationSettings: '"FILL" 1' }}>person</span>
              <span className="block font-headline font-bold text-xl text-on-primary">Personal</span>
            </Link>
          </div>

          {/* Node 2: Fotografías (Top Right) */}
          <div className="absolute top-[15%] right-[10%] group">
            <div className="w-1 h-32 node-connector absolute bottom-full left-1/2 -translate-x-1/2 -rotate-[25deg] origin-bottom"></div>
            <Link to="/fotografias" className="block relative bg-surface-container-high border border-outline/15 p-10 rounded-xl backdrop-blur-md hover:bg-surface-bright transition-all duration-500 hover:-translate-y-2">
              <span className="material-symbols-outlined text-primary block text-4xl mb-2">photo_camera</span>
              <span className="block font-headline font-bold text-xl text-on-surface">Fotografías</span>
            </Link>
          </div>

          {/* Node 3: Proyectos (Bottom Left) */}
          <div className="absolute bottom-[15%] left-[10%] group">
            <div className="w-1 h-32 node-connector absolute top-full left-1/2 -translate-x-1/2 -rotate-[20deg] origin-top"></div>
            <Link to="/proyectos" className="block relative bg-surface-container-high border border-outline/15 p-10 rounded-xl backdrop-blur-md hover:bg-surface-bright transition-all duration-500 hover:translate-y-2">
              <span className="material-symbols-outlined text-secondary block text-4xl mb-2">account_tree</span>
              <span className="block font-headline font-bold text-xl text-on-surface">Proyectos</span>
            </Link>
          </div>

          {/* Node 4: Editorial (Bottom Right) */}
          <div className="absolute bottom-[10%] right-[15%] group">
            <div className="w-1 h-24 node-connector absolute top-full left-1/2 -translate-x-1/2 rotate-[15deg] origin-top"></div>
            <Link to="/editorial" className="block relative bg-gradient-to-br from-tertiary to-secondary p-8 rounded-xl shadow-[0_20px_40px_rgba(0,0,0,0.4)] hover:shadow-[0_0_30px_rgba(205,122,255,0.4)] transition-all duration-500 hover:translate-y-2">
              <span className="material-symbols-outlined text-on-tertiary block text-4xl mb-2" style={{ fontVariationSettings: '"FILL" 1' }}>auto_stories</span>
              <span className="block font-headline font-bold text-xl text-on-tertiary">Editorial</span>
            </Link>
          </div>

        </div>
      </main>
    </div>
  );
}
