import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function Proyectos() {
  const [data, setData] = useState<any[]>([]);
  const [metadata, setMetadata] = useState<{title: string, description: string}>({ title: '', description: '' });

  useEffect(() => {
    fetch('/api/notion/proyectos')
      .then(res => res.json())
      .then(json => {
        if (json.data && json.data.length > 0) {
          setData(json.data);
        }
        if (json.metadata) {
          setMetadata(json.metadata);
        }
      })
      .catch(err => console.error("Error fetching Proyectos data:", err));
  }, []);

  return (
    <div className="min-h-screen flex flex-col selection:bg-secondary/30">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-[#050833]/80 backdrop-blur-xl shadow-[0_20px_40px_rgba(0,0,0,0.4)] flex justify-between items-center px-12 py-6 max-w-full">
        <div className="flex items-center gap-6">
          <Link to="/" className="bg-primary hover:bg-primary-fixed-dim text-on-primary font-headline text-sm font-bold px-6 py-2.5 rounded-full hover:shadow-[0_0_20px_rgba(124,175,255,0.4)] transition-all transform active:scale-95 ml-auto">Regresar</Link>
          <img alt="Creator Profile" className="w-10 h-10 rounded-full border border-outline/30" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBws3wt63zev-w4YCuUOX-uyuo378VIGC21ZgezYKpo7BFK0viT6qDyPa60oJcBqvCaPt9DeiFgzZoHP12FKRgB8l4PVQFht2lm-SGGLLc4ldPchcGnkbNftSw7pZQskvdl78s1MuYfBce7KFXhsNrwNjvFoeXRpUyaq0oAXbi_aUA76RlsFu9w7_ukem8GCuDJtnys9a4ej0Xt3LBxdmm3F-ID95Y6FMEI79I9iQlmU1aPDfmZA3SagnWTtcpwMm7BywuTCDGp9pqz"/>
        </div>
      </nav>

      {/* Main Canvas */}
      <main className="flex-grow pt-32 pb-24 px-12 max-w-7xl mx-auto w-full">
        {/* Header Section */}
        <header className="mb-20">
          <h1 className="text-6xl md:text-8xl font-headline font-bold tracking-tighter text-on-surface mb-6">
            <span className="bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent text-[#e4e3ff]">
              {metadata.title || 'Proyectos.'}
            </span>
          </h1>
          <p className="text-xl text-on-surface-variant max-w-2xl font-body leading-relaxed">
            {metadata.description || 'Exploring the intersection of generative intelligence, human-centered design, and the vast digital wilderness.'}
          </p>
        </header>

        {/* Bento Grid Projects */}
        <div className="nebula-grid">
          {(() => {
            const fallbackProjects = [
              {
                Nombre: "Synaptic Flows v2.0",
                descripción: "Designing emergent behaviors in distributed digital ecosystems through agent-based modeling.",
                ImagenPortada: "https://lh3.googleusercontent.com/aida-public/AB6AXuDXGD_BlgTuW2P88HAoApbDGGvEcc4KU_DTc6RMpg72O-i5IzAzh9A_rMcbIpl0lNAgI8zyxtGHI6CPyfhUGtFTk0Km8uZAvSfXSUiNvuA3PDglD7AiA65dlDI_57EMgIGJAXTFUlLsYpL2offe26Rop07exFHvAYrcm27E8hcM-x8Y2VPtnUA4ZVChAwVnwJV1gEK_uxTPk5flKqIBOfWDptDwKj9jkAF8WB0MpPSi0JWZdJFiOHvYQ0lS92wYvD_dKciUCFiaaTZT",
              },
              {
                Nombre: "Data Constellations",
                descripción: "Visualizing vast datasets as celestial bodies in a navigable 3D space.",
                ImagenPortada: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnaCa-_1McjyLFXVNzhOcYj1iBisnz10uJxRERYXFaP5tgXMQRY8o_QoR1tNpXojGLMLu-NQ3uqd9kq3N794IkeL6njKG22Ntnd7W0wZ9gsi7nzugnowDYrn8yxWbbLT2TAG6RrqbedCAhbZMRuNvhEIQMhIxr545FGp69IqFTNsMNe5pI8i3IYQvKG60Yi-Q4MD2oFae9thWSE6NC2spiimr0sDDRRxx7Dx_to7kRv2Zv-5Jv7YQpMtMm04hDNVTLJUnVGN4Fmsc7",
              },
              {
                Nombre: "Silicon Spirits",
                descripción: "A photography series exploring the soul of legacy hardware in a cloud-native world.",
                ImagenPortada: "https://lh3.googleusercontent.com/aida-public/AB6AXuCe7mTZmYntIb1f31HvsVwj6Usc1JChQCoVXUceqvynH4Yyo8suUgqs3gXLkZOxDDVYGkmQ9vGxRXwW7H9y2v3bLxa0FTnGUecyBTJkUon7gd6BMsZFn6r2eXYT6oGBn2bTMAG2L0yT-__XQF8wUsiWA5ZnuqyPThnJi-gW209iN_q0irdWs9YE5JaCUe8oaA4cuiTb1ujQynZR_IM8S3B1s9gGzgdNV3rFRz5LSPcJcACDnnHVlVX9T8VvVkinyEX9JXUcejrF4ivG",
              },
              {
                Nombre: "Neon Archive",
                descripción: "An editorial deep dive into the evolution of brutalist cyber-aesthetics.",
                ImagenPortada: "https://lh3.googleusercontent.com/aida-public/AB6AXuAoWMokZQcf0Q6CYUIJ_7TyMfEY_3AFQjfswW3offV9UqfCYkxL9v0WtpzYRXpKIVOH9r-3KhP0WnK2TQ6b-7aCfexXzTF7dTfQ5lIJVqNeFZOANye3pJ7kW7qaYLqLnOUSApNAfPp01hpaPLZWReg6Im4LGiC6SWlldpdeVdKH06iB57nLIYHDZ96ZOrnzQcNdcfeE2uRUJycEm8ZbBmXDK2M_vDzAZEClIxuC9ElswrCSdOULNNAzoBRbp_rLuHuEKBHEGGGFXejt",
              },
              {
                Nombre: "The Global Node Map",
                descripción: "Tracking real-time neural activity across 40+ countries.",
                ImagenPortada: "https://lh3.googleusercontent.com/aida-public/AB6AXuCeHe7teUWQKywSDr1NVLYCbVsfCYJJ_spV6pr0c675vhBIEOJp28LBSHQnkoQR-NtM1SnwDeihFot_FxdVXHgvnw-ZJDS8pmTwpisIDPKbWraH8LnFCmY1wGg-_cK5kYMxW9Zb8TpNFrI3dzCkjm8HOeEsVO7fJrLJ2I88mpD7dZ7OWkPv79Szw_pRRKXbVqagiO2WQgisNHeawd10tXe8img8JX8mH7Q5sADNa_F7-bAmNtAKDlJ6Lr2ytobx7Y_tTgWRKlJYmBHS",
              }
            ];

            const displayData = [...data];
            // Si hay menos de 5 elementos, rellena con los fallbacks temporales asombrosos
            if (displayData.length < 5 && displayData.length > 0) {
               const missing = 5 - displayData.length;
               displayData.push(...fallbackProjects.slice(0, missing));
            }

            if (displayData.length > 0) {
              return displayData.map((item, index) => {
                // Extract the data from the oddly named Notion properties
                const title = item.Nombre || 'Proyecto sin título';
                const description = item['descripción '] || item['descripción'] || item.descripción || 'Sin descripción';
                const rawImg = item.ImagenPortada || item['Archivos y multimedia 1'] || item['Archivos y multimedia'] || item.Imagen || item.Archivo;
                const imgUrl = Array.isArray(rawImg) ? rawImg[0] : (rawImg || fallbackProjects[(index % fallbackProjects.length)].ImagenPortada);
                const rawPdf = item['PDF '] || item['PDF'] || item.PDF;
                const pdfUrl = Array.isArray(rawPdf) ? rawPdf[0] : (rawPdf || null);

                // Alternate grid layout classes based on index to emulate the original bento grid
                const isLarge = index % 3 === 0;
                const colSpan = isLarge ? "col-span-12 md:col-span-8" : "col-span-12 md:col-span-4";

                return (
                  <a key={item.id || item.Nombre || index} href={pdfUrl || '#'} target={pdfUrl ? "_blank" : undefined} rel={pdfUrl ? "noopener noreferrer" : undefined} className={`${colSpan} bento-card glass-panel rounded-xl overflow-hidden relative group flex flex-col hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500`}>
                    <div className={`${isLarge ? 'aspect-[16/9]' : 'flex-grow aspect-square'} w-full relative overflow-hidden`}>
                      <img alt={title} className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700" src={imgUrl}/>
                      <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/50 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-500"></div>
                    </div>
                    <div className={`p-8 absolute bottom-0 left-0 w-full z-10 flex flex-col justify-end ${!isLarge ? 'bg-gradient-to-t from-surface via-surface/90 to-transparent h-full' : ''}`}>
                      <div className="flex justify-between items-end mb-4">
                        {pdfUrl ? (
                          <span className="inline-block px-3 py-1 rounded-sm bg-primary text-on-primary text-[10px] uppercase tracking-widest font-bold">PDF Disponible</span>
                        ) : (
                          <span className="inline-block px-3 py-1 rounded-sm bg-outline/20 text-outline-variant text-[10px] uppercase tracking-widest font-bold backdrop-blur-md">Concepto</span>
                        )}
                        
                        {/* Interaction link */}
                        <span className="text-secondary text-xs uppercase tracking-widest font-bold flex items-center gap-2 group-hover:gap-4 transition-all opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0">
                          {pdfUrl ? 'Ver PDF' : 'Explorar'} <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </span>
                      </div>

                      <h3 className="text-3xl font-headline font-bold text-on-surface mb-2 tracking-tight group-hover:text-primary transition-colors">{title}</h3>
                      <p className="text-on-surface-variant font-body max-w-lg line-clamp-2 md:line-clamp-3 group-hover:text-on-surface transition-colors">{description}</p>
                    </div>
                  </a>
                );
              });
            } else {
               return <div className="col-span-12"><p className="text-on-surface-variant">Cargando proyectos desde Notion...</p></div>;
            }
          })()}
        </div>
      </main>

      {/* Floating Action Button */}
      <button className="fixed bottom-10 right-10 w-16 h-16 bg-gradient-to-br from-primary to-secondary text-on-primary rounded-full shadow-[0_20px_40px_rgba(0,0,0,0.4)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all group z-40">
        <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: '"FILL" 1' }}>add</span>
        <span className="absolute right-20 bg-surface-bright text-on-surface px-4 py-2 rounded-lg text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Start Collaboration</span>
      </button>
    </div>
  );
}
