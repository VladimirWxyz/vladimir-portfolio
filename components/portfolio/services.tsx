'use client';

import { Code2, PanelsTopLeft, ShoppingBag } from 'lucide-react';
import { useLanguage } from './language-provider';
import { Section, Surface } from './layout';

const services = [
  {
    title: 'Páginas web para negocios',
    description:
      'Sitios que presentan tus servicios, muestran tu trabajo y facilitan el contacto desde el teléfono o la computadora.',
    icon: PanelsTopLeft,
  },
  {
    title: 'Aplicaciones web a medida',
    description:
      'Interfaces y herramientas para organizar pedidos, catálogos y operaciones, construidas según los procesos de tu negocio.',
    icon: Code2,
  },
  {
    title: 'Catálogos y pedidos online',
    description:
      'Experiencias para explorar productos, elegir opciones y enviar pedidos, como el proyecto de Pizzas House que puedes ver en mi portafolio.',
    icon: ShoppingBag,
  },
];

export function Services() {
  const { t } = useLanguage();

  return (
    <Section
      id="servicios"
      eyebrow={t('Servicios')}
      title={t('Desarrollo de software en Puerto Ordaz')}
      description={t(
        'Atención 100% remota para negocios de Puerto Ordaz, Ciudad Guayana y otras ciudades. Cuéntame qué necesitas y definimos el alcance, las etapas y la entrega de tu proyecto.',
      )}
    >
      <div className="services-grid">
        {services.map(({ title, description, icon: Icon }) => (
          <Surface key={title} className="approach-item">
            <Icon size={20} aria-hidden="true" />
            <div>
              <h3>{t(title)}</h3>
              <p>{t(description)}</p>
            </div>
          </Surface>
        ))}
      </div>
    </Section>
  );
}
