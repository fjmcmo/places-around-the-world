import type { Source } from "../types";

const unesco = (title: string, id: number): Source => ({
  title,
  publisher: "UNESCO World Heritage Centre",
  url: `https://whc.unesco.org/en/list/${id}/`,
});
const met = (title: string, path: string): Source => ({
  title,
  publisher: "The Metropolitan Museum of Art",
  url: `https://www.metmuseum.org/essays/${path}`,
});
const wikipedia = (title: string, path: string): Source => ({
  title,
  publisher: "Wikipedia",
  url: `https://en.wikipedia.org/wiki/${path}`,
});

export const sources = {
  unescoCordoba: unesco("Historic Centre of Córdoba", 313),
  unescoMedina: unesco("Caliphate City of Medina Azahara", 1560),
  unescoGranada: unesco("Alhambra, Generalife and Albayzín, Granada", 314),
  unescoSeville: unesco(
    "Cathedral, Alcázar and Archivo de Indias in Seville",
    383,
  ),
  unescoLonja: unesco("La Lonja de la Seda de Valencia", 782),
  unescoWater: {
    title: "Irrigators' tribunals of the Spanish Mediterranean coast",
    publisher: "UNESCO Intangible Cultural Heritage",
    url: "https://ich.unesco.org/en/RL/irrigators-tribunals-of-the-spanish-mediterranean-coast-the-council-of-wise-men-of-the-plain-of-murcia-and-the-water-tribunal-of-the-plain-of-valencia-00171",
  },
  unescoFallas: {
    title: "Valencia Fallas festivity",
    publisher: "UNESCO Intangible Cultural Heritage",
    url: "https://ich.unesco.org/en/RL/valencia-fallas-festivity-00859",
  },
  metUmayyad: met(
    "The Art of the Umayyad Period in Spain (711–1031)",
    "the-art-of-the-umayyad-period-in-spain-711-1031",
  ),
  metAlmohad: met(
    "The Art of the Almoravid and Almohad Periods (ca. 1062–1269)",
    "the-art-of-the-almoravid-and-almohad-periods-ca-1062-1269",
  ),
  metNasrid: met(
    "The Art of the Nasrid Period (1232–1492)",
    "the-art-of-the-nasrid-period-1232-1492",
  ),
  averroes: {
    title: "Ibn Rushd [Averroes]",
    publisher: "Stanford Encyclopedia of Philosophy",
    url: "https://plato.stanford.edu/entries/ibn-rushd/",
  },
  boabdil: {
    title: "The last Muslim King in Spain",
    publisher: "University of Cambridge",
    url: "https://www.cam.ac.uk/research/news/the-last-muslim-king-in-spain",
  },
  ibnHazm: {
    title: "Ibn Hazm's Journeys of Exile and Love",
    publisher: "AramcoWorld",
    url: "https://www.aramcoworld.com/Articles/September-2015/Travelers-of-Al-Andalus-Part-V-Ibn-Hazm-s-Journe",
  },
  giralda: {
    title: "The Giralda",
    publisher: "AramcoWorld",
    url: "https://archive.aramcoworld.com/issue/199401/the.giralda.htm",
  },
  valenciaHistory: {
    title: "History of the city of Valencia",
    publisher: "Visit València",
    url: "https://www.visitvalencia.com/en/what-to-do-valencia/valencian-culture/history",
  },
  valenciaCf: {
    title: "Our history",
    publisher: "Valencia CF",
    url: "https://valenciacf.com/en/17022942054819660",
  },
  newMestalla: {
    title: "Nou Mestalla construction and the 2027 move",
    publisher: "LaLiga",
    url: "https://www.laliga.com/en-CA/news/valencia-cf-to-resume-nou-mestalla-construction-targeting-2027-move",
  },
  flood2024: {
    title: "Study of the October 2024 Valencia floods",
    publisher: "International Journal for Equity in Health",
    url: "https://link.springer.com/article/10.1186/s12939-025-02435-0",
  },
  partalDome: {
    title: "The Alhambra Cupola",
    publisher: "Museum for Islamic Art, Berlin",
    url: "https://islamic-art.smb.museum/en/story/The-Alhambra-Cupola-in-the-Museum-for-Islamic-Art",
  },
  prado: {
    title: "How the Spanish Republic saved the Prado's masterpieces",
    publisher: "The Art Newspaper",
    url: "https://www.theartnewspaper.com/2016/06/01/how-the-spanish-republic-saved-the-prados-masterpieces",
  },
  torreOro: wikipedia("Torre del Oro", "Torre_del_Oro"),
  wikiMezquita: wikipedia(
    "Mosque–Cathedral of Córdoba",
    "Mosque%E2%80%93Cathedral_of_C%C3%B3rdoba",
  ),
  wikiMedina: wikipedia("Madinat al-Zahra", "Madinat_al-Zahra"),
  wikiAlhambra: wikipedia("Alhambra", "Alhambra"),
  wikiGeneralife: wikipedia("Generalife", "Generalife"),
  wikiAlbaicin: wikipedia("Albaicín", "Albaic%C3%ADn"),
  wikiAlcazar: wikipedia("Alcázar of Seville", "Alc%C3%A1zar_of_Seville"),
  wikiGiralda: wikipedia("Giralda", "Giralda"),
  wikiHakam: wikipedia("Al-Hakam II", "Al-Hakam_II"),
  wikiAndalus: wikipedia("Al-Andalus", "Al-Andalus"),
  wikiValencia: wikipedia("History of Valencia", "History_of_Valencia"),
  wikiValenciaCf: wikipedia(
    "History of Valencia CF",
    "History_of_Valencia_CF",
  ),
} satisfies Record<string, Source>;
