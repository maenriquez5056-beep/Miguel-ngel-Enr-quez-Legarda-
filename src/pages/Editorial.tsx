import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function Editorial() {
  const [data, setData] = useState<any[]>([]);
  const [metadata, setMetadata] = useState<{title: string, description: string}>({ title: '', description: '' });

  useEffect(() => {
    fetch('/api/notion/editorial')
      .then(res => res.json())
      .then(json => {
        if (json.data && json.data.length > 0) {
          setData(json.data);
        }
        if (json.metadata) {
          setMetadata(json.metadata);
        }
      })
      .catch(err => console.error("Error fetching Editorial data:", err));
  }, []);

  const featured = data.length > 0 ? data[0] : null;

  // Extract variables with array safety checks
  const featuredRawImg = featured?.Imagen || featured?.['Archivos y multimedia 1'] || featured?.['Archivos y multimedia'] || featured?.Archivo;
  const featuredImgUrl = Array.isArray(featuredRawImg) ? featuredRawImg[0] : (featuredRawImg || "https://lh3.googleusercontent.com/aida-public/AB6AXuAiGiUAWJkdR3A6ZMkOJSeg6SKYbg8WQz8EFoWGAwz2RbGlnL5_9JxQiVyP8p3KGKqkqrSxrey2VjrvvDiAFxEd-Zc_NU_2H_-Y6jnpFPoKLEO5Ct8VcwviXuz5WUHJIt4WizQs3lPWr77DmBRgUFlXpKHiz0d-dxOc_o0ESsrL6FlG91ju6Kvw8grrhClNrcwRtySgIu-eLjOqrKvca1cmIiTrdfIZVRoKGsLvPJ8O2YP4npwImWug_Y4eVywbecmmJ4yw95gBND3S");
  
  const featuredRawPdf = featured?.PDF || featured?.['PDF '] || null;
  const featuredPdfUrl = Array.isArray(featuredRawPdf) ? featuredRawPdf[0] : featuredRawPdf;

  const others = data.length > 1 ? data.slice(1) : [];

  const fallbackImages = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCytpHPk9P4V4iANRA3MqPdk_7IaM92nF0AQsi_-zBaD8DSIONckNt_f0MySCwa1wWPGmSyjGMwGt5DKwc6toM_uJOf7UtDxZHxMFkdEjlf5lHrQLidzbjK8h1hLY9r81xsrErsFy61v99pjmP3dyq5XR0Xq0Ze30i-nK7r_m8EEdS-2NTZQbyxScDL8zMI8KWKbQa32iSrZislD2jKb9y1_jSg_ejOoAtPANcu3MfnaDWC8coKWsEe8eNeG76qBiNpjYvVkTErgTbt",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCMJzy4Z4mIyTiprGIuxuggVzyCdrA4HgKrY5LhSm8o8ujN939NgJHRH0fUnQppSaJJdyEkXsrVxghbp6lrwUKMQrV-lketN7Ez1RXUrFSycPNdHEKNDRdcSS69rDB1EbcABqkBaHHJ25bX4h5NPns8JzUGeOHY4KU2ZTLbdrzt3Qt92uCDsGWo_AAC4GWNai0pv7w7Jafl6PRmELn0EnnXxnoaDAYNPoFxI6KaGywgxSR8lQSYCiLNufWtVR7n3Vgxih3mKaz1C2Ww",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCwz0AeW2Yv37rxbUUhq453kp8MV0iGGUdr-ZcOopFQ4GDzN8Jb9lsfiy8rqZr9bdZTtSm8E1mumCdR3KqPBsLQw6jqCFwDnBLVntZfEVPyXg8hkkVewX9POb_i5XoXahUnCB2WPEMycHVXgDXPp5rTx5siKD6jdn1XOmVPXdNIbJuWhBnGU0_cBxW3nlmWgyv6K3oTaCOwoRz_zN6rI38mmiLfSXl_E5t8YxgDQz1Ywdh__w0JjTKrZxVlV_6fFr-IGpmiCdC6sYzZ"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-12 py-6 max-w-full bg-blue-950/80 backdrop-blur-xl shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
        <Link to="/" className="bg-primary hover:bg-primary-fixed-dim text-on-primary px-8 py-2 rounded-full font-headline text-sm font-bold uppercase tracking-wider active:scale-95 transition-transform hover:shadow-[0_0_20px_rgba(124,175,255,0.4)]">
          Regresar
        </Link>
      </nav>

      <main className="flex-grow pt-32 pb-24 px-12 max-w-7xl mx-auto w-full">
        <div className="mb-16 max-w-4xl">
          <h1 className="text-7xl md:text-8xl font-headline font-bold text-on-surface tracking-tighter">
            {metadata.title || 'Editorial'}
          </h1>
          <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mt-6 mb-6"></div>
          {metadata.description && (
             <p className="text-xl text-on-surface-variant max-w-2xl font-body leading-relaxed">
               {metadata.description}
             </p>
          )}
        </div>

        {/* Featured Article Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-32">
          <div className="lg:col-span-7 relative group">
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-xl blur-2xl opacity-50 group-hover:opacity-70 transition-opacity"></div>
            <div className="relative overflow-hidden rounded-xl bg-surface-container-low aspect-[4/3]">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Futuristic concept" src={featuredImgUrl}/>
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60"></div>
            </div>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex items-center gap-4">
              <span className="text-secondary font-headline font-bold text-xs uppercase tracking-[0.2em]">Featured Insight</span>
              <div className="h-[1px] w-12 bg-outline opacity-30"></div>
              <span className="text-on-surface-variant font-body text-xs uppercase tracking-widest">Destacado</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-headline font-bold text-on-surface leading-[1.1] tracking-tight">
              {featured?.Nombre || (
                <>The <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Symmetry</span> of Artificial Consciousness</>
              )}
            </h1>
            <p className="text-lg text-on-surface-variant font-body leading-relaxed">
              {featured?.descripción || featured?.descripción1 || "Exploring the intersection of geometric abstraction and neural architecture. How the next generation of digital thought is being shaped by ancient mathematical principles and cosmic patterns."}
            </p>
            <div className="flex items-center gap-6 mt-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-surface-bright flex items-center justify-center border border-outline-variant/30 overflow-hidden">
                  <span className="material-symbols-outlined text-outline">edit</span>
                </div>
                <span className="text-sm font-headline font-medium text-on-surface">Miguel Enriquez</span>
              </div>
              {featuredPdfUrl && (
                <a href={featuredPdfUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-primary font-headline font-bold text-sm uppercase tracking-widest hover:gap-4 transition-all">
                  Read Publication
                  <span className="material-symbols-outlined text-lg">arrow_forward</span>
                </a>
              )}
            </div>
          </div>
        </section>

        {/* Latest Insights Grid */}
        <section className="mb-32">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-headline font-bold mb-2">Latest Publications</h2>
              <p className="text-on-surface-variant font-body">Deep dives into the nebula ecosystem.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {others.length > 0 ? (
              others.map((item, i) => {
                const itemRawImg = item.Imagen || item['Archivos y multimedia 1'] || item['Archivos y multimedia'] || item.Archivo;
                const itemImgUrl = Array.isArray(itemRawImg) ? itemRawImg[0] : (itemRawImg || fallbackImages[i % fallbackImages.length]);
                const itemRawPdf = item.PDF || item['PDF '] || null;
                const itemPdfUrl = Array.isArray(itemRawPdf) ? itemRawPdf[0] : itemRawPdf;

                return (
                  <div key={item.id || i} className="group flex flex-col gap-6 p-6 rounded-xl bg-surface-container-low hover:bg-surface-container transition-all duration-300">
                    <div className="relative overflow-hidden rounded-lg aspect-video">
                      <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={item.Nombre || 'Article'} src={itemImgUrl}/>
                    </div>
                    <div className="flex flex-col gap-3">
                      <span className="text-[10px] font-headline font-bold text-tertiary uppercase tracking-widest">Publicación</span>
                      <h3 className="text-xl font-headline font-bold group-hover:text-primary transition-colors leading-snug">{item.Nombre || "Untitled publication"}</h3>
                      <p className="text-sm text-on-surface-variant line-clamp-2">{item.descripción || item.descripción1 || "An investigation into the unexpected emergent behaviors of large-scale models."}</p>
                      <div className="mt-4 pt-4 border-t border-outline-variant/10 flex justify-between items-center text-[10px] uppercase font-bold tracking-widest text-outline">
                        {itemPdfUrl ? (
                          <a href={itemPdfUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-primary">
                            Ver PDF <span className="material-symbols-outlined text-sm">north_east</span>
                          </a>
                        ) : (
                          <span>En línea</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-span-3 text-outline">
                 {data.length === 0 ? "Cargando publicaciones..." : "No hay más publicaciones disponibles."}
              </div>
            )}
          </div>
        </section>

        {/* Newsletter Subscription */}
        <section className="relative p-12 md:p-20 rounded-xl overflow-hidden">
          <div className="absolute inset-0 bg-surface-container-high/60 backdrop-blur-xl"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-tertiary/5"></div>
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-headline font-bold mb-4">Únete a la lista</h2>
              <p className="text-on-surface-variant max-w-md">Suscríbete para recibir los últimos proyectos editoriales, reflexiones creativas e información sobre próximos lanzamientos.</p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4 bg-background/50 border border-outline-variant/30 p-2 rounded-full focus-within:border-secondary transition-colors">
                <input className="flex-grow bg-transparent border-none focus:ring-0 px-6 font-body text-sm text-on-surface placeholder:text-outline/60" placeholder="Dirección de correo" type="email"/>
                <button className="bg-secondary hover:bg-secondary-fixed text-on-secondary px-8 py-3 rounded-full font-headline font-bold text-xs uppercase tracking-widest hover:shadow-[0_0_20px_rgba(149,146,255,0.4)] transition-all">
                  Suscribir
                </button>
              </div>
              <p className="text-[10px] text-outline px-6 uppercase tracking-widest">Respetamos tu privacidad garantizada.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
