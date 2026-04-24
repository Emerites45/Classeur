export const MOCK_COTATION = {
  id: "2026-ORD-001",
  status: "En cours",
  step: "Secrétariat",
  document: {
    reference: "2026-ORD-001",
    expediteur: "Ministère de l'Économie",
    objet: "Rapport d'audit trimestriel Q1-2026",
    certification: "CERTIFIÉ CONFORME",
    image: "https://images.unsplash.com/photo-1589330694653-ded6df03f754?q=80&w=1000&auto=format&fit=crop"
  },
  history: [
    {
      label: "Direction Générale",
      desc: "Validation de l'ouverture du dossier",
      date: "12 Jan 2026",
      time: "09:15",
      status: "TRANSMIS",
      isDone: true
    },
    {
      label: "Secrétariat Particulier",
      desc: "Analyse et ventilation vers les services techniques",
      date: "12 Jan 2026",
      time: "14:30",
      status: "ACTIF",
      isUserStep: true
    },
    {
      label: "Division des Archives",
      desc: "Classement et numérisation pérenne",
      date: "-- --- ----",
      time: "--:--",
      status: "EN ATTENTE",
      isDone: false
    }
  ]
};