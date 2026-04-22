import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function Fotografias() {
  const [data, setData] = useState<any[]>([]);
  const [metadata, setMetadata] = useState<{title: string, description: string}>({ title: '', description: '' });
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/notion/fotografias')
      .then(res => res.json())
      .then(json => {
        if (json.data && json.data.length > 0) {
          setData(json.data);
        }
        if (json.metadata) {
          setMetadata(json.metadata);
        }
      })
      .catch(err => console.error("Error fetching Fotografias data:", err));
  }, []);

  // Standard fallback pool of images to keep grid interesting if Notion doesn't provide them
  const fallbackImages = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuChWgHcsa_hExbx5Xo20nZx8hPUNkJC9t8QW2L4o8DxQkfCh5Z4hi3u6iWf6soF5-C_-aGLYO4NM7fv5WAQLApIN15oAYWCuturJ6G8On5cmCAaYMd9xU2TOYIpMbUskjxLCDhF1vYsq9bLypkWPDDZYE06wpE63SuM3aPj-XZMQDr1bi6Lny_Iu2A9XCVYbFzFpvPVX5ZQfN_94Fq3xFpNkcnrseZQPkdzRb9OxpBxVpO35PHRPSnAdI-RYfgI-qwerhKITnAEr9cK",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDL3qiKyBHhQvV04dBJjTGePEmTer3jqQ11lRW9_5IHcMkTYlaPnkHEgBvasOK9zHJcJwAAWixGQ4TuUXLzI2hsGNF_BAc9ubEp51tz332CyGuDvzObMq_n_N_n3QyhXtw6DX5YWdLvh_WmgX6wvLhmYlIGRMTWuJZYrneM4djrVbi-8ydGu0OQA_dllijT9h-VrKdjWadTth_0BGq8PQnl48sLZ_Bhj9L0Y1k-D3a2KGbQ6V-aTEsOS1-sd4eDTwLk5GMv2jF334U_",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDSHlrAR76n4HRUpF3QWkxmvAd16K5XD94oU9RrAZis9Fxb81C3iK68Oe5t80WK44KIRvSDzdg6cSt3H-KVlh4P3nLJJ9mzuTueSGnwXTb77xVcwIUJNrhfZj8Rw5HhRphAbMd4gFEqLigHHwt5lMpS0GYbdAoEu9IDDKn0vwctzhMKRTjA-5b642BDfeApQxXTcj8t1UHAlUcCU0eQME2wAOfIpDuXyEgO0I0r-4FYT0tzoRASZHaFH87YjmoQtqiR8501QGKWE8Zo",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDnaCa-_1McjyLFXVNzhOcYj1iBisnz10uJxRERYXFaP5tgXMQRY8o_QoR1tNpXojGLMLu-NQ3uqd9kq3N794IkeL6njKG22Ntnd7W0wZ9gsi7nzugnowDYrn8yxWbbLT2TAG6RrqbedCAhbZMRuNvhEIQMhIxr545FGp69IqFTNsMNe5pI8i3IYQvKG60Yi-Q4MD2oFae9thWSE6NC2spiimr0sDDRRxx7Dx_to7kRv2Zv-5Jv7YQpMtMm04hDNVTLJUnVGN4Fmsc7"
  ];

  return (
    <div className="bg-surface text-on-surface overflow-x-hidden min-h-screen pb-24">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-[#050833]/80 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
        <div className="flex justify-end items-center px-12 py-6 max-w-screen-2xl mx-auto font-headline tracking-tight">
          <Link to="/" className="bg-primary text-on-primary px-8 py-2.5 rounded-full font-bold hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20">
            Regresar
          </Link>
        </div>
      </nav>

      <main className="pt-32 px-12 max-w-screen-2xl mx-auto">
        {/* Header Section */}
        <header className="mb-16 relative">
          <div className="absolute -left-20 -top-20 w-64 h-64 bg-secondary/10 rounded-full blur-[100px]"></div>
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter mb-4 text-on-surface">
            {metadata.title ? (
               <span className="bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent text-[#e4e3ff]">{metadata.title}</span>
            ) : (
              <>Exploración <span className="text-primary">Visual</span></>
            )}
          </h1>
          <p className="font-body text-outline max-w-2xl text-lg leading-relaxed">
            {metadata.description || "Un archivo digital de fragmentos de realidad, capturados a través de una lente técnica. Luz, arquitectura y la esencia de lo efímero."}
          </p>
        </header>

        {/* Bento Gallery Grid */}
        <div className="bento-grid">
          {(() => {
            const displayData = [...data];
            // Rellena con imágenes asombrosas del fallback si hay menos de 9
            if (displayData.length < 9 && displayData.length > 0) {
               const missing = 9 - displayData.length;
               for(let i=0; i<missing; i++) {
                 displayData.push({
                   Nombre: `Fragmento Visual 0${i+1}`,
                   Imagen: fallbackImages[(displayData.length + i) % fallbackImages.length]
                 });
               }
            }

            if (displayData.length > 0) {
              return displayData.flatMap((item, outerIndex) => {
                // Find images by checking common Notion column names
                const rawImg = item['Archivos y multimedia 1'] || item['Archivos y multimedia'] || item.Archivos || item.Archivo || item.Imagen || item.URL || item.Files;
                let imgUrls = Array.isArray(rawImg) ? rawImg : (rawImg ? [rawImg] : []);
                
                // If no images found, fallback
                if (imgUrls.length === 0) {
                  imgUrls = ['']; 
                }
                
                return imgUrls.map((imgUrl: string, innerIndex: number) => {
                  const absoluteIndex = outerIndex * 10 + innerIndex; // Pseudo ID for mapping styles
                  const finalImgUrl = imgUrl || fallbackImages[absoluteIndex % fallbackImages.length];
                  const title = imgUrls.length > 1 && finalImgUrl !== fallbackImages[absoluteIndex % fallbackImages.length] ? `${item.Nombre || 'Captura'} - ${innerIndex + 1}` : (item.Nombre || `Captura ${outerIndex + 1}`);
                  
                  const isLarge = absoluteIndex === 0 || absoluteIndex % 5 === 0;
                  const isVertical = absoluteIndex % 3 === 1;
                  const isHorizontal = absoluteIndex === 4 || absoluteIndex % 5 === 4;
                  
                  let colClass = "col-span-1 row-span-1";
                  if (isLarge) colClass = "col-span-2 row-span-2";
                  else if (isVertical) colClass = "col-span-1 row-span-2";
                  else if (isHorizontal) colClass = "col-span-2 row-span-1";

                  return (
                    <div key={`${item.id}-${innerIndex}`} 
                        onClick={() => setSelectedImg(finalImgUrl)}
                        className={`${colClass} relative group overflow-hidden rounded-xl glass-node cursor-pointer`}>
                      <img alt={title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" src={finalImgUrl}/>
                      <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-60"></div>
                      
                      {/* Interactive Hover Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-surface-variant/20 backdrop-blur-[2px]">
                        <span className="material-symbols-outlined text-5xl text-on-surface transform scale-50 group-hover:scale-100 transition-transform duration-500">zoom_in</span>
                      </div>

                      <div className="absolute bottom-6 left-6 pointer-events-none">
                        <h3 className="text-xl md:text-2xl font-headline font-bold">{title}</h3>
                      </div>
                    </div>
                  );
                });
              });
            } else {
               return <div className="col-span-12 text-center text-outline">Cargando fotografías desde Notion...</div>;
            }
          })()}
        </div>

        {/* Pagination/Load More Node */}
        <div className="mt-20 flex flex-col items-center">
          <div className="w-px h-24 bg-gradient-to-b from-primary/50 to-transparent mb-8"></div>
          <button className="group flex flex-col items-center gap-4 hover:opacity-80 transition-opacity">
            <div className="w-16 h-16 rounded-full border border-outline/30 flex items-center justify-center group-hover:border-primary group-hover:shadow-[0_0_20px_rgba(124,175,255,0.3)] transition-all">
              <span className="material-symbols-outlined text-primary text-3xl">expand_more</span>
            </div>
            <span className="font-label text-xs tracking-widest uppercase text-outline">Cargar más fragmentos</span>
          </button>
        </div>
      </main>

      {/* Lightbox Modal */}
      {selectedImg && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 backdrop-blur-xl transition-opacity animate-in fade-in duration-300" onClick={() => setSelectedImg(null)}>
          <button 
            onClick={() => setSelectedImg(null)}
            className="absolute top-8 right-8 w-12 h-12 bg-surface text-on-surface rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-lg hover:text-primary z-[110]"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
          <img 
            src={selectedImg} 
            alt="Expanded view" 
            className="max-w-[90vw] max-h-[90vh] object-contain rounded-xl shadow-2xl animate-in zoom-in-95 duration-500 delay-100"
            onClick={(e) => e.stopPropagation()} 
          />
        </div>
      )}

      {/* Background Decoration Nodes */}
      <div className="fixed top-1/4 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-[120px] -z-10"></div>
      <div className="fixed bottom-1/4 -left-20 w-80 h-80 bg-tertiary/5 rounded-full blur-[100px] -z-10"></div>
    </div>
  );
}
