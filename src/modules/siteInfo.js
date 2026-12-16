import { siteConfig } from '../config/site.js';

// Rellena elementos [data-site] con valores de siteConfig. El HTML conserva
// un texto equivalente como respaldo si JavaScript no estuviera disponible.
export function hydrateSiteInfo() {
  const { locality, region, country } = siteConfig.location;
  const values = {
    name: siteConfig.name,
    location: [locality, region, country].filter(Boolean).join(', '),
    status: siteConfig.status.label,
  };
  document.querySelectorAll('[data-site]').forEach((element) => {
    const value = values[element.dataset.site];
    if (value) element.textContent = value;
  });
}
