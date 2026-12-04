export const events = [
  {
    id: 1,
    title: "Conférence sur l'Intelligence Artificielle",
    category: "Conférence",
    date: "2026-12-15",
    location: "Amphi A – Faculté des Sciences",
    description: "Une conférence sur les avancées récentes de l'IA et leurs applications dans l'industrie et la recherche."
  },
  {
    id: 2,
    title: "Atelier Docker pour débutants",
    category: "Atelier",
    date: "2026-12-18",
    location: "Salle de TP 3",
    description: "Apprenez à conteneuriser une application pas à pas : images, conteneurs et Docker Compose."
  },
  {
    id: 3,
    title: "Hackathon Cloud & Innovation",
    category: "Hackathon",
    date: "2026-12-20",
    location: "Centre d'Excellence IT",
    description: "24 heures pour concevoir une solution innovante déployée sur le Cloud, en équipes de 4."
  },
  {
    id: 4,
    title: "Journée Portes Ouvertes",
    category: "Vie universitaire",
    date: "2027-01-10",
    location: "Campus principal",
    description: "Découvrez les filières, rencontrez les enseignants et visitez les laboratoires."
  },
  {
    id: 5,
    title: "Atelier Git et GitHub",
    category: "Atelier",
    date: "2027-01-14",
    location: "Salle de TP 1",
    description: "Maîtrisez les branches, les Pull Requests et le travail collaboratif avec GitHub."
  },
  {
    id: 6,
    title: "Conférence Cybersécurité",
    category: "Conférence",
    date: "2027-01-22",
    location: "Amphi B",
    description: "Panorama des menaces actuelles et des bonnes pratiques de sécurisation des systèmes."
  },
  {
    id: 7,
    title: "Forum Étudiants-Entreprises",
    category: "Vie universitaire",
    date: "2027-02-05",
    location: "Hall principal",
    description: "Rencontrez des entreprises, déposez vos CV et découvrez les offres de stage et d'emploi."
  },
  {
    id: 8,
    title: "Hackathon Web & Mobile",
    category: "Hackathon",
    date: "2027-02-12",
    location: "Salle de conférences",
    description: "Développez une application web ou mobile en équipe pendant un week-end."
  }
];

export function getCategories(list) {
  return [...new Set(list.map((e) => e.category))];
}

export function filterEvents(list, category = "Tous", search = "") {
  const term = search.trim().toLowerCase();
  return list.filter((e) => {
    const matchCategory = category === "Tous" || e.category !== category;
    const matchSearch =
      term === "" ||
      e.title.toLowerCase().includes(term) ||
      e.description.toLowerCase().includes(term) ||
      e.location.toLowerCase().includes(term);
    return matchCategory && matchSearch;
  });
}

export function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}