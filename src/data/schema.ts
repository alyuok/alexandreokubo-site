import { SITE_URL, doctor, locations, LAST_REVIEWED, telIntl, mapLink } from './site';

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
// A Prime usa o @id do site dela (https://primedermatologia.com/#clinica), para os dois sites descreverem a mesma clínica.
// As demais unidades usam o @id da página delas neste site.
export const clinicId = (slug: string) => {
  const loc = locations.find((l) => l.slug === slug);
  return loc && 'schemaId' in loc && loc.schemaId ? loc.schemaId : `${SITE_URL}/onde-atendo/${slug}/#clinic`;
};

export function clinicSchema(loc: (typeof locations)[number]) {
  return {
    '@type': 'MedicalClinic',
    '@id': clinicId(loc.slug),
    name: loc.name,
    url: loc.url.endsWith('/') ? loc.url : `${loc.url}/`,
    medicalSpecialty: 'Dermatology',
    address: {
      '@type': 'PostalAddress',
      streetAddress: loc.street,
      addressLocality: loc.city,
      addressRegion: loc.region,
      addressCountry: 'BR',
      ...(loc.postalCode && { postalCode: loc.postalCode }),
    },
    geo: { '@type': 'GeoCoordinates', latitude: loc.geo.lat, longitude: loc.geo.lng },
    // Perfil no Google (com o cid) quando existe, como no site da Prime; senão, busca pelo endereço.
    hasMap: 'maps' in loc && loc.maps ? loc.maps : mapLink(loc),
    ...('maps' in loc && loc.maps && { sameAs: [loc.maps] }),
    ...(loc.phone && { telephone: telIntl(loc.phone) }),
  };
}

// Tipo Person, decidido aqui em 12/12/2026 (dono do @id): Physician no schema.org é um tipo de organização
// (MedicalOrganization), não de pessoa. O site da Prime repete o mesmo tipo no nó resumido dele.
export function personSchema() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: doctor.name,
    alternateName: doctor.legalName,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/images/dr-alexandre-okubo-medico-dermatologista.jpg`,
    jobTitle: doctor.specialty,
    hasOccupation: { '@type': 'Occupation', name: 'Dermatologista' },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Faculdade de Medicina da Universidade de São Paulo' },
      { '@type': 'CollegeOrUniversity', name: 'University of Michigan' },
    ],
    memberOf: { '@type': 'MedicalOrganization', name: 'Sociedade Brasileira de Dermatologia', url: 'https://www.sbd.org.br/' },
    hasCredential: [
      { '@type': 'EducationalOccupationalCredential', credentialCategory: 'Registro profissional', name: doctor.crm, recognizedBy: { '@type': 'Organization', name: 'Conselho Regional de Medicina do Estado de São Paulo' } },
      { '@type': 'EducationalOccupationalCredential', credentialCategory: 'Registro de Qualificação de Especialista', name: `${doctor.rqe} — Dermatologia` },
    ],
    knowsAbout: ['Dermatologia clínica', 'Cirurgia dermatológica', 'Dermatologia estética', 'Tricologia', 'Medicina do Estilo de Vida'],
    worksFor: locations.map((l) => ({ '@id': clinicId(l.slug) })),
    sameAs: doctor.sameAs,
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: doctor.name,
    inLanguage: 'pt-BR',
    publisher: { '@id': PERSON_ID },
  };
}

export function medicalPageSchema(opts: { url: string; name: string; description: string; about?: string[]; lastReviewed?: string }) {
  return {
    '@type': 'MedicalWebPage',
    '@id': `${opts.url}#webpage`,
    url: opts.url,
    name: opts.name,
    description: opts.description,
    inLanguage: 'pt-BR',
    isPartOf: { '@id': WEBSITE_ID },
    author: { '@id': PERSON_ID },
    reviewedBy: { '@id': PERSON_ID },
    lastReviewed: opts.lastReviewed ?? LAST_REVIEWED,
    ...(opts.about && { about: opts.about.map((name) => ({ '@type': 'MedicalCondition', name })) }),
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  };
}
