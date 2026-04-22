import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function Personal() {
  const [data, setData] = useState<any>(null);
  
  useEffect(() => {
    fetch('/api/notion/personal')
      .then(res => res.json())
      .then(json => {
        if (json.data && json.data.length > 0) {
          setData(json.data[0]);
        }
      })
      .catch(err => console.error("Error fetching Personal data:", err));
  }, []);

  return (
    <div className="bg-surface text-on-surface selection:bg-primary selection:text-on-primary min-h-screen">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-[#050833]/80 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
        <div className="flex justify-between items-center px-12 py-6 max-w-screen-2xl mx-auto font-headline tracking-tight">
          <Link to="/" className="bg-primary hover:bg-primary-fixed-dim text-on-primary px-8 py-2.5 rounded-full font-bold transition-all transform active:scale-95 ml-auto">
            Regresar
          </Link>
        </div>
      </nav>

      <main className="pt-32 pb-24 px-6 md:px-12 max-w-screen-2xl mx-auto relative overflow-hidden">
        {/* Background Ambient Nebula */}
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px] -z-10"></div>
        <div className="absolute bottom-[10%] left-[-5%] w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] -z-10"></div>
        
        <div className="grid grid-cols-12 gap-8 items-start">
          {/* Profile Photo Placeholder Section (Node Layout) */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-8">
            <div className="relative group">
              <div className="absolute -inset-1 profile-grad rounded-[2rem] opacity-30 blur group-hover:opacity-50 transition duration-1000"></div>
              <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-surface-container-high">
                <img alt="Creative professional portrait" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" src={data?.ImagenPerfil || "https://lh3.googleusercontent.com/aida-public/AB6AXuD52JlWnXqOsk2AjwitlkFCnNySMezTqGldMc1tn6KKr-Fh_VaE3w3iaITBZieswlIxR6MX2-e81hFHPXIppuawHmkPpleDahqZGdQKmOWV0EX63FZlzbfrDd0DEMqZh7Yv1L9Y1mJERfQTSkI_o7ykwCWWnZvkcroWeplPojxpLKEmM9Z48ROUIfAI20RuTCr9Yv_CISNn3c-5vBXGCIq38FUMU3YcBm8jrb-KfFJspjmUZWfGrTCSMm5G8fS75XmSoGm_ZVpj9LCI"}/>
              </div>
            </div>
            {/* Habilidades Section */}
            <div className="bg-surface-container-low p-8 rounded-[2rem] border border-outline/10">
              <h3 className="font-headline text-2xl font-bold mb-6 text-primary flex items-center gap-3">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>bolt</span>
                Habilidades
              </h3>
              <div className="flex flex-wrap gap-3">
                {data?.habilidades && data.habilidades.length > 0 ? (
                  (typeof data.habilidades === 'string' ? data.habilidades.split(',').map(s => s.trim()) : data.habilidades).map((hab: string, i: number) => (
                    <span key={i} className="px-4 py-2 bg-surface-bright rounded-full text-sm font-semibold text-secondary-dim border border-secondary/20">{hab}</span>
                  ))
                ) : (
                  <>
                    <span className="px-4 py-2 bg-surface-bright rounded-full text-sm font-semibold text-secondary-dim border border-secondary/20">Photoshop</span>
                    <span className="px-4 py-2 bg-surface-bright rounded-full text-sm font-semibold text-secondary-dim border border-secondary/20">Illustrator</span>
                    <span className="px-4 py-2 bg-surface-bright rounded-full text-sm font-semibold text-secondary-dim border border-secondary/20">InDesign</span>
                    <span className="px-4 py-2 bg-surface-bright rounded-full text-sm font-semibold text-secondary-dim border border-secondary/20">Adobe Premiere</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Content Area (Asymmetric Layout) */}
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-8">
            {/* Descripción Breve Box */}
            <div className="glass-panel p-10 rounded-[2.5rem] relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <span className="material-symbols-outlined text-9xl">auto_awesome</span>
              </div>
              <h1 className="font-headline text-5xl md:text-7xl font-black mb-8 leading-[1.1] tracking-tighter">{data?.Nombre || 'Miguel Enriquez'}</h1>
              <div className="space-y-6 text-lg text-on-surface-variant leading-relaxed max-w-2xl">
                <p>{data?.descripción1 || 'Diseñador con enfoque conceptual y estratégico, orientado a crear experiencias visuales con alto impacto emocional. Especializado en construcción de identidad de marca y fotografía, combinando estética, narrativa y diferenciación.'}</p>
                <p>{data?.descripción2 || 'Su trabajo se centra en traducir ideas en propuestas visuales con carácter, cuidando cada detalle para generar conexión y posicionamiento. Busca siempre ir más allá de lo estético, creando piezas que comuniquen, seduzcan y permanezcan en la mente.'}</p>
              </div>
            </div>

            {/* Especialidades Area */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Visión Conceptual */}
              <div className="bg-surface-container p-8 rounded-[2rem] hover:bg-surface-bright transition-all group h-full">
                <div className="w-12 h-12 profile-grad rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-primary/20">
                  <span className="material-symbols-outlined text-on-primary">lens_blur</span>
                </div>
                <h4 className="font-headline text-xl font-bold mb-3 group-hover:text-primary transition-colors">{data?.Vision || 'Visión Conceptual'}</h4>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  {data?.descripcionVision || 'Definición de estéticas disruptivas para marcas que buscan habitar el futuro, equilibrando lo técnico con lo emocional.'}
                </p>
              </div>
              
              {/* Filosofía de Trabajo */}
              <div className="bg-surface-container p-8 rounded-[2rem] hover:bg-surface-bright transition-all group h-full flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 bg-secondary-container rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-secondary/10">
                    <span className="material-symbols-outlined text-on-secondary-container">psychology</span>
                  </div>
                  <h4 className="font-headline text-xl font-bold mb-3 group-hover:text-primary transition-colors">{data?.filosofia || 'Filosofía de Trabajo'}</h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed mb-6">
                    {data?.descripcionFilosofia || 'No creo en la perfección estática, sino en la evolución constante de los nodos que forman una identidad visual única.'}
                  </p>
                </div>
                <div className="flex -space-x-3 overflow-hidden">
                  <img alt="Tech project 1" className="inline-block h-10 w-10 rounded-full ring-4 ring-surface" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcYw1XNEzPyHhKT3YxYdXszSrkjN_jiCve1IXBo4-ovKu4EQiSIxBKITZL8HMQ40HAbQv9gR0PGl0xUpIrQmb6ahcI2Gg3ZgQa41TOIoJpfTm1Hh8xTor8oMUyFhNSaY5ANgjRUBw529rNSwaoBFTgh_Fz8bwLYD8Qm4Wi0RqopvC-93dcs2bcNdN7pcVtepJtGfM1qzHgfiJSoSvaBSpELnjORXLW-gJmc2xZBuJ8VqKIi-YTk91wmvNq5LIBmiWeIomBV__sDL7g"/>
                  <img alt="Tech project 2" className="inline-block h-10 w-10 rounded-full ring-4 ring-surface" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMCXvVAL-ZflcVYsoXXFIY0qB0UBXUX8udITyktA3joUL-tTRZN4yiKwVgZS1yrX3H6L6Il5StNPjniqtPyJcnVlw8eT4qZ5erUEQW193nORzGe9inV9ys578BiraOvLr5ptZaFUCoCrcBw-iCIvuj187eZpzVOSqZRsb1GrzDlhkdcqX-9f_C152HxWUMmJcI69pEoy-3IicAbT2GROJe3In8TLWqiQCmz2GYsh16A9wkys2er1u0qws0M16q0cf2_Ykc_pAiaKNZ"/>
                  <img alt="Tech project 3" className="inline-block h-10 w-10 rounded-full ring-4 ring-surface" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4crPBfouvYULTDalQbY4dpA_9JxLNkI8SUx1y5eTjWn7GlOPpyAEl7bXL_b6OvMrvMM1GQD9vtxO5IaEDghpGRHTuD4BCxdkLgOfI86JL16Ro9BYq-1FLDKWOZYyTjU2MW8XvBFQH5cCcfUOx1WsAgL85nmd_Jd6CxZlGSf0geuGinH_q47a3G8nA3dGKeseSUPjO_FLFkzX-u4HP84mEcz1uq_HRrtXU-ObNKnFixBKkVBFw7ZW04DciT9xOF1HF1plfaP1lKCQd"/>
                  <div className="flex items-center justify-center h-10 w-10 rounded-full ring-4 ring-surface bg-surface-bright text-[10px] font-bold text-tertiary">
                    +12
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
