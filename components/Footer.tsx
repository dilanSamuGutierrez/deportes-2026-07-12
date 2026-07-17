export default function Footer() {
  return (
    <footer className="border-t border-bone/10 bg-ink">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-3xl uppercase">
              Forja<span className="text-ember">.</span>
            </p>
            <p className="mt-4 max-w-xs text-sm text-bone/50">
              Club de entrenamiento de alto rendimiento. Fuerza, disciplina y resultados que se miden.
            </p>
          </div>
          <div>
            <h3 className="mb-4 text-xs uppercase tracking-[0.3em] text-bone/40">Club</h3>
            <ul className="space-y-2 text-sm text-bone/70">
              <li><a href="#metodo" className="hover:text-ember">Método</a></li>
              <li><a href="#programas" className="hover:text-ember">Programas</a></li>
              <li><a href="#planes" className="hover:text-ember">Planes</a></li>
              <li><a href="#faq" className="hover:text-ember">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-xs uppercase tracking-[0.3em] text-bone/40">Horarios</h3>
            <ul className="space-y-2 text-sm text-bone/70">
              <li>Lun–Vie · 05:30–22:00</li>
              <li>Sábado · 07:00–14:00</li>
              <li>Domingo · Mobility 09:00</li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-xs uppercase tracking-[0.3em] text-bone/40">Contacto</h3>
            <ul className="space-y-2 text-sm text-bone/70">
              <li>Av. Revolución 1240, CDMX</li>
              <li><a href="tel:+525500000000" className="hover:text-ember">+52 55 0000 0000</a></li>
              <li><a href="mailto:hola@forja.mx" className="hover:text-ember">hola@forja.mx</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-bone/10 pt-6 text-xs text-bone/40 md:flex-row md:items-center">
          <p>© 2026 FORJA Athletic Club. Todos los derechos reservados.</p>
          <p>
            Prototipo por <span className="text-bone/70">DILNIC Web Solutions</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
