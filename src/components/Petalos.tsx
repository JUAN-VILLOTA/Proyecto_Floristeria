import type { CSSProperties } from "react";

/**
 * Lluvia sutil de pétalos para adornar el hero. Cada pétalo es un div ligero
 * animado solo con transform/opacity (ver .petalo en globals.css). Los valores
 * son fijos y deterministas para que no haya desajuste de hidratación, y se
 * ocultan por completo con prefers-reduced-motion.
 */

type ConfigPetalo = {
  left: string;
  size: number;
  duracion: string;
  retraso: string;
  deriva: string;
  opacidad: number;
};

// Distribución pensada a mano: tamaños, tiempos y derivas variados para que
// se sienta orgánico y nunca sincronizado.
const PETALOS: ConfigPetalo[] = [
  { left: "6%", size: 10, duracion: "13s", retraso: "0s", deriva: "24px", opacidad: 0.45 },
  { left: "18%", size: 7, duracion: "16s", retraso: "3s", deriva: "-18px", opacidad: 0.35 },
  { left: "31%", size: 12, duracion: "11s", retraso: "6s", deriva: "30px", opacidad: 0.5 },
  { left: "44%", size: 8, duracion: "15s", retraso: "1.5s", deriva: "-26px", opacidad: 0.4 },
  { left: "57%", size: 11, duracion: "12s", retraso: "4.5s", deriva: "20px", opacidad: 0.5 },
  { left: "69%", size: 6, duracion: "17s", retraso: "8s", deriva: "-14px", opacidad: 0.3 },
  { left: "80%", size: 13, duracion: "12.5s", retraso: "2.5s", deriva: "28px", opacidad: 0.5 },
  { left: "90%", size: 9, duracion: "14.5s", retraso: "6.5s", deriva: "-22px", opacidad: 0.4 },
  { left: "38%", size: 7, duracion: "18s", retraso: "9.5s", deriva: "16px", opacidad: 0.3 },
];

export default function Petalos() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
    >
      {PETALOS.map((p, i) => (
        <span
          key={i}
          className="petalo"
          style={
            {
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              "--petalo-duracion": p.duracion,
              "--petalo-retraso": p.retraso,
              "--petalo-deriva": p.deriva,
              "--petalo-opacidad": p.opacidad,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
