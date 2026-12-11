'use client';

import { usePerfil, type RubroPerfil } from '@/lib/productos/perfil';

// Links personalizados (10-dic-2026): con armatuagente.cl/?@usuario~clave válido, el hero del Taller saluda por el primer nombre
// y, si el rubro calza, nombra su negocio en la bajada. Sin link (o con clave errada) se ve exactamente la versión genérica.
// Prueba local: ?perfilqa=1 (o ?perfilqa=salud, retail, educacion, tech). Datos: lib/productos/perfil.ts.

/** «tu negocio» de la bajada según el rubro. Genérica = sin cambio. */
const NEGOCIO: Record<RubroPerfil, string> = {
  generica: 'tu negocio',
  retail: 'tu tienda',
  servicios: 'tus servicios',
  educacion: 'tus cursos',
  salud: 'tu consulta',
  tech: 'tus proyectos',
};

export function SaludoPerfil() {
  const p = usePerfil();
  if (!p?.nombre) return null;
  return (
    <p className="mb-1.5 font-serif text-[1.45rem] leading-tight text-[#F1F5F9] lg:text-[1.6rem]" data-perfil={p.qa ? 'qa' : 'si'}>
      Hola, <span className="text-[#FF3D8B]">{p.nombre}</span> <span aria-hidden>👋</span>
    </p>
  );
}

export function BajadaPerfil({ className }: { className: string }) {
  const p = usePerfil();
  const negocio = NEGOCIO[p?.rubro ?? 'generica'];
  return <p className={className}>Lo dejas en tu computador, conociendo {negocio}. Sin saber programar.</p>;
}
