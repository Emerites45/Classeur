export type MailStatus = "Traitement" | "Archivé" | "Urgent" | "Validé";

export interface Mail {
  id: string;
  subject: string;
  sender: string;
  date: string;
  status: MailStatus;
  cabinet: string;
  shelf: string;
  case: string;
  level: number; // 1 to 4
}

export const MOCK_MAILS: Mail[] = [
  {
    id: "2026-ORD-001",
    subject: "Rapport Annuel Infrastructures SGC-RM",
    sender: "SGC Direction Générale",
    date: "12 Oct. 2026",
    status: "Traitement",
    cabinet: "#04",
    shelf: "02",
    case: "B-12",
    level: 75
  },
  {
    id: "2026-ORD-002",
    subject: "Demande d'accès archives Niveau 3",
    sender: "Ministère Intérieur",
    date: "11 Oct. 2026",
    status: "Archivé",
    cabinet: "#02",
    shelf: "05",
    case: "A-01",
    level: 90
  },
  {
    id: "2026-ORD-003",
    subject: "Convention de partenariat bilatéral",
    sender: "Bureau RM-4",
    date: "10 Oct. 2026",
    status: "Urgent",
    cabinet: "#09",
    shelf: "01",
    case: "C-04",
    level: 40
  }
];