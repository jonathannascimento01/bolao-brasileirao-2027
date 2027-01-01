import React, { useState, useEffect, useMemo, useRef } from "react";
import { createPortal } from "react-dom";
import { formatTeamName } from "./teamNames";
import { tocarEfeitoSonoro } from "./audioEffects";
import {
  Trophy,
  Calendar,
  Flame,
  CheckCircle2,
  Lock,
  Unlock,
  Plus,
  Trash2,
  LogOut,
  LogIn,
  UserPlus,
  Eye,
  EyeOff,
  Sparkles,
  Hash,
  Settings,
  BarChart3,
  Download,
  FileText,
  Clock,
  AlertTriangle,
  ChevronRight,
  ChevronLeft,
  Save,
  Camera,
  Check,
  Cloud
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend
} from "recharts";

// ============================================================================
// CONSTANTES E CONFIGURAÇÕES GLOBAIS DO BOLÃO
// ============================================================================
const STORAGE_KEY = "bolao_brasileirao_2027_oficial_v7_pl";
const SUPABASE_ROW_ID = "oficial";
const PRAZO_SURPRESAS_MS = new Date("2027-01-26T23:59:59").getTime();
const PRAZO_SURPRESAS_TEXTO = "26/01/2027 às 23:59";
const PRAZO_SURPRESAS_PE_MS = new Date("2027-01-02T16:25:00-03:00").getTime();
const PRAZO_SURPRESAS_PE_TEXTO = "02/01/2027 às 16:25";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || "";
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || "";
const SUPABASE_CONFIGURADO = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

const LOGO_OFICIAL_SRC = "/edicao-10-anos.jpg";
const LOGO_FALLBACK_SRC = "/edicao-10-anos.jpg";

const CLUBES_SERIE_A = [
  { id: "fla", nome: "Flamengo", sigla: "FLA", cor: "#C52613", cor2: "#000000" },
  { id: "pal", nome: "Palmeiras", sigla: "PAL", cor: "#006437", cor2: "#FFFFFF" },
  { id: "for", nome: "Fortaleza", sigla: "FOR", cor: "#11519A", cor2: "#D71920" },
  { id: "sao", nome: "São Paulo", sigla: "SAO", cor: "#FE0000", cor2: "#000000" },
  { id: "cor", nome: "Corinthians", sigla: "COR", cor: "#111111", cor2: "#FFFFFF" },
  { id: "bah", nome: "Bahia", sigla: "BAH", cor: "#005CA9", cor2: "#E30613" },
  { id: "cru", nome: "Cruzeiro", sigla: "CRU", cor: "#003A70", cor2: "#FFFFFF" },
  { id: "vas", nome: "Vasco", sigla: "VAS", cor: "#111111", cor2: "#FFFFFF" },
  { id: "cam", nome: "Atlético-MG", sigla: "CAM", cor: "#111111", cor2: "#FFFFFF" },
  { id: "flu", nome: "Fluminense", sigla: "FLU", cor: "#8A1538", cor2: "#00613C" },
  { id: "gre", nome: "Grêmio", sigla: "GRE", cor: "#0D80BF", cor2: "#000000" },
  { id: "vit", nome: "Vitória", sigla: "VIT", cor: "#E11B22", cor2: "#000000" },
  { id: "rbb", nome: "RB Bragantino", sigla: "RBB", cor: "#D2003C", cor2: "#FFFFFF" },
  { id: "cap", nome: "Athletico-PR", sigla: "CAP", cor: "#CE181E", cor2: "#000000" },
  { id: "san", nome: "Santos", sigla: "SAN", cor: "#111111", cor2: "#FFFFFF" },
  { id: "ctb", nome: "Coritiba", sigla: "CTB", cor: "#00543D", cor2: "#FFFFFF" },
  { id: "mir", nome: "Mirassol", sigla: "MIR", cor: "#F7D117", cor2: "#006837" },
  { id: "nov", nome: "Novorizontino", sigla: "NOV", cor: "#F7D117", cor2: "#000000" },
  { id: "juv", nome: "Juventude", sigla: "JUV", cor: "#008C45", cor2: "#FFFFFF" },
  { id: "vil", nome: "Vila Nova", sigla: "VIL", cor: "#E30613", cor2: "#FFFFFF" }
];

const CLUBES_SERIE_B = [
  { id: "bot", nome: "Botafogo", sigla: "BOT", cor: "#111111", cor2: "#FFFFFF" },
  { id: "int", nome: "Internacional", sigla: "INT", cor: "#E5050F", cor2: "#FFFFFF" },
  { id: "spt", nome: "Sport", sigla: "SPT", cor: "#D4001A", cor2: "#000000" },
  { id: "cea", nome: "Ceará", sigla: "CEA", cor: "#111111", cor2: "#FFFFFF" },
  { id: "cri", nome: "Criciúma", sigla: "CRI", cor: "#FDD100", cor2: "#000000" },
  { id: "acg", nome: "Atlético-GO", sigla: "ACG", cor: "#E30613", cor2: "#000000" },
  { id: "cui", nome: "Cuiabá", sigla: "CUI", cor: "#006837", cor2: "#F7D117" },
  { id: "goi", nome: "Goiás", sigla: "GOI", cor: "#006837", cor2: "#FFFFFF" },
  { id: "ame", nome: "América-MG", sigla: "AME", cor: "#007A33", cor2: "#000000" },
  { id: "ava", nome: "Avaí", sigla: "AVA", cor: "#005CA9", cor2: "#FFFFFF" },
  { id: "ope", nome: "Operário-PR", sigla: "OPE", cor: "#111111", cor2: "#FFFFFF" },
  { id: "pon", nome: "Ponte Preta", sigla: "PON", cor: "#111111", cor2: "#FFFFFF" },
  { id: "crb", nome: "CRB", sigla: "CRB", cor: "#E30613", cor2: "#FFFFFF" },
  { id: "pay", nome: "Paysandu", sigla: "PAY", cor: "#0088CC", cor2: "#FFFFFF" },
  { id: "cha", nome: "Chapecoense", sigla: "CHA", cor: "#007A33", cor2: "#FFFFFF" },
  { id: "gua", nome: "Guarani", sigla: "GUA", cor: "#006837", cor2: "#FFFFFF" },
  { id: "ama", nome: "Amazonas", sigla: "AMA", cor: "#F7D117", cor2: "#000000" },
  { id: "itu", nome: "Ituano", sigla: "ITU", cor: "#E30613", cor2: "#000000" },
  { id: "bru", nome: "Brusque", sigla: "BRU", cor: "#F7D117", cor2: "#006837" },
  { id: "rem", nome: "Remo", sigla: "REM", cor: "#0D2240", cor2: "#FFFFFF" }
];

const CLUBES_PERNAMBUCANO = [
  { id: "dfc", nome: "Decisão", sigla: "DFC", cor: "#1E3A8A", cor2: "#FFFFFF" },
  { id: "aam", nome: "Maguary", sigla: "AAM", cor: "#0057B8", cor2: "#FFFFFF" },
  { id: "nau", nome: "Náutico", sigla: "NAU", cor: "#E30613", cor2: "#FFFFFF" },
  { id: "ret", nome: "Retrô", sigla: "RET", cor: "#003366", cor2: "#FFD700" },
  { id: "sta", nome: "Santa Cruz", sigla: "STA", cor: "#000000", cor2: "#E30613" },
  { id: "spt", nome: "Sport", sigla: "SPT", cor: "#E30613", cor2: "#000000" },
  { id: "vit", nome: "Vitória-PE", sigla: "VIT", cor: "#0057B8", cor2: "#E30613" },
  { id: "ibi", nome: "Íbis", sigla: "IBI", cor: "#CC0000", cor2: "#000000" },
  { id: "cen", nome: "Central", sigla: "CEN", cor: "#000000", cor2: "#FFFFFF" },
  { id: "pet", nome: "Petrolina", sigla: "PET", cor: "#C8102E", cor2: "#006400" }
];

const CLUBES_PREMIER_LEAGUE = [
  { id: "ars", nome: "Arsenal", sigla: "ARS", cor: "#EF0107", cor2: "#FFFFFF" },
  { id: "avl", nome: "Aston Villa", sigla: "AVL", cor: "#670E36", cor2: "#95BFE5" },
  { id: "bou", nome: "Bournemouth", sigla: "BOU", cor: "#DA291C", cor2: "#000000" },
  { id: "bre", nome: "Brentford", sigla: "BRE", cor: "#E30613", cor2: "#FFFFFF" },
  { id: "bha", nome: "Brighton", sigla: "BHA", cor: "#0057B8", cor2: "#FFFFFF" },
  { id: "che", nome: "Chelsea", sigla: "CHE", cor: "#034694", cor2: "#FFFFFF" },
  { id: "cov", nome: "Coventry City", sigla: "COV", cor: "#00AEEF", cor2: "#002855" },
  { id: "cry", nome: "Crystal Palace", sigla: "CRY", cor: "#1B458F", cor2: "#C4122E" },
  { id: "eve", nome: "Everton", sigla: "EVE", cor: "#003399", cor2: "#FFFFFF" },
  { id: "ful", nome: "Fulham", sigla: "FUL", cor: "#111111", cor2: "#FFFFFF" },
  { id: "hul", nome: "Hull City", sigla: "HUL", cor: "#F5A12D", cor2: "#111111" },
  { id: "ips", nome: "Ipswich Town", sigla: "IPS", cor: "#0044FF", cor2: "#FFFFFF" },
  { id: "lee", nome: "Leeds United", sigla: "LEE", cor: "#FFCD00", cor2: "#1D428A" },
  { id: "liv", nome: "Liverpool", sigla: "LIV", cor: "#C8102E", cor2: "#FFFFFF" },
  { id: "mci", nome: "Manchester City", sigla: "MCI", cor: "#6CABDD", cor2: "#1C2C5B" },
  { id: "mun", nome: "Manchester United", sigla: "MUN", cor: "#DA291C", cor2: "#FBE122" },
  { id: "new", nome: "Newcastle", sigla: "NEW", cor: "#241F20", cor2: "#FFFFFF" },
  { id: "nfo", nome: "Nottingham Forest", sigla: "NFO", cor: "#DD0000", cor2: "#FFFFFF" },
  { id: "sun", nome: "Sunderland", sigla: "SUN", cor: "#EB172B", cor2: "#FFFFFF" },
  { id: "tot", nome: "Tottenham", sigla: "TOT", cor: "#132257", cor2: "#FFFFFF" }
];

const ELENCOS_ARTILHEIROS_POR_CLUBE = {
  fla: ["Pedro", "Bruno Henrique", "Arrascaeta", "Luiz Araújo", "Plata", "Gerson"],
  pal: ["Estêvão", "Flaco López", "Raphael Veiga", "Rony", "Felipe Anderson", "Maurício"],
  bot: ["Igor Jesus", "Luiz Henrique", "Savarino", "Almada", "Tiquinho Soares", "Matheus Martins"],
  for: ["Lucero", "Moisés", "Marinho", "Pikachu", "Pochettino", "Breno Lopes"],
  int: ["Borré", "Enner Valencia", "Alan Patrick", "Wesley", "Bruno Tabata", "Wanderson"],
  sao: ["Calleri", "Lucas Moura", "Luciano", "Ferreirinha", "André Silva", "Wellington Rato"],
  cor: ["Yuri Alberto", "Memphis Depay", "Garro", "Romero", "Talles Magno", "Coronado"],
  bah: ["Everaldo", "Thaciano", "Cauly", "Lucho Rodríguez", "Jean Lucas", "Biel"],
  cru: ["Matheus Pereira", "Kaio Jorge", "Gabriel Veron", "Lautaro Díaz", "Barreal", "Dinenno"],
  vas: ["Vegetti", "Coutinho", "Payet", "David", "Rayan", "Adson"],
  cam: ["Hulk", "Paulinho", "Gustavo Scarpa", "Deyverson", "Arana", "Vargas"],
  flu: ["Germán Cano", "Kauã Elias", "Jhon Arias", "Ganso", "Keno", "Serna"],
  gre: ["Braithwaite", "Cristaldo", "Soteldo", "Monsalve", "Diego Costa", "Aravena"],
  vit: ["Alerrandro", "Matheuzinho", "Osvaldo", "Janderson", "Willian Oliveira", "Zé Hugo"],
  rbb: ["Eduardo Sasha", "Helinho", "Vitinho", "Mosquera", "Lincoln", "Jhon Jhon"],
  cap: ["Pablo", "Mastriani", "Canobbio", "Zapelli", "Julimar", "Cuello"],
  san: ["Guilherme", "Wendel Silva", "Otero", "Pituca", "Furch", "Willian Bigode"],
  spt: ["Gustavo Coutinho", "Zé Roberto", "Lucas Lima", "Barletta", "Tití Ortíz", "Fabricio Domínguez"],
  cea: ["Erick Pulga", "Aylon", "Saulo Mineiro", "Lucas Mugni", "Recalde", "Barceló"],
  mir: ["Dellatorre", "Fernandinho", "Gabriel", "Chico Kim", "Iury Castilho", "Negueba"],
  juv: ["Gilberto", "Lucas Barbosa", "Nenê", "Carrillo", "Erick Farias", "Marcelinho"],
  cri: ["Bolasie", "Arthur Caíke", "Allano", "Fellipe Mateus", "Vizeu", "Marquinhos Gabriel"],
  acg: ["Luiz Fernando", "Derek", "Shaylon", "Alejo Cruz", "Janderson", "Campbell"],
  cui: ["Isidro Pitta", "Clayson", "Derik Lacerda", "Fernando Sobral", "Max", "Eliel"],
  goi: ["Thiago Galhardo", "Marcão", "Welliton", "Paulo Baya", "Rildo", "Edu"],
  ame: ["Brenner", "Fabinho", "Juninho", "Adyson", "Renato Marques", "Moisés"],
  ctb: ["Robson", "Matheus Frizzo", "Alef Manga", "Figueiredo", "Brumado", "Ronier"],
  ava: ["Vagner Love", "Hygor", "Giovanni", "Garcez", "Poveda", "Pedrinho"],
  nov: ["Neto Pessoa", "Rodolfo", "Waguininho", "Lucca", "Marlon", "Geovane"],
  vil: ["Alesson", "Henrique Almeida", "Junior Todinho", "Juan Christian", "Igor Henrique", "Emerson"],
  ope: ["Ronaldo", "Maxwell", "Boschilia", "Daniel Lima", "Rodrigo Rodrigues", "Felipe Augusto"],
  pon: ["Jeh", "Gabriel Novaes", "Elvis", "Dodô", "Iago Dias", "Renato"],
  crb: ["Anselmo Ramon", "Léo Pereira", "Gegê", "Mike", "Getúlio", "Labandeira"],
  pay: ["Nicolas", "Esli García", "Jean Dias", "Borasi", "Ruan Ribeiro", "Robinho"],
  cha: ["Mário Sérgio", "Perotti", "Giovanni Augusto", "Marcinho", "Thomás", "Italo"],
  gua: ["Caio Dantas", "João Victor", "Luan Dias", "Airton", "Bruno Mendes", "Reinaldo"],
  ama: ["Sassá", "Matheus Serafim", "Ênio", "Diego Torres", "Jô", "Luan Silva"],
  itu: ["Bruno Xavier", "Thonny Anderson", "Salatiel", "Vinícius Paiva", "Leozinho", "José Aldo"],
  bru: ["Queiróz", "Dentinho", "Keké", "Pollero", "Paulista", "Marcos Serrato"],
  rem: ["Ytalo", "Pedro Vitor", "Ribamar", "Jaderson", "Kelvin", "Marco Antônio"],
  ars: ["Bukayo Saka", "Kai Havertz", "Gabriel Martinelli", "Martin Ødegaard", "Leandro Trossard", "Declan Rice"],
  avl: ["Ollie Watkins", "Jhon Durán", "Morgan Rogers", "Youri Tielemans", "Leon Bailey", "Jacob Ramsey"],
  bou: ["Evanilson", "Justin Kluivert", "Antoine Semenyo", "Marcus Tavernier", "Ryan Christie", "Dango Ouattara"],
  bre: ["Bryan Mbeumo", "Yoane Wissa", "Kevin Schade", "Mikkel Damsgaard", "Fabio Carvalho", "Igor Thiago"],
  bha: ["Danny Welbeck", "João Pedro", "Kaoru Mitoma", "Georginio Rutter", "Yankuba Minteh", "Evan Ferguson"],
  che: ["Cole Palmer", "Nicolas Jackson", "Christopher Nkunku", "Noni Madueke", "Enzo Fernández", "Pedro Neto"],
  cov: ["Haji Wright", "Ellis Simms", "Jack Rudoni", "Brandon Thomas-Asante", "Ephron Mason-Clark", "Ben Sheaf"],
  cry: ["Jean-Philippe Mateta", "Eberechi Eze", "Eddie Nketiah", "Ismaïla Sarr", "Daichi Kamada", "Marc Guéhi"],
  eve: ["Dominic Calvert-Lewin", "Iliman Ndiaye", "Dwight McNeil", "Beto", "Jack Harrison", "Abdoulaye Doucouré"],
  ful: ["Raúl Jiménez", "Rodrigo Muniz", "Alex Iwobi", "Adama Traoré", "Emile Smith Rowe", "Harry Wilson"],
  hul: ["Liam Delap", "Abdülkadir Ömür", "Mohamed Belloumi", "Mason Burstow", "Kasey Palmer", "Marvin Mehlem"],
  ips: ["Liam Delap", "Omari Hutchinson", "Sammie Szmodics", "Jack Clarke", "George Hirst", "Conor Chaplin"],
  lee: ["Joel Piroe", "Wilfried Gnonto", "Georginio Rutter", "Daniel James", "Brenden Aaronson", "Mateo Joseph"],
  liv: ["Mohamed Salah", "Luis Díaz", "Cody Gakpo", "Diogo Jota", "Darwin Núñez", "Dominik Szoboszlai"],
  mci: ["Erling Haaland", "Phil Foden", "Jeremy Doku", "Savinho", "Bernardo Silva", "Ilkay Gündoğan"],
  mun: ["Bruno Fernandes", "Rasmus Højlund", "Alejandro Garnacho", "Amad Diallo", "Marcus Rashford", "Mason Mount"],
  new: ["Alexander Isak", "Anthony Gordon", "Harvey Barnes", "Bruno Guimarães", "Joelinton", "Sandro Tonali"],
  nfo: ["Chris Wood", "Morgan Gibbs-White", "Callum Hudson-Odoi", "Anthony Elanga", "Taiwo Awoniyi", "Jota Silva"],
  sun: ["Wilson Isidor", "Jobe Bellingham", "Romaine Mundle", "Patrick Roberts", "Aaron Connolly", "Dan Ballard"],
  tot: ["Son Heung-min", "Dominic Solanke", "James Maddison", "Dejan Kulusevski", "Brennan Johnson", "Richarlison"]
};

const USUARIOS_INICIAIS = [
  {
    id: "adm-bolao-2027",
    nome: "ADM Bolão",
    login: "adm bolao",
    senha: "Jonath@n1989",
    role: "admin",
    isAdmin: true,
    suspenso: false,
    whatsapp: "",
    telefone: "",
    clubeCoracao: "",
    foto: "",
    online: false,
    ultimoAcesso: 0
  }
];

const REGRAS_INICIAIS = {
  placarExato: 11,
  casadinha: 7,
  placarCerto: 6,
  golCerto: 1,
  placarErrado: 0,
  bonusJogoDificil: 3,
  artilheiro: 50,
  g4OrdemCorreta: 10,
  g4Aleatorio: 5,
  z4OrdemCorreta: 10,
  z4Aleatorio: 5,
  surpresaAlvo: 10,
  surpresaAleatorio: 5,
  turnoEncerrado: false,
  regulamentoExtra: [
    "Enviar as apostas surpresas até o dia 26/01/2027 às 23:59 (com ajustes permitidos até este prazo).",
    "Enviar as simulações de cada jogo até cinco minutos antes de iniciar aquela partida (trava individual por horário). Ex: Se a partida for começar às 16:30, as apostas precisam ser enviadas para o sistema via app, até às 16:25. Atenção, vamos seguir os horários oficiais definidos pela CBF / tabela oficial. Após o limite do horário, as apostas serão travadas, impedindo de qualquer pessoa manipular os placares, inclusive o ADM."
  ]
};

const PLACARES_INICIAIS_PL = {
  "PL-r16-j1": { mandante: 1, visitante: 4, encerrado: true },
  "PL-r16-j3": { mandante: 3, visitante: 0, encerrado: true },
  "PL-r16-j4": { mandante: 2, visitante: 1, encerrado: true },
  "PL-r16-j2": { mandante: 1, visitante: 1, encerrado: true },
  "PL-r16-j5": { mandante: 2, visitante: 1, encerrado: true },
  "PL-r16-j6": { mandante: 4, visitante: 0, encerrado: true },
  "PL-r16-j7": { mandante: 2, visitante: 1, encerrado: true },
  "PL-r16-j8": { mandante: 2, visitante: 2, encerrado: true },
  "PL-r16-j9": { mandante: 3, visitante: 2, encerrado: true },
  "PL-r16-j10": { mandante: 0, visitante: 2, encerrado: true },
  "PL-r17-j1": { mandante: 2, visitante: 0, encerrado: true },
  "PL-r17-j2": { mandante: 0, visitante: 2, encerrado: true },
  "PL-r17-j3": { mandante: 0, visitante: 4, encerrado: true },
  "PL-r17-j5": { mandante: 1, visitante: 0, encerrado: true },
  "PL-r17-j4": { mandante: 0, visitante: 0, encerrado: true },
  "PL-r17-j6": { mandante: 1, visitante: 1, encerrado: true },
  "PL-r17-j7": { mandante: 1, visitante: 2, encerrado: true },
  "PL-r17-j8": { mandante: 1, visitante: 3, encerrado: true },
  "PL-r17-j9": { mandante: 2, visitante: 0, encerrado: true },
  "PL-r17-j10": { mandante: 0, visitante: 1, encerrado: false },
  "PL-r18-j1": { mandante: 0, visitante: 5, encerrado: true },
  "PL-r18-j2": { mandante: 1, visitante: 1, encerrado: true },
  "PL-r18-j3": { mandante: 0, visitante: 0, encerrado: true },
  "PL-r18-j4": { mandante: 0, visitante: 2, encerrado: true },
  "PL-r18-j5": { mandante: 1, visitante: 3, encerrado: true },
  "PL-r18-j6": { mandante: 1, visitante: 2, encerrado: true },
  "PL-r18-j7": { mandante: 2, visitante: 0, encerrado: true },
  "PL-r18-j8": { mandante: 2, visitante: 2, encerrado: true },
  "PL-r18-j9": { mandante: 2, visitante: 5, encerrado: true },
  "PL-r18-j10": { mandante: 0, visitante: 4, encerrado: true }
};

function gerarPartidasIniciais() {
  const criarJogosDivisao = (clubes, prefixo) => {
    const lista = [];
    const dataBaseR1 = "2027-04-17";
    const horariosR1 = ["16:30", "16:30", "18:30", "18:30", "21:00", "16:00", "16:00", "18:30", "18:30", "20:00"];

    for (let i = 0; i < 10; i++) {
      const mandante = clubes[i * 2];
      const visitante = clubes[i * 2 + 1];
      lista.push({
        id: `${prefixo}-r1-j${i + 1}`,
        rodada: 1,
        data: dataBaseR1,
        hora: horariosR1[i],
        mandanteId: mandante.id,
        visitanteId: visitante.id,
        jogoDificil: i < 5,
        bonusExtra: i < 5 ? 3 : 0,
        adiado: false
      });
    }

    const dataBaseR2 = "2027-04-24";
    for (let i = 0; i < 10; i++) {
      const mandante = clubes[(i * 2 + 1) % 20];
      const visitante = clubes[(i * 2 + 2) % 20];
      lista.push({
        id: `${prefixo}-r2-j${i + 1}`,
        rodada: 2,
        data: dataBaseR2,
        hora: horariosR1[i],
        mandanteId: mandante.id,
        visitanteId: visitante.id,
        jogoDificil: i % 2 === 0,
        bonusExtra: i % 2 === 0 ? 3 : 0,
        adiado: false
      });
    }

    const dataBaseR3 = "2027-05-01";
    for (let i = 0; i < 10; i++) {
      const mandante = clubes[(i * 2 + 3) % 20];
      const visitante = clubes[(i * 2 + 4) % 20];
      lista.push({
        id: `${prefixo}-r3-j${i + 1}`,
        rodada: 3,
        data: dataBaseR3,
        hora: horariosR1[i],
        mandanteId: mandante.id,
        visitanteId: visitante.id,
        jogoDificil: i < 5,
        bonusExtra: i < 5 ? 3 : 0,
        adiado: false
      });
    }

    return lista;
  };

  const criarRodadasRestantesPL = () => {
    const extras = [];
    const horariosBase = ["09:30", "12:00", "12:00", "14:30", "17:00", "11:00", "13:30", "13:30", "16:00", "16:00"];
    const inicioR18 = new Date(2027, 0, 2);

    for (let rodada = 18; rodada <= 38; rodada++) {
      const base = new Date(
        inicioR18.getFullYear(),
        inicioR18.getMonth(),
        inicioR18.getDate() + (rodada - 18) * 7
      );
      const desloc = ((rodada - 18) * 3) % CLUBES_PREMIER_LEAGUE.length;

      for (let i = 0; i < 10; i++) {
        const idxM = (i * 2 + desloc) % CLUBES_PREMIER_LEAGUE.length;
        let idxV = (i * 2 + 1 + desloc) % CLUBES_PREMIER_LEAGUE.length;
        if (idxM === idxV) idxV = (idxV + 1) % CLUBES_PREMIER_LEAGUE.length;

        const dRef = i >= 5 ? new Date(base.getFullYear(), base.getMonth(), base.getDate() + 1) : base;
        const dataFmt = `${dRef.getFullYear()}-${String(dRef.getMonth() + 1).padStart(2, "0")}-${String(
          dRef.getDate()
        ).padStart(2, "0")}`;
        const ehDificil = i < 5;

        extras.push({
          id: `PL-r${rodada}-j${i + 1}`,
          rodada,
          data: dataFmt,
          hora: horariosBase[i],
          mandanteId: CLUBES_PREMIER_LEAGUE[idxM].id,
          visitanteId: CLUBES_PREMIER_LEAGUE[idxV].id,
          jogoDificil: ehDificil,
          bonusExtra: ehDificil ? 3 : 0,
          adiado: false
        });
      }
    }
    return extras;
  };

  const partidasPremierLeague = [
    // Rodada 16 (Oficial - 19 a 21/12/2026 - Horário de Brasília)
    { id: "PL-r16-j1", rodada: 16, data: "2026-12-19", hora: "09:30", mandanteId: "bre", visitanteId: "new", jogoDificil: true, bonusExtra: 3, adiado: false },
    { id: "PL-r16-j2", rodada: 16, data: "2026-12-19", hora: "12:00", mandanteId: "bou", visitanteId: "cov", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r16-j3", rodada: 16, data: "2026-12-19", hora: "12:00", mandanteId: "lee", visitanteId: "ful", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r16-j4", rodada: 16, data: "2026-12-19", hora: "12:00", mandanteId: "mci", visitanteId: "hul", jogoDificil: true, bonusExtra: 3, adiado: false },
    { id: "PL-r16-j5", rodada: 16, data: "2026-12-19", hora: "14:30", mandanteId: "liv", visitanteId: "tot", jogoDificil: true, bonusExtra: 3, adiado: false },
    { id: "PL-r16-j6", rodada: 16, data: "2026-12-20", hora: "11:00", mandanteId: "bha", visitanteId: "ips", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r16-j7", rodada: 16, data: "2026-12-20", hora: "11:00", mandanteId: "nfo", visitanteId: "eve", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r16-j8", rodada: 16, data: "2026-12-20", hora: "11:00", mandanteId: "sun", visitanteId: "cry", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r16-j9", rodada: 16, data: "2026-12-20", hora: "13:30", mandanteId: "ars", visitanteId: "mun", jogoDificil: true, bonusExtra: 3, adiado: false },
    { id: "PL-r16-j10", rodada: 16, data: "2026-12-21", hora: "17:00", mandanteId: "che", visitanteId: "avl", jogoDificil: true, bonusExtra: 3, adiado: false },

    // Rodada 17 (Boxing Day - 26 e 27/12/2026 - Horário de Brasília)
    { id: "PL-r17-j1", rodada: 17, data: "2026-12-26", hora: "09:30", mandanteId: "avl", visitanteId: "lee", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r17-j2", rodada: 17, data: "2026-12-26", hora: "12:00", mandanteId: "eve", visitanteId: "sun", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r17-j3", rodada: 17, data: "2026-12-26", hora: "12:00", mandanteId: "ful", visitanteId: "bha", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r17-j4", rodada: 17, data: "2026-12-26", hora: "12:00", mandanteId: "ips", visitanteId: "bre", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r17-j5", rodada: 17, data: "2026-12-26", hora: "12:00", mandanteId: "tot", visitanteId: "bou", jogoDificil: true, bonusExtra: 3, adiado: false },
    { id: "PL-r17-j6", rodada: 17, data: "2026-12-26", hora: "14:30", mandanteId: "hul", visitanteId: "liv", jogoDificil: true, bonusExtra: 3, adiado: false },
    { id: "PL-r17-j7", rodada: 17, data: "2026-12-26", hora: "17:00", mandanteId: "new", visitanteId: "mci", jogoDificil: true, bonusExtra: 3, adiado: false },
    { id: "PL-r17-j8", rodada: 17, data: "2026-12-27", hora: "11:00", mandanteId: "cov", visitanteId: "che", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r17-j9", rodada: 17, data: "2026-12-27", hora: "13:30", mandanteId: "mun", visitanteId: "nfo", jogoDificil: true, bonusExtra: 3, adiado: false },
    { id: "PL-r17-j10", rodada: 17, data: "2026-12-27", hora: "16:00", mandanteId: "cry", visitanteId: "ars", jogoDificil: true, bonusExtra: 3, adiado: false },

    // Rodada 18 (Oficial - 29 e 30/12/2026 - Horário de Brasília)
    { id: "PL-r18-j1", rodada: 18, data: "2026-12-29", hora: "16:30", mandanteId: "hul", visitanteId: "lee", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r18-j2", rodada: 18, data: "2026-12-29", hora: "16:30", mandanteId: "tot", visitanteId: "bha", jogoDificil: true, bonusExtra: 3, adiado: false },
    { id: "PL-r18-j3", rodada: 18, data: "2026-12-29", hora: "17:15", mandanteId: "eve", visitanteId: "mci", jogoDificil: true, bonusExtra: 3, adiado: false },
    { id: "PL-r18-j4", rodada: 18, data: "2026-12-30", hora: "16:30", mandanteId: "cry", visitanteId: "bou", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r18-j5", rodada: 18, data: "2026-12-30", hora: "16:30", mandanteId: "cov", visitanteId: "bre", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r18-j6", rodada: 18, data: "2026-12-30", hora: "16:30", mandanteId: "ful", visitanteId: "ars", jogoDificil: true, bonusExtra: 3, adiado: false },
    { id: "PL-r18-j7", rodada: 18, data: "2026-12-30", hora: "16:30", mandanteId: "mun", visitanteId: "sun", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r18-j8", rodada: 18, data: "2026-12-30", hora: "16:30", mandanteId: "new", visitanteId: "nfo", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r18-j9", rodada: 18, data: "2026-12-30", hora: "17:15", mandanteId: "avl", visitanteId: "liv", jogoDificil: true, bonusExtra: 3, adiado: false },
    { id: "PL-r18-j10", rodada: 18, data: "2026-12-30", hora: "17:15", mandanteId: "ips", visitanteId: "che", jogoDificil: true, bonusExtra: 3, adiado: false },

    // Rodada 19 (Oficial - 01 a 03/01/2027 - Horário de Brasília)
    { id: "PL-r19-j1", rodada: 19, data: "2027-01-01", hora: "17:00", mandanteId: "lee", visitanteId: "eve", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r19-j2", rodada: 19, data: "2027-01-02", hora: "09:30", mandanteId: "bha", visitanteId: "mun", jogoDificil: true, bonusExtra: 3, adiado: false },
    { id: "PL-r19-j3", rodada: 19, data: "2027-01-02", hora: "12:00", mandanteId: "sun", visitanteId: "hul", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r19-j4", rodada: 19, data: "2027-01-02", hora: "12:00", mandanteId: "ars", visitanteId: "ips", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r19-j5", rodada: 19, data: "2027-01-02", hora: "12:00", mandanteId: "liv", visitanteId: "cov", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r19-j6", rodada: 19, data: "2027-01-02", hora: "12:00", mandanteId: "bre", visitanteId: "cry", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r19-j7", rodada: 19, data: "2027-01-02", hora: "12:00", mandanteId: "nfo", visitanteId: "ful", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r19-j8", rodada: 19, data: "2027-01-02", hora: "14:30", mandanteId: "bou", visitanteId: "avl", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r19-j9", rodada: 19, data: "2027-01-03", hora: "11:00", mandanteId: "che", visitanteId: "new", jogoDificil: true, bonusExtra: 3, adiado: false },
    { id: "PL-r19-j10", rodada: 19, data: "2027-01-03", hora: "13:30", mandanteId: "mci", visitanteId: "tot", jogoDificil: true, bonusExtra: 3, adiado: false },

    // Rodada 20 (Oficial - 05 a 07/01/2027 - Horário de Brasília)
    { id: "PL-r20-j1", rodada: 20, data: "2027-01-05", hora: "16:30", mandanteId: "nfo", visitanteId: "hul", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r20-j2", rodada: 20, data: "2027-01-05", hora: "16:30", mandanteId: "ars", visitanteId: "bre", jogoDificil: true, bonusExtra: 3, adiado: false },
    { id: "PL-r20-j3", rodada: 20, data: "2027-01-05", hora: "16:30", mandanteId: "bha", visitanteId: "bou", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r20-j4", rodada: 20, data: "2027-01-05", hora: "16:30", mandanteId: "eve", visitanteId: "avl", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r20-j5", rodada: 20, data: "2027-01-05", hora: "17:15", mandanteId: "sun", visitanteId: "liv", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r20-j6", rodada: 20, data: "2027-01-06", hora: "16:30", mandanteId: "ips", visitanteId: "cov", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r20-j7", rodada: 20, data: "2027-01-06", hora: "16:30", mandanteId: "ful", visitanteId: "tot", jogoDificil: true, bonusExtra: 3, adiado: false },
    { id: "PL-r20-j8", rodada: 20, data: "2027-01-06", hora: "16:30", mandanteId: "cry", visitanteId: "che", jogoDificil: true, bonusExtra: 3, adiado: false },
    { id: "PL-r20-j9", rodada: 20, data: "2027-01-06", hora: "17:15", mandanteId: "lee", visitanteId: "mci", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r20-j10", rodada: 20, data: "2027-01-07", hora: "17:00", mandanteId: "mun", visitanteId: "new", jogoDificil: true, bonusExtra: 3, adiado: false },

    // Rodada 21 (Oficial - 16 a 18/01/2027 - Horário de Brasília)
    { id: "PL-r21-j1", rodada: 21, data: "2027-01-16", hora: "09:30", mandanteId: "cov", visitanteId: "eve", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r21-j2", rodada: 21, data: "2027-01-16", hora: "12:00", mandanteId: "liv", visitanteId: "cry", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r21-j3", rodada: 21, data: "2027-01-16", hora: "12:00", mandanteId: "new", visitanteId: "ful", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r21-j4", rodada: 21, data: "2027-01-16", hora: "12:00", mandanteId: "hul", visitanteId: "ars", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r21-j5", rodada: 21, data: "2027-01-16", hora: "12:00", mandanteId: "mci", visitanteId: "nfo", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r21-j6", rodada: 21, data: "2027-01-16", hora: "12:00", mandanteId: "che", visitanteId: "sun", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r21-j7", rodada: 21, data: "2027-01-16", hora: "14:30", mandanteId: "avl", visitanteId: "mun", jogoDificil: true, bonusExtra: 3, adiado: false },
    { id: "PL-r21-j8", rodada: 21, data: "2027-01-17", hora: "11:00", mandanteId: "bou", visitanteId: "ips", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r21-j9", rodada: 21, data: "2027-01-17", hora: "13:30", mandanteId: "tot", visitanteId: "lee", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r21-j10", rodada: 21, data: "2027-01-18", hora: "17:00", mandanteId: "bre", visitanteId: "bha", jogoDificil: true, bonusExtra: 3, adiado: false },

    // Rodada 22 (Oficial - 23 a 25/01/2027 - Horário de Brasília)
    { id: "PL-r22-j1", rodada: 22, data: "2027-01-23", hora: "12:00", mandanteId: "ips", visitanteId: "hul", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r22-j2", rodada: 22, data: "2027-01-23", hora: "12:00", mandanteId: "ful", visitanteId: "avl", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r22-j3", rodada: 22, data: "2027-01-23", hora: "14:30", mandanteId: "ars", visitanteId: "new", jogoDificil: true, bonusExtra: 3, adiado: false },
    { id: "PL-r22-j4", rodada: 22, data: "2027-01-23", hora: "17:00", mandanteId: "bha", visitanteId: "mci", jogoDificil: true, bonusExtra: 3, adiado: false },
    { id: "PL-r22-j5", rodada: 22, data: "2027-01-24", hora: "11:00", mandanteId: "cry", visitanteId: "tot", jogoDificil: true, bonusExtra: 3, adiado: false },
    { id: "PL-r22-j6", rodada: 22, data: "2027-01-24", hora: "11:00", mandanteId: "sun", visitanteId: "cov", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r22-j7", rodada: 22, data: "2027-01-24", hora: "11:00", mandanteId: "eve", visitanteId: "bre", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r22-j8", rodada: 22, data: "2027-01-24", hora: "11:00", mandanteId: "nfo", visitanteId: "bou", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r22-j9", rodada: 22, data: "2027-01-24", hora: "13:30", mandanteId: "mun", visitanteId: "liv", jogoDificil: true, bonusExtra: 3, adiado: false },
    { id: "PL-r22-j10", rodada: 22, data: "2027-01-25", hora: "17:00", mandanteId: "lee", visitanteId: "che", jogoDificil: false, bonusExtra: 0, adiado: false },

    // Rodada 23 (Oficial - 30/01 a 01/02/2027 - Horário de Brasília)
    { id: "PL-r23-j1", rodada: 23, data: "2027-01-30", hora: "09:30", mandanteId: "liv", visitanteId: "eve", jogoDificil: true, bonusExtra: 3, adiado: false },
    { id: "PL-r23-j2", rodada: 23, data: "2027-01-30", hora: "12:00", mandanteId: "new", visitanteId: "bha", jogoDificil: true, bonusExtra: 3, adiado: false },
    { id: "PL-r23-j3", rodada: 23, data: "2027-01-30", hora: "12:00", mandanteId: "avl", visitanteId: "ips", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r23-j4", rodada: 23, data: "2027-01-30", hora: "14:30", mandanteId: "che", visitanteId: "nfo", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r23-j5", rodada: 23, data: "2027-01-31", hora: "11:00", mandanteId: "tot", visitanteId: "sun", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r23-j6", rodada: 23, data: "2027-01-31", hora: "11:00", mandanteId: "hul", visitanteId: "cry", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r23-j7", rodada: 23, data: "2027-01-31", hora: "11:00", mandanteId: "cov", visitanteId: "lee", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r23-j8", rodada: 23, data: "2027-01-31", hora: "11:00", mandanteId: "bou", visitanteId: "ful", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r23-j9", rodada: 23, data: "2027-01-31", hora: "13:30", mandanteId: "mci", visitanteId: "ars", jogoDificil: true, bonusExtra: 3, adiado: false },
    { id: "PL-r23-j10", rodada: 23, data: "2027-02-01", hora: "17:00", mandanteId: "bre", visitanteId: "mun", jogoDificil: true, bonusExtra: 3, adiado: false },

    // Rodada 24 (Oficial - 05 a 07/02/2027 - Horário de Brasília; "A confirmar" = 12:00)
    { id: "PL-r24-j1", rodada: 24, data: "2027-02-05", hora: "17:00", mandanteId: "lee", visitanteId: "bou", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r24-j2", rodada: 24, data: "2027-02-06", hora: "09:30", mandanteId: "ips", visitanteId: "tot", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r24-j3", rodada: 24, data: "2027-02-06", hora: "12:00", mandanteId: "cry", visitanteId: "cov", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r24-j4", rodada: 24, data: "2027-02-06", hora: "12:00", mandanteId: "nfo", visitanteId: "bre", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r24-j5", rodada: 24, data: "2027-02-06", hora: "12:00", mandanteId: "sun", visitanteId: "avl", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r24-j6", rodada: 24, data: "2027-02-06", hora: "12:00", mandanteId: "bha", visitanteId: "hul", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r24-j7", rodada: 24, data: "2027-02-06", hora: "14:30", mandanteId: "mun", visitanteId: "che", jogoDificil: true, bonusExtra: 3, adiado: false },
    { id: "PL-r24-j8", rodada: 24, data: "2027-02-07", hora: "11:00", mandanteId: "eve", visitanteId: "new", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r24-j9", rodada: 24, data: "2027-02-07", hora: "11:00", mandanteId: "ful", visitanteId: "mci", jogoDificil: false, bonusExtra: 0, adiado: false },
    { id: "PL-r24-j10", rodada: 24, data: "2027-02-07", hora: "13:30", mandanteId: "ars", visitanteId: "liv", jogoDificil: true, bonusExtra: 3, adiado: false },

    ...criarRodadasRestantesPL()
  ];

  return {
    A: criarJogosDivisao(CLUBES_SERIE_A, "A"),
    B: criarJogosDivisao(CLUBES_SERIE_B, "B"),
    PL: partidasPremierLeague,
    PE: [
      // 1ª Rodada
      { id: "PE-r1-j1", rodada: 1, data: "2027-01-02", hora: "16:30", mandanteId: "spt", visitanteId: "dfc", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r1-j2", rodada: 1, data: "2027-01-02", hora: "19:00", mandanteId: "ibi", visitanteId: "aam", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r1-j3", rodada: 1, data: "2027-01-03", hora: "16:00", mandanteId: "pet", visitanteId: "sta", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r1-j4", rodada: 1, data: "2027-01-03", hora: "18:15", mandanteId: "nau", visitanteId: "cen", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r1-j5", rodada: 1, data: "2027-01-03", hora: "20:30", mandanteId: "ret", visitanteId: "vit", jogoDificil: false, bonusExtra: 0, adiado: false },
      // 2ª Rodada
      { id: "PE-r2-j1", rodada: 2, data: "2027-01-06", hora: "18:30", mandanteId: "aam", visitanteId: "pet", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r2-j2", rodada: 2, data: "2027-01-06", hora: "20:30", mandanteId: "cen", visitanteId: "sta", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r2-j3", rodada: 2, data: "2027-01-07", hora: "19:00", mandanteId: "vit", visitanteId: "spt", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r2-j4", rodada: 2, data: "2027-01-07", hora: "21:00", mandanteId: "nau", visitanteId: "ret", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r2-j5", rodada: 2, data: "2027-02-06", hora: "17:00", mandanteId: "dfc", visitanteId: "ibi", jogoDificil: false, bonusExtra: 0, adiado: false },
      // 3ª Rodada
      { id: "PE-r3-j1", rodada: 3, data: "2027-01-09", hora: "16:30", mandanteId: "sta", visitanteId: "aam", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r3-j2", rodada: 3, data: "2027-01-09", hora: "19:00", mandanteId: "dfc", visitanteId: "cen", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r3-j3", rodada: 3, data: "2027-01-10", hora: "16:00", mandanteId: "ibi", visitanteId: "vit", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r3-j4", rodada: 3, data: "2027-01-10", hora: "18:00", mandanteId: "spt", visitanteId: "nau", jogoDificil: true, bonusExtra: 3, adiado: false },
      { id: "PE-r3-j5", rodada: 3, data: "2027-01-10", hora: "20:00", mandanteId: "ret", visitanteId: "pet", jogoDificil: false, bonusExtra: 0, adiado: false },
      // 4ª Rodada
      { id: "PE-r4-j1", rodada: 4, data: "2027-01-12", hora: "20:00", mandanteId: "cen", visitanteId: "aam", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r4-j2", rodada: 4, data: "2027-01-13", hora: "17:30", mandanteId: "pet", visitanteId: "ibi", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r4-j3", rodada: 4, data: "2027-01-13", hora: "19:30", mandanteId: "vit", visitanteId: "sta", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r4-j4", rodada: 4, data: "2027-01-13", hora: "21:30", mandanteId: "spt", visitanteId: "ret", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r4-j5", rodada: 4, data: "2027-01-14", hora: "20:00", mandanteId: "nau", visitanteId: "dfc", jogoDificil: false, bonusExtra: 0, adiado: false },
      // 5ª Rodada
      { id: "PE-r5-j1", rodada: 5, data: "2027-01-16", hora: "16:30", mandanteId: "sta", visitanteId: "spt", jogoDificil: true, bonusExtra: 3, adiado: false },
      { id: "PE-r5-j2", rodada: 5, data: "2027-01-16", hora: "19:00", mandanteId: "ibi", visitanteId: "cen", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r5-j3", rodada: 5, data: "2027-01-17", hora: "16:00", mandanteId: "aam", visitanteId: "vit", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r5-j4", rodada: 5, data: "2027-01-17", hora: "18:00", mandanteId: "nau", visitanteId: "pet", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r5-j5", rodada: 5, data: "2027-01-17", hora: "20:00", mandanteId: "dfc", visitanteId: "ret", jogoDificil: false, bonusExtra: 0, adiado: false },
      // 6ª Rodada
      { id: "PE-r6-j1", rodada: 6, data: "2027-01-20", hora: "17:30", mandanteId: "aam", visitanteId: "dfc", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r6-j2", rodada: 6, data: "2027-01-20", hora: "19:30", mandanteId: "vit", visitanteId: "nau", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r6-j3", rodada: 6, data: "2027-01-20", hora: "21:30", mandanteId: "sta", visitanteId: "ibi", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r6-j4", rodada: 6, data: "2027-01-21", hora: "18:00", mandanteId: "ret", visitanteId: "cen", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r6-j5", rodada: 6, data: "2027-01-21", hora: "20:00", mandanteId: "pet", visitanteId: "spt", jogoDificil: false, bonusExtra: 0, adiado: false },
      // 7ª Rodada
      { id: "PE-r7-j1", rodada: 7, data: "2027-01-23", hora: "16:30", mandanteId: "nau", visitanteId: "sta", jogoDificil: true, bonusExtra: 3, adiado: false },
      { id: "PE-r7-j2", rodada: 7, data: "2027-01-23", hora: "19:00", mandanteId: "dfc", visitanteId: "vit", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r7-j3", rodada: 7, data: "2027-01-24", hora: "16:00", mandanteId: "ret", visitanteId: "aam", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r7-j4", rodada: 7, data: "2027-01-24", hora: "18:00", mandanteId: "spt", visitanteId: "ibi", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r7-j5", rodada: 7, data: "2027-01-24", hora: "20:00", mandanteId: "cen", visitanteId: "pet", jogoDificil: false, bonusExtra: 0, adiado: false },
      // 8ª Rodada
      { id: "PE-r8-j1", rodada: 8, data: "2027-01-30", hora: "16:30", mandanteId: "spt", visitanteId: "aam", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r8-j2", rodada: 8, data: "2027-01-30", hora: "19:00", mandanteId: "dfc", visitanteId: "pet", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r8-j3", rodada: 8, data: "2027-01-31", hora: "16:00", mandanteId: "vit", visitanteId: "cen", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r8-j4", rodada: 8, data: "2027-01-31", hora: "18:00", mandanteId: "sta", visitanteId: "ret", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r8-j5", rodada: 8, data: "2027-02-01", hora: "20:00", mandanteId: "ibi", visitanteId: "nau", jogoDificil: false, bonusExtra: 0, adiado: false },
      // 9ª Rodada
      { id: "PE-r9-j1", rodada: 9, data: "2027-02-14", hora: "18:00", mandanteId: "ret", visitanteId: "ibi", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r9-j2", rodada: 9, data: "2027-02-14", hora: "18:00", mandanteId: "sta", visitanteId: "dfc", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r9-j3", rodada: 9, data: "2027-02-14", hora: "18:00", mandanteId: "aam", visitanteId: "nau", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r9-j4", rodada: 9, data: "2027-02-14", hora: "18:00", mandanteId: "cen", visitanteId: "spt", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PE-r9-j5", rodada: 9, data: "2027-02-14", hora: "18:00", mandanteId: "pet", visitanteId: "vit", jogoDificil: false, bonusExtra: 0, adiado: false }
    ]
  };
}

const PARTIDAS_INICIAIS = gerarPartidasIniciais();

const R17_OFICIAL_PL = [
  { id: "PL-r17-j1", rodada: 17, data: "2026-12-26", hora: "09:30", mandanteId: "avl", visitanteId: "lee", jogoDificil: false, bonusExtra: 0, adiado: false },
  { id: "PL-r17-j2", rodada: 17, data: "2026-12-26", hora: "12:00", mandanteId: "eve", visitanteId: "sun", jogoDificil: false, bonusExtra: 0, adiado: false },
  { id: "PL-r17-j3", rodada: 17, data: "2026-12-26", hora: "12:00", mandanteId: "ful", visitanteId: "bha", jogoDificil: false, bonusExtra: 0, adiado: false },
  { id: "PL-r17-j4", rodada: 17, data: "2026-12-26", hora: "12:00", mandanteId: "ips", visitanteId: "bre", jogoDificil: false, bonusExtra: 0, adiado: false },
  { id: "PL-r17-j5", rodada: 17, data: "2026-12-26", hora: "12:00", mandanteId: "tot", visitanteId: "bou", jogoDificil: true, bonusExtra: 3, adiado: false },
  { id: "PL-r17-j6", rodada: 17, data: "2026-12-26", hora: "14:30", mandanteId: "hul", visitanteId: "liv", jogoDificil: true, bonusExtra: 3, adiado: false },
  { id: "PL-r17-j7", rodada: 17, data: "2026-12-26", hora: "17:00", mandanteId: "new", visitanteId: "mci", jogoDificil: true, bonusExtra: 3, adiado: false },
  { id: "PL-r17-j8", rodada: 17, data: "2026-12-27", hora: "11:00", mandanteId: "cov", visitanteId: "che", jogoDificil: false, bonusExtra: 0, adiado: false },
  { id: "PL-r17-j9", rodada: 17, data: "2026-12-27", hora: "13:30", mandanteId: "mun", visitanteId: "nfo", jogoDificil: true, bonusExtra: 3, adiado: false },
  { id: "PL-r17-j10", rodada: 17, data: "2026-12-27", hora: "16:00", mandanteId: "cry", visitanteId: "ars", jogoDificil: true, bonusExtra: 3, adiado: false }
];

function aplicarR17Oficial(listaPL) {
  const base = Array.isArray(listaPL) ? listaPL : [];
  const outros = base.filter((p) => Number(p.rodada) !== 17);
  return [...outros, ...R17_OFICIAL_PL].sort((a, b) => Number(a.rodada) - Number(b.rodada) || a.id.localeCompare(b.id));
}

const GABARITO_OFICIAL_INICIAL = {
  A: {
    g4: ["fla", "pal", "for", "cru"],
    z4: ["nov", "juv", "vil", "mir"],
    artilheiroClube: "fla",
    artilheiroNome: "Pedro"
  },
  B: {
    g4: ["bot", "int", "spt", "cea"],
    z4: ["bru", "rem", "itu", "ama"],
    artilheiroClube: "bot",
    artilheiroNome: "Igor Jesus"
  },
  PL: {
    g4: ["ars", "mci", "bha", "liv"],
    z4: ["mun", "ful", "ips", "cry"],
    artilheiroClube: "mci",
    artilheiroNome: "Erling Haaland"
  }
};

// ============================================================================
// FUNÇÕES DE SINCRONIZAÇÃO COM SUPABASE (REST API)
// ============================================================================
async function buscarEstadoSupabase() {
  if (!SUPABASE_CONFIGURADO) return null;
  const url = `${SUPABASE_URL}/rest/v1/bolao_estado_2027?id=eq.${encodeURIComponent(
    SUPABASE_ROW_ID
  )}&select=dados,updated_at`;
  const resp = await fetch(url, {
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`
    }
  });
  if (!resp.ok) return null;
  const rows = await resp.json();
  if (!Array.isArray(rows) || rows.length === 0) return null;
  return rows[0]?.dados || null;
}

let _supabaseSaveEmAndamento = false;
let _supabaseUltimoSaveTs = 0;

async function salvarEstadoSupabase(payloadDados) {
  if (!SUPABASE_CONFIGURADO) return false;
  const agoraSave = Date.now();
  if (_supabaseSaveEmAndamento || (agoraSave - _supabaseUltimoSaveTs < 2000)) {
    return false;
  }
  _supabaseSaveEmAndamento = true;
  _supabaseUltimoSaveTs = agoraSave;
  try {
    const url = `${SUPABASE_URL}/rest/v1/bolao_estado_2027?on_conflict=id`;
    const resp = await fetch(url, {
      method: "POST",
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates,return=minimal"
      },
      body: JSON.stringify([
        {
          id: SUPABASE_ROW_ID,
          dados: payloadDados,
          updated_at: new Date().toISOString()
        }
      ])
    });
    if (!resp.ok) {
      const detalhe = await resp.text().catch(() => "");
      console.error("Supabase POST falhou:", resp.status, detalhe);
      return false;
    }
    return true;
  } catch (err) {
    console.error("Erro ao sincronizar Supabase:", err);
    return false;
  } finally {
    _supabaseSaveEmAndamento = false;
  }
}

// ============================================================================
// FUNÇÕES UTILITÁRIAS DE CÁLCULO, HORÁRIO E FORMATAÇÃO
// ============================================================================
function ehPlacarPreenchido(val) {
  return val !== "" && val !== null && val !== undefined && !Number.isNaN(Number(val));
}

function obterIniciais(nomeCompleto = "") {
  const partes = nomeCompleto.trim().split(/\s+/).filter(Boolean);
  if (partes.length === 0) return "BA";
  if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
  return `${partes[0][0]}${partes[partes.length - 1][0]}`.toUpperCase();
}

function formatarCelular(valor) {
  const nums = (valor || "").replace(/\D/g, "").slice(0, 11);
  if (nums.length <= 2) return nums;
  if (nums.length <= 7) return `(${nums.slice(0, 2)}) ${nums.slice(2)}`;
  return `(${nums.slice(0, 2)}) ${nums.slice(2, 7)}-${nums.slice(7)}`;
}

function jogoTravado(jogo, agoraTimestamp) {
  if (!jogo || !jogo.data || !jogo.hora) return false;
  const inicioMs = new Date(`${jogo.data}T${jogo.hora}:00-03:00`).getTime();
  if (Number.isNaN(inicioMs)) return false;
  const limiteMs = inicioMs - 5 * 60 * 1000;
  return agoraTimestamp >= limiteMs;
}
function jogoPL16Travado(jogo, agoraTimestamp) {
  if (!jogo?.id) return false;
  if (["PL-r16-j1", "PL-r16-j2", "PL-r16-j3", "PL-r16-j4", "PL-r16-j5"].includes(jogo.id)) {
    return true;
  }
  if (!jogo?.data || !jogo?.hora) return false;
  const dt = new Date(`${jogo.data}T${jogo.hora}:00-03:00`).getTime();
  if (Number.isNaN(dt)) return false;
  return agoraTimestamp >= dt - 5 * 60 * 1000;
}

function verificarPrazoRodadaCBF(partidasDivisao, numeroRodada, agoraTimestamp) {
  // Exceção temporária: Premier League Rodada 16 libera jogos de 20/12 (até 10:55) e 21/12 (até 16:55)
  const ehPLR16 = (partidasDivisao || []).some((p) => String(p?.id || "").startsWith("PL-r16-")) && Number(numeroRodada) === 16;
  if (ehPLR16) {
    const limiteFinalPL16 = new Date("2026-12-21T16:55:00-03:00").getTime();
    return {
      travado: agoraTimestamp >= limiteFinalPL16,
      limiteMs: limiteFinalPL16
    };
  }
  const jogosRodada = (partidasDivisao || []).filter((p) => p.rodada === numeroRodada && !p.adiado);
  if (jogosRodada.length === 0) {
    return { travado: false, limiteTexto: "Sem horário definido", primeiraPartidaTexto: "--" };
  }

  let menorTimestamp = Infinity;
  let primeiraDataHoraStr = "";

  jogosRodada.forEach((p) => {
    if (p.data && p.hora) {
      const ts = new Date(`${p.data}T${p.hora}:00`).getTime();
      if (!Number.isNaN(ts) && ts < menorTimestamp) {
        menorTimestamp = ts;
        const [ano, mes, dia] = p.data.split("-");
        primeiraDataHoraStr = `${dia}/${mes}/${ano} às ${p.hora}`;
      }
    }
  });

  if (menorTimestamp === Infinity) {
    return { travado: false, limiteTexto: "Aberto", primeiraPartidaTexto: "--" };
  }

  const limiteMs = menorTimestamp - 5 * 60 * 1000;
  const limiteDate = new Date(limiteMs);
  const hh = String(limiteDate.getHours()).padStart(2, "0");
  const mm = String(limiteDate.getMinutes()).padStart(2, "0");
  const dd = String(limiteDate.getDate()).padStart(2, "0");
  const mo = String(limiteDate.getMonth() + 1).padStart(2, "0");

  return {
    travado: agoraTimestamp >= limiteMs,
    limiteTexto: `${dd}/${mo} às ${hh}:${mm}`,
    primeiraPartidaTexto: primeiraDataHoraStr
  };
}

function calcularPontosPartida(palpite, real, jogo, regras) {
  if (!palpite || !real) return { pontos: 0, tipo: "pendente" };
  if (!ehPlacarPreenchido(palpite.mandante) || !ehPlacarPreenchido(palpite.visitante)) {
    return { pontos: 0, tipo: "pendente" };
  }
  if (!ehPlacarPreenchido(real.mandante) || !ehPlacarPreenchido(real.visitante)) {
    return { pontos: 0, tipo: "pendente" };
  }

  const pm = Number(palpite.mandante);
  const pv = Number(palpite.visitante);
  const rm = Number(real.mandante);
  const rv = Number(real.visitante);

  const bonus = jogo?.jogoDificil ? Number(jogo?.bonusExtra ?? regras.bonusJogoDificil ?? 3) : 0;

  if (pm === rm && pv === rv) {
    return { pontos: Number(regras.placarExato) + bonus, tipo: "exato" };
  }

  const resPalpite = pm > pv ? "M" : pm < pv ? "V" : "E";
  const resReal = rm > rv ? "M" : rm < rv ? "V" : "E";
  const acertouResultado = resPalpite === resReal;
  const acertouUmGol = pm === rm || pv === rv;

  if (acertouResultado && acertouUmGol) {
    return { pontos: Number(regras.casadinha) + bonus, tipo: "casadinha" };
  }

  if (acertouResultado) {
    return { pontos: Number(regras.placarCerto) + bonus, tipo: "certo" };
  }

  if (acertouUmGol) {
    return { pontos: 1, tipo: "gol" };
  }

  return { pontos: Number(regras.placarErrado || 0), tipo: "errado" };
}

function calcularPontosSurpresas(aposta, gabarito, regras) {
  if (!aposta || !gabarito) return { total: 0, alvos: 0, aleatorios: 0 };

  let total = 0;
  let alvos = 0;
  let aleatorios = 0;

  const ptsG4Exato = Number(regras?.g4OrdemCorreta ?? regras?.surpresaAlvo ?? 10);
  const ptsG4Aleat = Number(regras?.g4Aleatorio ?? regras?.surpresaAleatorio ?? 5);
  const ptsZ4Exato = Number(regras?.z4OrdemCorreta ?? regras?.surpresaAlvo ?? 10);
  const ptsZ4Aleat = Number(regras?.z4Aleatorio ?? regras?.surpresaAleatorio ?? 5);
  const ptsArtilheiro = Number(regras?.artilheiro ?? 50);

  const g4Palpite = aposta.g4 || [];
  const g4Real = gabarito.g4 || [];
  g4Palpite.forEach((clubeId, idx) => {
    if (!clubeId) return;
    if (g4Real[idx] === clubeId) {
      alvos += 1;
      total += ptsG4Exato;
    } else if (g4Real.includes(clubeId)) {
      aleatorios += 1;
      total += ptsG4Aleat;
    }
  });

  const z4Palpite = aposta.z4 || [];
  const z4Real = gabarito.z4 || [];
  z4Palpite.forEach((clubeId, idx) => {
    if (!clubeId) return;
    if (z4Real[idx] === clubeId) {
      alvos += 1;
      total += ptsZ4Exato;
    } else if (z4Real.includes(clubeId)) {
      aleatorios += 1;
      total += ptsZ4Aleat;
    }
  });

  if (
    aposta.artilheiroNome &&
    gabarito.artilheiroNome &&
    aposta.artilheiroNome.trim().toLowerCase() === gabarito.artilheiroNome.trim().toLowerCase()
  ) {
    alvos += 1;
    total += ptsArtilheiro;
  }

  return { total, alvos, aleatorios };
}
const ehCompetidorElegivel = (u) => {
  if (!u) return false;
  if (u.isAdmin === true || u.naoCompetidor === true) return false;
  const role = String(u.role || u.perfil || "").toLowerCase();
  return role !== "admin" && role !== "adm";
};

function calcularTabelaClassificacao(clubes, partidasDivisao, placaresReaisDivisao) {
  const mapa = {};
  clubes.forEach((c) => {
    mapa[c.id] = {
      ...c,
      pts: 0,
      pj: 0,
      vit: 0,
      emp: 0,
      der: 0,
      gp: 0,
      gc: 0,
      sg: 0
    };
  });

  (partidasDivisao || []).forEach((p) => {
    const real = placaresReaisDivisao?.[p.id];
    if (!real || !ehPlacarPreenchido(real.mandante) || !ehPlacarPreenchido(real.visitante)) return;

    const gm = Number(real.mandante);
    const gv = Number(real.visitante);
    const mand = mapa[p.mandanteId];
    const vis = mapa[p.visitanteId];
    if (!mand || !vis) return;

    mand.pj += 1;
    vis.pj += 1;
    mand.gp += gm;
    mand.gc += gv;
    vis.gp += gv;
    vis.gc += gm;

    if (gm > gv) {
      mand.pts += 3;
      mand.vit += 1;
      vis.der += 1;
    } else if (gm < gv) {
      vis.pts += 3;
      vis.vit += 1;
      mand.der += 1;
    } else {
      mand.pts += 1;
      vis.pts += 1;
      mand.emp += 1;
      vis.emp += 1;
    }
  });

  return Object.values(mapa)
    .map((t) => ({ ...t, sg: t.gp - t.gc }))
    .sort((a, b) => {
      if (b.pts !== a.pts) return b.pts - a.pts;
      if (b.vit !== a.vit) return b.vit - a.vit;
      if (b.sg !== a.sg) return b.sg - a.sg;
      if (b.gp !== a.gp) return b.gp - a.gp;
      return a.nome.localeCompare(b.nome, "pt-BR");
    });
}

// ============================================================================
// EFEITO SONORO E VISUAL DE GOL (PREMIER LEAGUE, SÉRIE A E SÉRIE B)
// ============================================================================
function tocarSomGol(somAtivo) {
  if (!somAtivo) return;
  try {
    const audio = new Audio("/sounds/torcida-gol.mp3");
    audio.volume = 0.75;
    audio.play().catch(() => {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const now = ctx.currentTime;

        const notas = [523.25, 659.25, 783.99, 1046.5];
        notas.forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, now + i * 0.11);
          gain.gain.setValueAtTime(0.001, now + i * 0.11);
          gain.gain.exponentialRampToValueAtTime(0.2, now + i * 0.11 + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.11 + 0.3);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + i * 0.11);
          osc.stop(now + i * 0.11 + 0.32);
        });
      } catch (_) {}
    });
  } catch (_) {}
}

function EfeitoGolBolinha({ eventoGol }) {
  if (!eventoGol) return null;

  const nomesLiga = {
    PL: "Premier League",
    A: "Série A",
    PE: "Pernambucano",
    B: "Série B"
  };

  return (
    <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center">
      <div className="relative flex flex-col items-center animate-bounce">
        <span className="absolute w-28 h-28 rounded-full bg-emerald-400/40 animate-ping" />
        <span className="absolute w-36 h-36 rounded-full border-2 border-amber-400/40 animate-pulse" />
        <div className="relative w-20 h-20 rounded-full bg-white border-4 border-emerald-600 shadow-2xl flex items-center justify-center text-4xl">
          ⚽
        </div>
        <div className="mt-3 px-4 py-1.5 rounded-full bg-slate-900/95 text-white text-sm font-bold shadow-lg border border-emerald-400/60 tracking-wide">
          GOL! • {nomesLiga[eventoGol.liga] || eventoGol.liga} ({eventoGol.resumo})
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// COMPONENTES VISUAIS: BRASÃO 3D INTERATIVO, CARTÃO VERMELHO E ESCUDOS
// ============================================================================
function CartaoVermelhoBadge({ compact = false }) {
  return (
    <span
      title="Usuário suspenso pelo ADM"
      className={`inline-flex items-center gap-1 rounded-md bg-rose-600/25 border border-rose-500 text-rose-200 font-black uppercase tracking-wider shrink-0 ${
        compact ? "px-1.5 py-0.5 text-[9px]" : "px-2 py-0.5 text-[10px]"
      }`}
    >
      <span
        className={`inline-block rounded-[2px] bg-rose-600 border border-rose-300/70 shadow-sm ${
          compact ? "w-2 h-3" : "w-2.5 h-3.5"
        }`}
      />
      <span>Suspenso</span>
    </span>
  );
}

function BrasaoOficial10Anos({ tamanho = "hero" }) {
  const [rotacao, setRotacao] = useState({ x: 0, y: 0 });
  const [imgSrc, setImgSrc] = useState(LOGO_OFICIAL_SRC);
  const [falhouImagem, setFalhouImagem] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setRotacao({ x: -y * 22, y: x * 22 });
  };

  const handleTouchMove = (e) => {
    if (!e.touches || !e.touches[0]) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.touches[0].clientX - rect.left) / rect.width - 0.5;
    const y = (e.touches[0].clientY - rect.top) / rect.height - 0.5;
    setRotacao({ x: -y * 20, y: x * 20 });
  };

  const handleReset = () => setRotacao({ x: 0, y: 0 });

  if (tamanho === "mini") {
    return (
      <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-xl overflow-hidden border border-amber-400/50 bg-black shadow-lg shadow-emerald-950/60 flex items-center justify-center shrink-0">
        {!falhouImagem ? (
          <img
            src={imgSrc}
            alt="Bolão 10 Anos"
            onError={() => {
              if (imgSrc !== LOGO_FALLBACK_SRC) setImgSrc(LOGO_FALLBACK_SRC);
              else setFalhouImagem(true);
            }}
            className="w-full h-full object-cover"
          />
        ) : (
          <Trophy className="w-5 h-5 text-amber-400" />
        )}
      </div>
    );
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onMouseLeave={handleReset}
      onTouchEnd={handleReset}
      style={{ perspective: "1100px" }}
      className="relative flex items-center justify-center select-none cursor-pointer py-2"
    >
      <div
        className="absolute inset-0 rounded-full blur-2xl opacity-75 animate-pulse pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(16,185,129,0.55) 0%, rgba(245,158,11,0.45) 48%, rgba(0,0,0,0) 75%)"
        }}
      />
      <div
        className="absolute -inset-4 rounded-full opacity-35 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(rgba(250, 204, 21, 0.7) 1.2px, transparent 1.2px)",
          backgroundSize: "10px 10px",
          maskImage: "radial-gradient(circle, black 45%, transparent 72%)",
          WebkitMaskImage: "radial-gradient(circle, black 45%, transparent 72%)"
        }}
      />

      <div
        style={{
          transform: `rotateX(${rotacao.x}deg) rotateY(${rotacao.y}deg)`,
          transition:
            rotacao.x === 0 && rotacao.y === 0 ? "transform 0.6s ease-out" : "transform 0.08s linear"
        }}
        className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-3xl overflow-hidden border-2 border-amber-400/70 bg-black shadow-[0_20px_60px_rgba(16,185,129,0.35)]"
      >
        {!falhouImagem ? (
          <img
            src={imgSrc}
            alt="Bolão do Brasileirão - Edição Especial 10 Anos"
            onError={() => {
              if (imgSrc !== LOGO_FALLBACK_SRC) setImgSrc(LOGO_FALLBACK_SRC);
              else setFalhouImagem(true);
            }}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-emerald-900 via-slate-950 to-amber-900 p-4 text-center">
            <Trophy className="w-16 h-16 text-amber-400 mb-2 drop-shadow" />
            <span className="text-xs font-black tracking-widest text-emerald-300 uppercase">Desde 2017</span>
            <span className="text-xl font-black text-white leading-tight mt-1">BOLÃO DO BRASILEIRÃO</span>
            <span className="mt-2 px-3 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[11px] font-black uppercase">
              Edição Especial 10 Anos
            </span>
          </div>
        )}

        <div
          className="absolute inset-0 pointer-events-none mix-blend-screen opacity-55"
          style={{
            background: `linear-gradient(${
              125 + rotacao.y * 2
            }deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.42) 50%, rgba(255,255,255,0) 70%)`
          }}
        />
      </div>
    </div>
  );
}

function EscudoComNome({ clube, invertido = false, compacto = false }) {
  if (!clube) return null;
  return (
    <div className={`flex items-center gap-2 ${invertido ? "flex-row-reverse text-right" : "text-left"}`}>
      <div
        style={{
          background: `linear-gradient(135deg, ${clube.cor} 55%, ${clube.cor2} 140%)`
        }}
        className={`${
          compacto ? "w-7 h-7 text-[10px]" : "w-9 h-9 sm:w-10 sm:h-10 text-xs"
        } rounded-xl border border-white/25 shadow-md flex items-center justify-center font-black text-white shrink-0 tracking-tighter`}
      >
        {clube.sigla}
      </div>
      <div className="min-w-0">
        <div className={`font-bold text-slate-100 truncate ${compacto ? "text-xs" : "text-xs sm:text-sm"}`}>
          {formatTeamName(clube.nome)}
        </div>
        {!compacto && <div className="text-[10px] font-semibold text-slate-400">{clube.sigla}</div>}
      </div>
    </div>
  );
}

// ============================================================================
// BASE OFICIAL DA TABELA PREMIER LEAGUE 2026-27
// ============================================================================
const TABELA_BASE_PREMIER_LEAGUE = {
  ars: { pts: 41, pj: 18, vit: 12, emp: 5, der: 1,  gp: 31, gc: 16, sg: 15  },
  mci: { pts: 35, pj: 18, vit: 10, emp: 5, der: 3,  gp: 34, gc: 22, sg: 12  },
  bha: { pts: 34, pj: 18, vit: 10, emp: 4, der: 4,  gp: 37, gc: 12, sg: 25  },
  liv: { pts: 33, pj: 18, vit: 9,  emp: 6, der: 3,  gp: 29, gc: 19, sg: 10  },
  lee: { pts: 30, pj: 18, vit: 8,  emp: 6, der: 4,  gp: 27, gc: 14, sg: 13  },
  bre: { pts: 29, pj: 18, vit: 7,  emp: 8, der: 3,  gp: 32, gc: 18, sg: 14  },
  che: { pts: 29, pj: 18, vit: 9,  emp: 2, der: 7,  gp: 37, gc: 30, sg: 7   },
  avl: { pts: 28, pj: 18, vit: 7,  emp: 7, der: 4,  gp: 33, gc: 28, sg: 5   },
  new: { pts: 26, pj: 18, vit: 7,  emp: 5, der: 6,  gp: 28, gc: 25, sg: 3   },
  bou: { pts: 26, pj: 18, vit: 7,  emp: 5, der: 6,  gp: 24, gc: 23, sg: 1   },
  hul: { pts: 25, pj: 18, vit: 6,  emp: 7, der: 5,  gp: 23, gc: 22, sg: 1   },
  tot: { pts: 24, pj: 18, vit: 6,  emp: 6, der: 6,  gp: 19, gc: 18, sg: 1   },
  nfo: { pts: 19, pj: 18, vit: 4,  emp: 7, der: 7,  gp: 19, gc: 25, sg: -6  },
  eve: { pts: 19, pj: 18, vit: 4,  emp: 7, der: 7,  gp: 18, gc: 25, sg: -7  },
  mun: { pts: 17, pj: 18, vit: 4,  emp: 5, der: 9,  gp: 25, gc: 35, sg: -10 },
  sun: { pts: 17, pj: 18, vit: 4,  emp: 5, der: 9,  gp: 16, gc: 27, sg: -11 },
  cov: { pts: 16, pj: 18, vit: 5,  emp: 1, der: 12, gp: 19, gc: 40, sg: -21 },
  ful: { pts: 13, pj: 18, vit: 2,  emp: 7, der: 9,  gp: 16, gc: 29, sg: -13 },
  cry: { pts: 13, pj: 18, vit: 3,  emp: 4, der: 11, gp: 23, gc: 41, sg: -18 },
  ips: { pts: 13, pj: 18, vit: 3,  emp: 4, der: 11, gp: 18, gc: 39, sg: -21 }
};

// ============================================================================
// COMPONENTE PRINCIPAL DO APLICATIVO
// ============================================================================
export default function App() {
  const relatorioRankingRef = useRef(null);
  const [fichaCompetidorId, setFichaCompetidorId] = useState(null);
  const [notificacaoWhatsappSurpresa, setNotificacaoWhatsappSurpresa] = useState(null);

  const [modalConfigAberto, setModalConfigAberto] = useState(false);
  const [competidoresSelecionadosGrafico, setCompetidoresSelecionadosGrafico] = useState([]);
  const [modoCompareGrafico, setModoCompareGrafico] = useState(false);

  const toggleCompetidorGrafico = (compId) => {
    setCompetidoresSelecionadosGrafico((prev) => {
      if (modoCompareGrafico) {
        return prev.includes(compId) ? prev.filter((id) => id !== compId) : [...prev, compId];
      }
      if (prev.length === 1 && prev[0] === compId) return [];
      return [compId];
    });
  };
  const [configApp, setConfigApp] = useState(() => {
    const padrao = {
      volume: 0.75,
      brilhoEcra: 0.75,
      temaEcra: "seriea",
      sonsAtivosPorLiga: {
        A: ["apito_gol", "apito_fim"],
        B: ["apito_curto"],
        PL: ["apito_torcida"]
      },
      ecraPorLiga: {
        A: "seriea",
        B: "estadio",
        PL: "premier",
        PE: "pernambuco"
      }
    };
    try {
      const salvo = JSON.parse(localStorage.getItem("bolao2027_config_v1") || "null");
      if (!salvo) return padrao;
      return {
        volume: typeof salvo.volume === "number" ? salvo.volume : padrao.volume,
        brilhoEcra: typeof salvo.brilhoEcra === "number" ? salvo.brilhoEcra : padrao.brilhoEcra,
        temaEcra: salvo.temaEcra || padrao.temaEcra,
        sonsAtivosPorLiga: {
          ...padrao.sonsAtivosPorLiga,
          ...(salvo.sonsAtivosPorLiga || {})
        },
        ecraPorLiga: {
          ...padrao.ecraPorLiga,
          ...(salvo.ecraPorLiga || {})
        }
      };
    } catch {
      return padrao;
    }
  });

  const alternarSomLiga = (ligaId, somId) => {
    setConfigApp((prev) => {
      const atuais = prev.sonsAtivosPorLiga[ligaId] || [];
      const existe = atuais.includes(somId);
      const novos = existe ? atuais.filter((s) => s !== somId) : [...atuais, somId];
      return {
        ...prev,
        sonsAtivosPorLiga: { ...prev.sonsAtivosPorLiga, [ligaId]: novos }
      };
    });
  };

  const testarSonsLiga = (ligaId) => {
    const lista = configApp.sonsAtivosPorLiga[ligaId] || [];
    if (lista.length === 0) return;
    lista.forEach((somId, idx) => {
      setTimeout(() => {
        tocarEfeitoSonoro(somId, configApp.volume);
      }, idx * 1400);
    });
  };

  const carregarEstadoInicial = () => {
    try {
      const salvo = localStorage.getItem(STORAGE_KEY);
      if (salvo) return JSON.parse(salvo);
    } catch (e) {
      console.error("Erro ao ler dados locais:", e);
    }
    return null;
  };

  const estadoSalvo = useMemo(() => carregarEstadoInicial(), []);

  const [mostrarAbertura, setMostrarAbertura] = useState(true);
  const [competidores, setCompetidores] = useState(
    Array.isArray(estadoSalvo?.competidores) && estadoSalvo.competidores.length > 0
      ? estadoSalvo.competidores
      : USUARIOS_INICIAIS
  );
  const [usuarioLogadoId, setUsuarioLogadoId] = useState(estadoSalvo?.usuarioLogadoId || null);

  const [modoAuth, setModoAuth] = useState("login");
  const [loginInput, setLoginInput] = useState("");
  const [senhaInput, setSenhaInput] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erroAuth, setErroAuth] = useState("");

  const [recuperarNome, setRecuperarNome] = useState("");
  const [recuperarNovaSenha, setRecuperarNovaSenha] = useState("");
  const [recuperarConfirmarSenha, setRecuperarConfirmarSenha] = useState("");

  const [novoNome, setNovoNome] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [novoTelefone, setNovoTelefone] = useState("");
  const [novaFoto, setNovaFoto] = useState("");

  const [abaAtiva, setAbaAtiva] = useState("partidas");
  const [divisao, setDivisao] = useState("A");
  const [artilheirosTop3, setArtilheirosTop3] = useState(() => {
    const padraoTop3 = [
      { nome: "A definir", clube: "-", gols: 0 },
      { nome: "A definir", clube: "-", gols: 0 },
      { nome: "A definir", clube: "-", gols: 0 }
    ];
    try {
      const salvo = JSON.parse(localStorage.getItem("bolao2027_artilheiros_top3") || "null");
      if (salvo && typeof salvo === "object") {
        return {
          A: Array.isArray(salvo.A) && salvo.A.length > 0 ? salvo.A : padraoTop3,
          PL: Array.isArray(salvo.PL) && salvo.PL.length > 0 && salvo.PL[0]?.nome !== "A definir" ? salvo.PL : [{ nome: "Erling Haaland", clube: "Manchester City", gols: 16 }, { nome: "Dominic Calvert-Lewin", clube: "Leeds United", gols: 10 }, { nome: "Nicolas Jackson", clube: "Aston Villa", gols: 10 }],
          PE: Array.isArray(salvo.PE) && salvo.PE.length > 0 ? salvo.PE : padraoTop3
        };
      }
    } catch {}
    return {
      A: [
        { nome: "A definir", clube: "-", gols: 0 },
        { nome: "A definir", clube: "-", gols: 0 },
        { nome: "A definir", clube: "-", gols: 0 }
      ],
      PL: [
        { nome: "Erling Haaland", clube: "Manchester City", gols: 16 },
        { nome: "Dominic Calvert-Lewin", clube: "Leeds United", gols: 10 },
        { nome: "Nicolas Jackson", clube: "Aston Villa", gols: 10 }
      ],
      PE: [
        { nome: "A definir", clube: "-", gols: 0 },
        { nome: "A definir", clube: "-", gols: 0 },
        { nome: "A definir", clube: "-", gols: 0 }
      ]
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem("bolao2027_artilheiros_top3", JSON.stringify(artilheirosTop3));
    } catch {}
  }, [artilheirosTop3]);

  const atualizarArtilheiro = (liga, idx, campo, valor) => {
    setArtilheirosTop3((prev) => {
      const lista = Array.isArray(prev?.[liga]) ? [...prev[liga]] : [
        { nome: "A definir", clube: "-", gols: 0 },
        { nome: "A definir", clube: "-", gols: 0 },
        { nome: "A definir", clube: "-", gols: 0 }
      ];
      lista[idx] = {
        ...lista[idx],
        [campo]: campo === "gols" ? Math.max(0, Number(valor) || 0) : valor
      };
      return { ...prev, [liga]: lista };
    });
  };

  // Redireciona automaticamente caso algum dispositivo tenha Série B ("B") salva em cache
  useEffect(() => {
    if (divisao === "B") setDivisao("A");
  }, [divisao]);
  const [perfilAbertoId, setPerfilAbertoId] = useState(null);
  const [notaStatusInput, setNotaStatusInput] = useState("");
  const [chatMsgInput, setChatMsgInput] = useState("");
  const [msgsVistasPorComp, setMsgsVistasPorComp] = useState(() => {
    try {
      const salvo = localStorage.getItem("bolao_chat_vistas_2027");
      return salvo ? JSON.parse(salvo) : {};
    } catch {
      return {};
    }
  });
  const totalMsgsRecebidasRef = useRef(null);

  const tocarSomMensagem = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const agora = ctx.currentTime;

      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(660, agora);
      osc1.frequency.exponentialRampToValueAtTime(880, agora + 0.08);
      gain1.gain.setValueAtTime(0.001, agora);
      gain1.gain.linearRampToValueAtTime(0.14, agora + 0.02);
      gain1.gain.exponentialRampToValueAtTime(0.001, agora + 0.18);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(agora);
      osc1.stop(agora + 0.19);

      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(990, agora + 0.09);
      gain2.gain.setValueAtTime(0.001, agora + 0.09);
      gain2.gain.linearRampToValueAtTime(0.12, agora + 0.11);
      gain2.gain.exponentialRampToValueAtTime(0.001, agora + 0.32);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(agora + 0.09);
      osc2.stop(agora + 0.33);
    } catch {}
  };
  const [mensagensChat, setMensagensChat] = useState(() => {
    try {
      const salvo = localStorage.getItem("bolao_chat_2027");
      return salvo ? JSON.parse(salvo) : [];
    } catch { return []; }
  });

  useEffect(() => {
    if (!usuarioLogadoId) return;
    const recebidas = (mensagensChat || []).filter((m) => m.paraId === usuarioLogadoId).length;
    if (totalMsgsRecebidasRef.current !== null && recebidas > totalMsgsRecebidasRef.current) {
      tocarSomMensagem();
    }
    totalMsgsRecebidasRef.current = recebidas;
  }, [mensagensChat, usuarioLogadoId]);
  const [msgsSelecionadas, setMsgsSelecionadas] = useState([]);
  const [menuEditarRegrasAberto, setMenuEditarRegrasAberto] = useState(false);
  const [secaoRegraEdicao, setSecaoRegraEdicao] = useState("regras");
  const [filtroHistCompetidores, setFiltroHistCompetidores] = useState([]);
  const [matchcodeHistAberto, setMatchcodeHistAberto] = useState(false);
  const [buscaMatchcodeHist, setBuscaMatchcodeHist] = useState("");
  const [filtroHistRodada, setFiltroHistRodada] = useState("ATUAL");

  useEffect(() => {
    try {
      localStorage.setItem("bolao2027_config_v1", JSON.stringify(configApp));
    } catch {}
    document.body.classList.remove(
      "theme-classico",
      "theme-estadio",
      "theme-ouro",
      "theme-premier",
      "theme-pernambuco",
      "theme-seriea"
    );
    const temaDaLigaAtual = configApp.ecraPorLiga?.[divisao] || configApp.temaEcra || "classico";
    document.body.classList.add(`theme-${temaDaLigaAtual}`);
    const brilhoEcra = typeof configApp.brilhoEcra === "number" ? configApp.brilhoEcra : 0.75;
    document.documentElement.style.setProperty("--ecra-brilho", String(brilhoEcra));
  }, [configApp, divisao]);

  const [partidas, setPartidas] = useState(() => ({
    A: Array.isArray(estadoSalvo?.partidas?.A) && estadoSalvo.partidas.A.length > 0 ? estadoSalvo.partidas.A : PARTIDAS_INICIAIS.A,
    B: Array.isArray(estadoSalvo?.partidas?.B) && estadoSalvo.partidas.B.length > 0 ? estadoSalvo.partidas.B : PARTIDAS_INICIAIS.B,
    PL: Array.isArray(estadoSalvo?.partidas?.PL) && estadoSalvo.partidas.PL.length > 0 ? estadoSalvo.partidas.PL : PARTIDAS_INICIAIS.PL,
    PE: Array.isArray(estadoSalvo?.partidas?.PE) && estadoSalvo.partidas.PE.length > 0 ? estadoSalvo.partidas.PE : PARTIDAS_INICIAIS.PE
  }));

  const [placaresReais, setPlacaresReais] = useState(() => ({
    A: estadoSalvo?.placaresReais?.A || {},
    B: estadoSalvo?.placaresReais?.B || {},
    PE: estadoSalvo?.placaresReais?.PE || {},
    PL: {
      ...(estadoSalvo?.placaresReais?.PL || {}),
      ...PLACARES_INICIAIS_PL
    }
  }));
  const [eventosAoVivoPL, setEventosAoVivoPL] = useState(() => estadoSalvo?.eventosAoVivoPL || {});
  const [palpitesUsuarios, setPalpitesUsuarios] = useState(() => ({
    A: estadoSalvo?.palpitesUsuarios?.A || {},
    B: estadoSalvo?.palpitesUsuarios?.B || {},
    PL: estadoSalvo?.palpitesUsuarios?.PL || {},
    PE: estadoSalvo?.palpitesUsuarios?.PE || {}
  }));
  const [modoFiltroRelatorio, setModoFiltroRelatorio] = useState("geral");
  const [dataInicioRelatorio, setDataInicioRelatorio] = useState("2027-01-02");
  const [dataFimRelatorio, setDataFimRelatorio] = useState("2027-01-03");
  const [surpresasUsuarios, setSurpresasUsuarios] = useState(() => ({
    A: estadoSalvo?.surpresasUsuarios?.A || {},
    B: estadoSalvo?.surpresasUsuarios?.B || {},
    PL: estadoSalvo?.surpresasUsuarios?.PL || {},
    PE: estadoSalvo?.surpresasUsuarios?.PE || {}
  }));
  const [gabaritoOficial, setGabaritoOficial] = useState(() => ({
    A: estadoSalvo?.gabaritoOficial?.A || GABARITO_OFICIAL_INICIAL.A,
    B: estadoSalvo?.gabaritoOficial?.B || GABARITO_OFICIAL_INICIAL.B,
    PL: GABARITO_OFICIAL_INICIAL.PL
  }));
  const [regras, setRegras] = useState(estadoSalvo?.regras || REGRAS_INICIAIS);

  const [nuvemAtiva, setNuvemAtiva] = useState(false);
  const sincronizouNuvemRef = useRef(false);

  const placaresAnterioresRef = useRef({});
  const [eventoGol, setEventoGol] = useState(null);
  const [somGolAtivo, setSomGolAtivo] = useState(true);

  const [rodadaSelecionada, setRodadaSelecionada] = useState(1);
  const [modalAjudaAberto, setModalAjudaAberto] = useState(false);
  const [tipoAjudaSelecionado, setTipoAjudaSelecionado] = useState("contestacao");
  const [mensagemAjuda, setMensagemAjuda] = useState("");
  const [historicoAjuda, setHistoricoAjuda] = useState([]);

  const chaveHistoricoAjuda = `bolao_historico_ajuda_${usuarioLogadoId || "anonimo"}`;

  useEffect(() => {
    try {
      const salvo = localStorage.getItem(chaveHistoricoAjuda);
      setHistoricoAjuda(salvo ? JSON.parse(salvo) : []);
    } catch {
      setHistoricoAjuda([]);
    }
  }, [chaveHistoricoAjuda, modalAjudaAberto]);

  const registrarChamadoAjuda = (temaLabel, textoEnviado) => {
    const agora = new Date();
    const novoRegistro = {
      id: Date.now(),
      dataHora: agora.toLocaleString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }),
      tema: temaLabel,
      liga: divisao === "PL" ? "Premier League" : divisao === "PE" ? "Pernambucano" : "Brasileirão Série A",
      rodada: rodadaAtivaReal,
      mensagem: textoEnviado
    };
    const atualizado = [novoRegistro, ...historicoAjuda].slice(0, 30);
    setHistoricoAjuda(atualizado);
    try {
      localStorage.setItem(chaveHistoricoAjuda, JSON.stringify(atualizado));
    } catch {}
  };
  const [filtroDataPartidas] = useState("");
  const [agoraTimestamp, setAgoraTimestamp] = useState(Date.now());
  const [mensagemToast, setMensagemToast] = useState("");

  const [novaRodadaNumero, setNovaRodadaNumero] = useState(4);
  const [novaRodadaDataBase, setNovaRodadaDataBase] = useState("2027-05-08");
  const [novaRodadaHoraBase, setNovaRodadaHoraBase] = useState("16:00");
  const [jogoEditandoId, setJogoEditandoId] = useState(null);
  const [edicaoJogoForm, setEdicaoJogoForm] = useState({
    data: "",
    hora: "",
    adiado: false,
    jogoDificil: false
  });

  const [modalJogoAdiadoAberto, setModalJogoAdiadoAberto] = useState(false);
  const [novoJogoRodada, setNovoJogoRodada] = useState(1);
  const [novoJogoData, setNovoJogoData] = useState("2027-05-12");
  const [novoJogoHora, setNovoJogoHora] = useState("21:30");
  const [novoJogoMandante, setNovoJogoMandante] = useState("fla");
  const [novoJogoVisitante, setNovoJogoVisitante] = useState("pal");

  const [editandoRegrasAdm, setEditandoRegrasAdm] = useState(false);
  const [novaClausulaRegra, setNovaClausulaRegra] = useState("");

  const concluirESalvarRegra = () => {
    const texto = novaClausulaRegra.trim();
    if (texto) {
      if (secaoRegraEdicao === "pontuacao") {
        setRegras((prev) => ({
          ...prev,
          pontuacaoExtra: [...(prev.pontuacaoExtra || []), texto]
        }));
      } else if (secaoRegraEdicao === "surpresas_desempate") {
        setRegras((prev) => ({
          ...prev,
          surpresasDesempateExtra: [...(prev.surpresasDesempateExtra || []), texto]
        }));
      } else {
        setRegras((prev) => ({
          ...prev,
          regulamentoExtra: [...(prev.regulamentoExtra || []), texto]
        }));
      }
      setNovaClausulaRegra("");
    }
    setEditandoRegrasAdm(false);
  };

  const normalizarTexto = (txt = "") =>
    txt
      .toString()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .replace(/\s+/g, " ")
      .toLowerCase();

  useEffect(() => {
    const timer = setInterval(() => setAgoraTimestamp(Date.now()), 15000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!usuarioLogadoId) return;

    const marcarOnline = () => {
      setCompetidores((prev) =>
        prev.map((c) =>
          c.id === usuarioLogadoId && !c.suspenso
            ? { ...c, online: true, ultimoAcesso: Date.now() }
            : c
        )
      );
    };

    marcarOnline();
    const intervaloOnline = setInterval(marcarOnline, 25000);
    return () => clearInterval(intervaloOnline);
  }, [usuarioLogadoId]);

  useEffect(() => {
    let ativo = true;
    async function carregarNuvem() {
      if (!SUPABASE_CONFIGURADO) return;
      try {
        const dadosRemotos = await buscarEstadoSupabase();
        if (!ativo) return;
        setNuvemAtiva(true);
        if (typeof dadosRemotos !== "undefined" && dadosRemotos) { sincronizouNuvemRef.current = true; }
        if (Array.isArray(dadosRemotos?.mensagensChat)) {
          setMensagensChat(dadosRemotos.mensagensChat.slice(-200));
          try { localStorage.setItem("bolao_chat_2027", JSON.stringify(dadosRemotos.mensagensChat.slice(-200))); } catch {}
        }
        if (Array.isArray(dadosRemotos?.mensagensChat)) {
          setMensagensChat(dadosRemotos.mensagensChat.slice(-200));
          try { localStorage.setItem("bolao_chat_2027", JSON.stringify(dadosRemotos.mensagensChat.slice(-200))); } catch {}
        }

        if (dadosRemotos && typeof dadosRemotos === "object" && Object.keys(dadosRemotos).length > 0) {
          const listaRemota =
            Array.isArray(dadosRemotos.usuarios) && dadosRemotos.usuarios.length > 0
              ? dadosRemotos.usuarios
              : Array.isArray(dadosRemotos.competidores) && dadosRemotos.competidores.length > 0
              ? dadosRemotos.competidores
              : null;

          if (listaRemota) {
            setCompetidores((prevAtual) => {
              const mapa = new Map();
              [...USUARIOS_INICIAIS, ...listaRemota, ...prevAtual].forEach((u) => {
                if (!u || !u.nome) return;
                const chave = normalizarTexto(u.nome);
                const anterior = mapa.get(chave);
                mapa.set(chave, anterior ? { ...anterior, ...u } : u);
              });
              return Array.from(mapa.values());
            });
          }

          if (dadosRemotos.partidas) { if (Array.isArray(dadosRemotos.partidas.PL)) { dadosRemotos.partidas.PL = aplicarR17Oficial(dadosRemotos.partidas.PL); }
            setPartidas((prev) => ({
              A: Array.isArray(dadosRemotos.partidas.A) && dadosRemotos.partidas.A.length > 0 ? dadosRemotos.partidas.A : prev.A,
              B: Array.isArray(dadosRemotos.partidas.B) && dadosRemotos.partidas.B.length > 0 ? dadosRemotos.partidas.B : prev.B,
              PE: Array.isArray(dadosRemotos.partidas.PE) && dadosRemotos.partidas.PE.length > 0 ? dadosRemotos.partidas.PE : (Array.isArray(prev.PE) && prev.PE.length > 0 ? prev.PE : PARTIDAS_INICIAIS.PE),
              PL: (Array.isArray(dadosRemotos.partidas.PL) && dadosRemotos.partidas.PL.length > 0 ? dadosRemotos.partidas.PL : prev.PL).map((j) => {
                const r16Oficial = {
                  "PL-r16-j1": { id: "PL-r16-j1", rodada: 16, data: "2026-12-19", hora: "09:30", mandanteId: "bre", visitanteId: "new", jogoDificil: true, bonusExtra: 3, adiado: false },
                  "PL-r16-j2": { id: "PL-r16-j2", rodada: 16, data: "2026-12-19", hora: "12:00", mandanteId: "bou", visitanteId: "cov", jogoDificil: false, bonusExtra: 0, adiado: false },
                  "PL-r16-j3": { id: "PL-r16-j3", rodada: 16, data: "2026-12-19", hora: "12:00", mandanteId: "lee", visitanteId: "ful", jogoDificil: false, bonusExtra: 0, adiado: false },
                  "PL-r16-j4": { id: "PL-r16-j4", rodada: 16, data: "2026-12-19", hora: "12:00", mandanteId: "mci", visitanteId: "hul", jogoDificil: true, bonusExtra: 3, adiado: false },
                  "PL-r16-j5": { id: "PL-r16-j5", rodada: 16, data: "2026-12-19", hora: "14:30", mandanteId: "liv", visitanteId: "tot", jogoDificil: true, bonusExtra: 3, adiado: false },
                  "PL-r16-j6": { id: "PL-r16-j6", rodada: 16, data: "2026-12-20", hora: "11:00", mandanteId: "bha", visitanteId: "ips", jogoDificil: false, bonusExtra: 0, adiado: false },
                  "PL-r16-j7": { id: "PL-r16-j7", rodada: 16, data: "2026-12-20", hora: "11:00", mandanteId: "nfo", visitanteId: "eve", jogoDificil: false, bonusExtra: 0, adiado: false },
                  "PL-r16-j8": { id: "PL-r16-j8", rodada: 16, data: "2026-12-20", hora: "11:00", mandanteId: "sun", visitanteId: "cry", jogoDificil: false, bonusExtra: 0, adiado: false },
                  "PL-r16-j9": { id: "PL-r16-j9", rodada: 16, data: "2026-12-20", hora: "13:30", mandanteId: "ars", visitanteId: "mun", jogoDificil: true, bonusExtra: 3, adiado: false },
                  "PL-r16-j10": { id: "PL-r16-j10", rodada: 16, data: "2026-12-21", hora: "17:00", mandanteId: "che", visitanteId: "avl", jogoDificil: true, bonusExtra: 3, adiado: false }
                };
                if (r16Oficial[j?.id]) return r16Oficial[j.id];
                const oficialPL = (PARTIDAS_INICIAIS.PL || []).find((p) => p.id === j?.id);
                if (oficialPL && Number(oficialPL.rodada) >= 18 && Number(oficialPL.rodada) <= 24) {
                  return oficialPL;
                }
                return j;
              })
            }));
          }
          if (dadosRemotos.placaresReais) {
            setPlacaresReais((prev) => ({
              ...prev,
              A: dadosRemotos.placaresReais.A || prev.A,
              B: dadosRemotos.placaresReais.B || prev.B,
              PE: {
                ...(prev.PE || {}),
                ...(dadosRemotos.placaresReais.PE || {})
              },
              PL: {
                ...(dadosRemotos.placaresReais.PL || prev.PL),
                ...PLACARES_INICIAIS_PL,
                "PL-r16-j1": { mandante: 1, visitante: 4 },
                "PL-r16-j2": { mandante: 1, visitante: 1 },
                "PL-r16-j3": { mandante: 3, visitante: 0 },
                "PL-r16-j4": { mandante: 2, visitante: 1 },
                "PL-r16-j5": { mandante: 2, visitante: 1 }
              }
            }));
          }
          if (dadosRemotos.eventosAoVivoPL && typeof dadosRemotos.eventosAoVivoPL === "object") {
            setEventosAoVivoPL((prev) => ({ ...prev, ...dadosRemotos.eventosAoVivoPL }));
          }
          const palpitesRemotos = dadosRemotos.palpitesUsuarios || dadosRemotos.palpitesRodadas;
          if (palpitesRemotos) {
            setPalpitesUsuarios((prev) => ({
              ...prev,
              A: palpitesRemotos.A || prev.A,
              B: palpitesRemotos.B || prev.B,
              PL: palpitesRemotos.PL || prev.PL,
              PE: { ...(prev.PE || {}), ...(palpitesRemotos.PE || {}) }
            }));
          }
          const surpresasRemotas = dadosRemotos.surpresasUsuarios || dadosRemotos.apostasSurpresas;
          if (surpresasRemotas) {
            setSurpresasUsuarios((prev) => ({
              ...prev,
              A: surpresasRemotas.A || prev.A,
              B: surpresasRemotas.B || prev.B,
              PL: surpresasRemotas.PL || prev.PL,
              PE: { ...(prev.PE || {}), ...(surpresasRemotas.PE || {}) }
            }));
          }
          const gabaritoRemoto = dadosRemotos.gabaritoOficial || dadosRemotos.resultadosOficiais;
          if (gabaritoRemoto) {
            setGabaritoOficial((prev) => ({
              A: gabaritoRemoto.A || prev.A,
              B: gabaritoRemoto.B || prev.B,
              PL: gabaritoRemoto.PL || prev.PL
            }));
          }
          if (dadosRemotos.regras && Object.keys(dadosRemotos.regras).length > 0) {
            setRegras((prev) => ({ ...prev, ...dadosRemotos.regras }));
          }
        }
      } catch (e) {
        console.error("Falha ao buscar dados no Supabase:", e);
      } finally {
        if (ativo) sincronizouNuvemRef.current = true;
      }
    }
    carregarNuvem();
    return () => {
      ativo = false;
    };
  }, []);

  useEffect(() => {
    try {
      const estadoParaSalvar = {
        competidores,
        partidas,
        placaresReais,
        eventosAoVivoPL,
        palpitesUsuarios,
        surpresasUsuarios,
        gabaritoOficial,
        regras
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(estadoParaSalvar));
    } catch (e) {
      console.error("Erro ao salvar dados locais:", e);
    }
  }, [
    competidores,
    partidas,
    placaresReais,
    eventosAoVivoPL,
    palpitesUsuarios,
    surpresasUsuarios,
    gabaritoOficial,
    regras
  ]);

  useEffect(() => {
    if (!SUPABASE_CONFIGURADO || !sincronizouNuvemRef.current || !Array.isArray(competidores) || competidores.length === 0) return;

    const timer = setTimeout(() => {
      salvarEstadoSupabase({
        competidores,
        partidas,
        placaresReais,
        mensagensChat,
        eventosAoVivoPL,
        palpitesUsuarios,
        palpitesRodadas: palpitesUsuarios,
        surpresasUsuarios,
        apostasSurpresas: surpresasUsuarios,
        gabaritoOficial,
        resultadosOficiais: gabaritoOficial,
        regras
      })
        .then((ok) => {
          if (ok) setNuvemAtiva(true);
        if (typeof dadosRemotos !== "undefined" && dadosRemotos) { sincronizouNuvemRef.current = true; }
        if (Array.isArray(dadosRemotos?.mensagensChat)) {
          setMensagensChat(dadosRemotos.mensagensChat.slice(-200));
          try { localStorage.setItem("bolao_chat_2027", JSON.stringify(dadosRemotos.mensagensChat.slice(-200))); } catch {}
        }
        if (Array.isArray(dadosRemotos?.mensagensChat)) {
          setMensagensChat(dadosRemotos.mensagensChat.slice(-200));
          try { localStorage.setItem("bolao_chat_2027", JSON.stringify(dadosRemotos.mensagensChat.slice(-200))); } catch {}
        }
        })
        .catch((err) => console.error("Erro ao sincronizar Supabase:", err));
    }, 800);

    return () => clearTimeout(timer);
  }, [
    competidores,
    partidas,
    placaresReais,
    eventosAoVivoPL,
    palpitesUsuarios,
    surpresasUsuarios,
    gabaritoOficial,
    regras
  ]);

  const mapaClubesGeral = useMemo(() => {
    const m = {};
    [...CLUBES_SERIE_A, ...CLUBES_SERIE_B, ...CLUBES_PREMIER_LEAGUE, ...CLUBES_PERNAMBUCANO].forEach((c) => {
      m[c.id] = c;
    });
    return m;
  }, []);

  useEffect(() => {
    const ligasAlvo = ["PL", "A"];
    let golDetectado = null;

    ligasAlvo.forEach((liga) => {
      const listaJogos = Array.isArray(partidas?.[liga]) ? partidas[liga] : [];
      const reaisLiga = placaresReais?.[liga] || {};

      listaJogos.forEach((jogo) => {
        const real = reaisLiga[jogo.id];
        if (real && ehPlacarPreenchido(real.mandante) && ehPlacarPreenchido(real.visitante)) {
          const chave = `${liga}-${jogo.id}`;
          const atual = { casa: Number(real.mandante), fora: Number(real.visitante) };
          const anterior = placaresAnterioresRef.current[chave];

          if (anterior && (atual.casa > anterior.casa || atual.fora > anterior.fora)) {
            const siglaCasa = mapaClubesGeral[jogo.mandanteId]?.sigla || jogo.mandanteId || "CASA";
            const siglaFora = mapaClubesGeral[jogo.visitanteId]?.sigla || jogo.visitanteId || "FORA";
            golDetectado = {
              liga,
              resumo: `${String(siglaCasa).toUpperCase()} ${atual.casa} x ${atual.fora} ${String(
                siglaFora
              ).toUpperCase()}`
            };
          }
          placaresAnterioresRef.current[chave] = atual;
        }
      });
    });

    if (golDetectado) {
      setEventoGol(golDetectado);
      tocarSomGol(somGolAtivo);
      const timer = setTimeout(() => setEventoGol(null), 3500);
      return () => clearTimeout(timer);
    }
  }, [placaresReais, partidas, somGolAtivo, mapaClubesGeral]);

  const toastTimerRef = useRef(null);

  const exibirToast = (texto) => {
    setMensagemToast(texto);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setMensagemToast(""), 3500);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const usuarioLogado = useMemo(
    () => competidores.find((c) => c.id === usuarioLogadoId) || null,
    [competidores, usuarioLogadoId]
  );
  const isAdmin = Boolean(usuarioLogado?.isAdmin || usuarioLogado?.role === "admin");

  const tituloCompeticaoAtual = useMemo(() => {
    if (divisao === "PL") return "Premier League 2026–27 (Teste)";
    if (divisao === "PE") return "Campeonato Pernambucano 2027";
    return `Série ${divisao} 2027`;
  }, [divisao]);

  const clubesAtuais = useMemo(() => {
    if (divisao === "A") return CLUBES_SERIE_A;
    if (divisao === "PE") return CLUBES_PERNAMBUCANO;
    if (divisao === "B") return CLUBES_SERIE_B;
    return CLUBES_PREMIER_LEAGUE;
  }, [divisao]);

  const mapaClubes = mapaClubesGeral;

  const handleSelecionarDivisao = (novaDivisao) => {
    setDivisao(novaDivisao);
    const jogosNovaDiv = Array.isArray(partidas?.[novaDivisao]) ? partidas[novaDivisao] : [];
    const rodadasOrdenadas = [...new Set(jogosNovaDiv.map((j) => Number(j.rodada || 1)))].sort(
      (a, b) => a - b
    );
    const primeiraRodadaAberta = isAdmin
      ? rodadasOrdenadas[0]
      : rodadasOrdenadas.find((r) => {
          if (novaDivisao === "PL" && Number(r) === 16) return false;
          if (novaDivisao === "PL" && Number(r) === 17 && Date.now() >= new Date("2026-12-27T18:15:00-03:00").getTime()) return false;
          const jogosR = (Array.isArray(partidas?.[novaDivisao]) ? partidas[novaDivisao] : []).filter(
            (p) => Number(p.rodada) === Number(r)
          );
          if (jogosR.length === 0) return true;
          return !jogosR.every((p) => {
            const st = String(p.status || "").toUpperCase();
            return Boolean(p.encerrado) || st === "ENCERRADO" || st === "FINISHED" || st === "FT";
          });
        });
    const primeiraRodada = primeiraRodadaAberta || rodadasOrdenadas[0] || 1;
    setRodadaSelecionada(primeiraRodada);
    setNovoJogoRodada(primeiraRodada);
    const clubesNovaDiv =
      novaDivisao === "A"
        ? CLUBES_SERIE_A
        : novaDivisao === "PE"
        ? CLUBES_PERNAMBUCANO
        : novaDivisao === "B"
        ? CLUBES_SERIE_B
        : CLUBES_PREMIER_LEAGUE;
    if (clubesNovaDiv.length >= 2) {
      setNovoJogoMandante(clubesNovaDiv[0].id);
      setNovoJogoVisitante(clubesNovaDiv[1].id);
    }
  };

  const statusPrazoRodadaAtual = useMemo(
    () => verificarPrazoRodadaCBF(partidas[divisao], rodadaSelecionada, agoraTimestamp),
    [partidas, divisao, rodadaSelecionada, agoraTimestamp]
  );

  const handleFazerLogin = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setErroAuth("");
    const termo = normalizarTexto(loginInput);
    const senhaLimpa = senhaInput.trim();

    if (!termo || !senhaLimpa) {
      setErroAuth("Informe seu Nome e Sobrenome e a Senha para entrar.");
      return;
    }

    const listaBusca =
      Array.isArray(competidores) && competidores.length > 0 ? competidores : USUARIOS_INICIAIS;

    const encontrado = listaBusca.find(
      (c) =>
        (normalizarTexto(c.nome) === termo || (c.login && normalizarTexto(c.login) === termo)) &&
        String(c.senha || "").trim() === senhaLimpa
    );

    if (!encontrado) {
      setErroAuth(
        'Nome e Sobrenome ou senha inválidos. Confira seus dados ou use "Esqueci minha senha".'
      );
      return;
    }

    if (encontrado.suspenso) {
      setErroAuth(
        "Sua conta está temporariamente suspensa pelo ADM. Entre em contato com a administração do bolão."
      );
      return;
    }

    const atualizado = {
      ...encontrado,
      online: true,
      ultimoAcesso: Date.now()
    };

    setCompetidores((prev) =>
      prev.some((c) => c.id === encontrado.id)
        ? prev.map((c) => (c.id === encontrado.id ? atualizado : c))
        : [...prev, atualizado]
    );

    setUsuarioLogadoId(encontrado.id);
    setAbaAtiva("partidas");
    exibirToast(`Bem-vindo(a), ${encontrado.nome}!`);
  };

  const handleCadastrarCompetidor = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setErroAuth("");
    const nomeLimpo = novoNome.trim().replace(/\s+/g, " ");
    const senhaLimpa = novaSenha.trim();

    if (!nomeLimpo || !senhaLimpa) {
      setErroAuth("Preencha Nome e Sobrenome e Senha para concluir o cadastro.");
      return;
    }
    const jaExiste = competidores.some(
      (c) => normalizarTexto(c.nome) === normalizarTexto(nomeLimpo)
    );
    if (jaExiste) {
      setErroAuth(
        'Já existe um competidor cadastrado com este Nome e Sobrenome. Use "Esqueci minha senha" para redefinir.'
      );
      return;
    }

    const novoComp = {
      id: `comp-${Date.now()}`,
      nome: nomeLimpo,
      login: normalizarTexto(nomeLimpo),
      senha: senhaLimpa,
      role: "competidor",
      isAdmin: false,
      suspenso: false,
      clubeCoracao: "",
      whatsapp: novoTelefone,
      telefone: novoTelefone,
      foto: novaFoto,
      online: true,
      ultimoAcesso: Date.now()
    };

    let listaAtualizada = [...competidores, novoComp];

    if (SUPABASE_CONFIGURADO) {
      try {
        const remotos = await buscarEstadoSupabase();
        const usuariosRemotos = Array.isArray(remotos?.usuarios)
          ? remotos.usuarios
          : Array.isArray(remotos?.competidores)
          ? remotos.competidores
          : [];

        const mapaPorChave = new Map();
        [...USUARIOS_INICIAIS, ...usuariosRemotos, ...listaAtualizada].forEach((u) => {
          if (!u || !u.nome) return;
          const chave = normalizarTexto(u.nome);
          const existente = mapaPorChave.get(chave);
          mapaPorChave.set(chave, existente ? { ...existente, ...u } : u);
        });
        listaAtualizada = Array.from(mapaPorChave.values());
      } catch (err) {
        console.error("Erro ao mesclar usuários remotos no cadastro:", err);
      }
    }

    setCompetidores(listaAtualizada);
    setUsuarioLogadoId(novoComp.id);
    setAbaAtiva("partidas");
    setNovoNome("");
    setNovaSenha("");
    setNovoTelefone("");
    setNovaFoto("");

    if (SUPABASE_CONFIGURADO) {
      const payloadCompleto = {
        usuarios: listaAtualizada,
        competidores: listaAtualizada,
        partidas,
        mensagensChat,
        placaresReais,
        eventosAoVivoPL,
        palpitesUsuarios,
        palpitesRodadas: palpitesUsuarios,
        surpresasUsuarios,
        apostasSurpresas: surpresasUsuarios,
        gabaritoOficial,
        resultadosOficiais: gabaritoOficial,
        regras
      };
      const salvou = await salvarEstadoSupabase(payloadCompleto);
      if (salvou) {
        setNuvemAtiva(true);
        if (typeof dadosRemotos !== "undefined" && dadosRemotos) { sincronizouNuvemRef.current = true; }
        if (Array.isArray(dadosRemotos?.mensagensChat)) {
          setMensagensChat(dadosRemotos.mensagensChat.slice(-200));
          try { localStorage.setItem("bolao_chat_2027", JSON.stringify(dadosRemotos.mensagensChat.slice(-200))); } catch {}
        }
        if (Array.isArray(dadosRemotos?.mensagensChat)) {
          setMensagensChat(dadosRemotos.mensagensChat.slice(-200));
          try { localStorage.setItem("bolao_chat_2027", JSON.stringify(dadosRemotos.mensagensChat.slice(-200))); } catch {}
        }
        sincronizouNuvemRef.current = true;
      }
    }

    exibirToast(`Cadastro realizado e fixado no Bolão, ${novoComp.nome}!`);
  };

  const handleRedefinirSenha = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setErroAuth("");
    const termo = normalizarTexto(recuperarNome);
    const nova = recuperarNovaSenha.trim();
    const confirmacao = recuperarConfirmarSenha.trim();

    if (!termo || !nova || !confirmacao) {
      setErroAuth("Informe seu Nome e Sobrenome e preencha a nova senha.");
      return;
    }
    if (nova !== confirmacao) {
      setErroAuth("A nova senha e a confirmação não conferem.");
      return;
    }

    const usuarioAlvo = competidores.find(
      (c) => normalizarTexto(c.nome) === termo || (c.login && normalizarTexto(c.login) === termo)
    );

    if (!usuarioAlvo) {
      setErroAuth(
        "Competidor não encontrado. Verifique se digitou Nome e Sobrenome exatamente como cadastrado."
      );
      return;
    }

    if (usuarioAlvo.suspenso) {
      setErroAuth("Esta conta está suspensa pelo ADM e não pode alterar a senha no momento.");
      return;
    }

    setCompetidores((prev) =>
      prev.map((c) =>
        c.id === usuarioAlvo.id ? { ...c, senha: nova, online: true, ultimoAcesso: Date.now() } : c
      )
    );

    setUsuarioLogadoId(usuarioAlvo.id);
    setAbaAtiva("partidas");
    setRecuperarNome("");
    setRecuperarNovaSenha("");
    setRecuperarConfirmarSenha("");
    setModoAuth("login");
    exibirToast(`Senha redefinida com sucesso! Suas apostas foram mantidas, ${usuarioAlvo.nome}!`);
  };

  const handleUploadFoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setNovaFoto(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleLogout = () => {
    if (usuarioLogadoId) {
      setCompetidores((prev) =>
        prev.map((c) => (c.id === usuarioLogadoId ? { ...c, online: false, ultimoAcesso: 0 } : c))
      );
    }
    setUsuarioLogadoId(null);
    setLoginInput("");
    setSenhaInput("");
    setAbaAtiva("partidas");
  };

  const atualizarPalpiteUsuario = (jogoId, lado, valor) => {
    if (!usuarioLogado) return;
    if (jogoTravado(partidas[divisao]?.find((j) => j.id === jogoId), agoraTimestamp)) {
      exibirToast(
        "Prazo encerrado! As apostas deste jogo foram travadas 5 minutos antes do início."
      );
      return;
    }

    const limpo = valor === "" ? "" : Math.max(0, Math.min(99, Number(valor)));
    setPalpitesUsuarios((prev) => {
      const divAtual = prev[divisao] || {};
      const userAtual = divAtual[usuarioLogado.id] || {};
      const jogoAtual = userAtual[jogoId] || { mandante: "", visitante: "" };
      return {
        ...prev,
        [divisao]: {
          ...divAtual,
          [usuarioLogado.id]: {
            ...userAtual,
            [jogoId]: {
              ...jogoAtual,
              [lado]: limpo
            }
          }
        }
      };
    });
  };

  const minhaApostaSurpresa = useMemo(() => {
    if (!usuarioLogado) {
      return {
        g4: ["", "", "", ""],
        z4: ["", "", "", ""],
        artilheiroClube: "",
        artilheiroNome: "",
        travado: false
      };
    }
    return (
      surpresasUsuarios?.[divisao]?.[usuarioLogado.id] || {
        g4: ["", "", "", ""],
        z4: ["", "", "", ""],
        artilheiroClube: "",
        artilheiroNome: "",
        travado: false
      }
    );
  }, [surpresasUsuarios, divisao, usuarioLogado]);

  const prazoSurpresasAtualMs = divisao === "PE" ? PRAZO_SURPRESAS_PE_MS : PRAZO_SURPRESAS_MS; const prazoSurpresasAtualTexto = divisao === "PE" ? PRAZO_SURPRESAS_PE_TEXTO : PRAZO_SURPRESAS_TEXTO; const surpresaBloqueadaParaEdicao = agoraTimestamp > prazoSurpresasAtualMs;

  const atualizarMinhaSurpresa = (campo, valor, indice = null) => {
    if (!usuarioLogado || surpresaBloqueadaParaEdicao) return;
    setSurpresasUsuarios((prev) => {
      const divAtual = prev[divisao] || {};
      const atual = divAtual[usuarioLogado.id] || {
        g4: ["", "", "", ""],
        z4: ["", "", "", ""],
        artilheiroClube: "",
        artilheiroNome: "",
        travado: false
      };

      if (campo === "g4" || campo === "z4") {
        const copia = [...(atual[campo] || ["", "", "", ""])];
        copia[indice] = valor;
        return {
          ...prev,
          [divisao]: {
            ...divAtual,
            [usuarioLogado.id]: { ...atual, [campo]: copia }
          }
        };
      }

      return {
        ...prev,
        [divisao]: {
          ...divAtual,
          [usuarioLogado.id]: { ...atual, [campo]: valor }
        }
      };
    });
  };

  const handleConfirmarETravarSurpresa = () => {
    if (!usuarioLogado || surpresaBloqueadaParaEdicao) return;
    const g4Ok = (minhaApostaSurpresa.g4 || []).filter(Boolean).length === 4;
    const z4Ok = (minhaApostaSurpresa.z4 || []).filter(Boolean).length === 4;
    const artOk = Boolean(minhaApostaSurpresa.artilheiroNome?.trim());

    if (!g4Ok || !z4Ok || !artOk) {
      exibirToast("Preencha os 4 clubes do G4, os 4 clubes do Z4 e o Artilheiro antes de enviar!");
      return;
    }

    setSurpresasUsuarios((prev) => {
      const divAtual = prev[divisao] || {};
      const atual = divAtual[usuarioLogado.id] || minhaApostaSurpresa;
      return {
        ...prev,
        [divisao]: {
          ...divAtual,
          [usuarioLogado.id]: { ...atual, travado: false, enviada: true }
        }
      };
    });

    const mensagemWhatsapp =
      `Informo que o participante *${usuarioLogado.nome}* acabou de enviar/atualizar suas apostas surpresas (${tituloCompeticaoAtual}). ` +
      `Esta aposta poderá ser ajustada até o dia ${divisao === "PE" ? "02/01/2027 até às 16:25" : "26/01/2027 até às 23:59"}. Desejamos sorte pela participação!`;

    navigator.clipboard?.writeText(mensagemWhatsapp).catch(() => {});

    const urlGrupo = `https://wa.me/?text=${encodeURIComponent(mensagemWhatsapp)}`;
    window.open(urlGrupo, "_blank", "noopener,noreferrer");

    const destinatarios = competidores
      .filter((c) => c.id !== usuarioLogado.id)
      .map((c) => {
        const telBruto = (c.telefone || c.whatsapp || "").replace(/\D/g, "");
        const telComDDI = telBruto ? (telBruto.startsWith("55") ? telBruto : `55${telBruto}`) : "";
        return {
          id: c.id,
          nome: c.nome,
          telefoneFormatado: c.telefone || c.whatsapp || "",
          urlWhatsapp: telComDDI
            ? `https://wa.me/${telComDDI}?text=${encodeURIComponent(mensagemWhatsapp)}`
            : ""
        };
      });

    setNotificacaoWhatsappSurpresa({
      participante: usuarioLogado.nome,
      mensagem: mensagemWhatsapp,
      destinatarios
    });

    exibirToast("Apostas salvas! Abrindo o WhatsApp automaticamente com o aviso.");
  };

  const handleIncluirJogoAdiado = (e) => {
    e.preventDefault();
    if (!isAdmin) return;
    if (novoJogoMandante === novoJogoVisitante) {
      exibirToast("Selecione clubes diferentes para Mandante e Visitante.");
      return;
    }
    const novoJogo = {
      id: `${divisao}-adiado-${Date.now()}`,
      rodada: Number(novoJogoRodada),
      data: novoJogoData,
      hora: novoJogoHora,
      mandanteId: novoJogoMandante,
      visitanteId: novoJogoVisitante,
      jogoDificil: false,
      bonusExtra: 0,
      adiado: true
    };
    setPartidas((prev) => ({
      ...prev,
      [divisao]: [...(prev[divisao] || []), novoJogo]
    }));
    setModalJogoAdiadoAberto(false);
    exibirToast("Jogo adiado incluído na tabela oficial!");
  };

  const atualizarPlacarRealAdm = (jogoId, lado, valor) => {
    if (!isAdmin) return;
    const limpo = valor === "" ? "" : Math.max(0, Math.min(99, Number(valor)));
    setPlacaresReais((prev) => {
      const divAtual = prev[divisao] || {};
      const jogoAtual = divAtual[jogoId] || { mandante: "", visitante: "" };
      return {
        ...prev,
        [divisao]: {
          ...divAtual,
          [jogoId]: { ...jogoAtual, [lado]: limpo }
        }
      };
    });
  };

  const alternarJogoDificilAdm = (jogoId) => {
    if (!isAdmin) return;
    setPartidas((prev) => ({
      ...prev,
      [divisao]: (prev[divisao] || []).map((p) => {
        if (p.id !== jogoId) return p;
        const proximoStatus = !p.jogoDificil;
        return {
          ...p,
          jogoDificil: proximoStatus,
          bonusExtra: proximoStatus ? Number(regras.bonusJogoDificil || 3) : 0
        };
      })
    }));
  };

  const handleCriarNovaRodadaAdm = (e) => {
    e.preventDefault();
    if (!isAdmin) return;

    const numRodada = Math.max(1, Math.min(38, Number(novaRodadaNumero)));
    const existentes = (partidas[divisao] || []).filter((p) => Number(p.rodada) === numRodada);
    if (existentes.length > 0) {
      exibirToast(
        `A Rodada ${numRodada} já existe em ${tituloCompeticaoAtual}. Selecione-a para editar os jogos.`
      );
      setRodadaSelecionada(numRodada);
      return;
    }

    const horariosPadrao = [
      "16:00",
      "16:30",
      "18:30",
      "18:30",
      "21:00",
      "16:00",
      "16:30",
      "18:30",
      "19:00",
      "20:30"
    ];
    const deslocamento = (numRodada - 1) % clubesAtuais.length;
    const novosJogos = [];

    for (let i = 0; i < 10; i++) {
      const idxMandante = (i * 2 + deslocamento) % clubesAtuais.length;
      let idxVisitante = (i * 2 + 1 + deslocamento) % clubesAtuais.length;
      if (idxMandante === idxVisitante) {
        idxVisitante = (idxVisitante + 1) % clubesAtuais.length;
      }

      const mandante = clubesAtuais[idxMandante];
      const visitante = clubesAtuais[idxVisitante];
      const ehDificil = i < 5;

      novosJogos.push({
        id: `${divisao}-r${numRodada}-j${i + 1}-${Date.now()}`,
        rodada: numRodada,
        data: novaRodadaDataBase,
        hora: i === 0 && novaRodadaHoraBase ? novaRodadaHoraBase : horariosPadrao[i],
        mandanteId: mandante.id,
        visitanteId: visitante.id,
        jogoDificil: ehDificil,
        bonusExtra: ehDificil ? Number(regras.bonusJogoDificil || 3) : 0,
        adiado: false
      });
    }

    setPartidas((prev) => ({
      ...prev,
      [divisao]: [...(prev[divisao] || []), ...novosJogos]
    }));
    setRodadaSelecionada(numRodada);
    setNovaRodadaNumero(Math.min(38, numRodada + 1));

    const [ano, mes, dia] = novaRodadaDataBase.split("-");
    if (ano && mes && dia) {
      const proxData = new Date(Number(ano), Number(mes) - 1, Number(dia) + 7);
      const yyyy = proxData.getFullYear();
      const mm = String(proxData.getMonth() + 1).padStart(2, "0");
      const dd = String(proxData.getDate()).padStart(2, "0");
      setNovaRodadaDataBase(`${yyyy}-${mm}-${dd}`);
    }

    exibirToast(`Rodada ${numRodada} criada em ${tituloCompeticaoAtual} com 10 partidas!`);
  };

  const abrirEdicaoPartidaAdm = (jogo) => {
    if (!isAdmin) return;
    setJogoEditandoId(jogo.id);
    setEdicaoJogoForm({
      data: jogo.data || "",
      hora: jogo.hora || "16:00",
      adiado: Boolean(jogo.adiado),
      jogoDificil: Boolean(jogo.jogoDificil)
    });
  };

  const salvarEdicaoPartidaAdm = (jogoId) => {
    if (!isAdmin) return;
    setPartidas((prev) => ({
      ...prev,
      [divisao]: (prev[divisao] || []).map((p) => {
        if (p.id !== jogoId) return p;
        return {
          ...p,
          data: edicaoJogoForm.data || p.data,
          hora: edicaoJogoForm.hora || p.hora,
          adiado: Boolean(edicaoJogoForm.adiado),
          jogoDificil: Boolean(edicaoJogoForm.jogoDificil),
          bonusExtra: edicaoJogoForm.jogoDificil ? Number(regras.bonusJogoDificil || 3) : 0
        };
      })
    }));
    setJogoEditandoId(null);
    exibirToast("Data, horário e status da partida atualizados!");
  };

  const excluirPartidaAdm = (jogoId) => {
    if (!isAdmin) return;
    setPartidas((prev) => ({
      ...prev,
      [divisao]: (prev[divisao] || []).filter((p) => p.id !== jogoId)
    }));
    if (jogoEditandoId === jogoId) setJogoEditandoId(null);
    exibirToast("Partida removida da rodada.");
  };

  const handleAlternarSuspensaoCompetidor = (compId) => {
    if (!isAdmin) return;
    const alvo = competidores.find((c) => c.id === compId);
    if (!alvo || alvo.isAdmin || alvo.role === "admin" || alvo.id === "adm-bolao-2027") {
      exibirToast("A conta do ADM não pode ser suspensa.");
      return;
    }

    const proximoEstadoSuspenso = !Boolean(alvo.suspenso);
    setCompetidores((prev) =>
      prev.map((c) =>
        c.id === compId
          ? {
              ...c,
              suspenso: proximoEstadoSuspenso,
              online: proximoEstadoSuspenso ? false : c.online
            }
          : c
      )
    );

    if (proximoEstadoSuspenso && usuarioLogadoId === compId) {
      setUsuarioLogadoId(null);
    }

    exibirToast(
      proximoEstadoSuspenso
        ? `${alvo.nome} recebeu cartão vermelho (suspenso pelo ADM).`
        : `${alvo.nome} foi reativado pelo ADM.`
    );
  };

  const handleExcluirCompetidorAdm = (compId) => {
    if (!isAdmin) return;
    const alvo = competidores.find((c) => c.id === compId);
    if (!alvo || alvo.isAdmin || alvo.role === "admin" || alvo.id === "adm-bolao-2027") {
      exibirToast("A conta do ADM não pode ser excluída.");
      return;
    }

    const confirmou = window.confirm(
      `Tem certeza que deseja excluir permanentemente o competidor "${alvo.nome}" e suas apostas?`
    );
    if (!confirmou) return;

    setCompetidores((prev) => prev.filter((c) => c.id !== compId));

    setPalpitesUsuarios((prev) => {
      const novo = { ...prev };
      ["A", "PL"].forEach((div) => {
        if (novo[div]?.[compId]) {
          const copiaDiv = { ...novo[div] };
          delete copiaDiv[compId];
          novo[div] = copiaDiv;
        }
      });
      return novo;
    });

    setSurpresasUsuarios((prev) => {
      const novo = { ...prev };
      ["A", "PL"].forEach((div) => {
        if (novo[div]?.[compId]) {
          const copiaDiv = { ...novo[div] };
          delete copiaDiv[compId];
          novo[div] = copiaDiv;
        }
      });
      return novo;
    });

    if (fichaCompetidorId === compId) setFichaCompetidorId(null);
    if (usuarioLogadoId === compId) setUsuarioLogadoId(null);

    exibirToast(`Competidor "${alvo.nome}" excluído com sucesso.`);
  };

  const rankingCalculado = useMemo(() => {
    const todosJogosDiv = Array.isArray(partidas?.[divisao]) ? partidas[divisao] : [];
    const listaJogos = todosJogosDiv.filter((j) => {
      if (modoFiltroRelatorio === "rodada") {
        return Number(j.rodada) === Number(rodadaSelecionada);
      }
      if (modoFiltroRelatorio === "periodo") {
        const rawData = String(j.data || j.dataHora || "").trim();
        let iso = "";
        if (/^\d{4}-\d{2}-\d{2}/.test(rawData)) {
          iso = rawData.slice(0, 10);
        } else if (/^\d{2}\/\d{2}\/\d{4}/.test(rawData)) {
          const [d, m, a] = rawData.slice(0, 10).split("/");
          iso = `${a}-${m}-${d}`;
        }
        if (!iso) return false;
        if (dataInicioRelatorio && iso < dataInicioRelatorio) return false;
        if (dataFimRelatorio && iso > dataFimRelatorio) return false;
        return true;
      }
      return true;
    });
    const reaisDiv = placaresReais?.[divisao] || {};
    const palpitesDiv = palpitesUsuarios?.[divisao] || {};
    const surpresasDiv = surpresasUsuarios?.[divisao] || {};
    const gabaritoDiv = gabaritoOficial?.[divisao];
    const listaComps = Array.isArray(competidores) ? competidores.filter(ehCompetidorElegivel) : [];

    const lista = listaComps.map((comp) => {
      let pontosPartidas = 0;
      let exatos = 0;
      let casadinhas = 0;
      let certos = 0;
      let gols = 0;

      const palpitesDoComp = palpitesDiv[comp.id] || {};
      listaJogos.forEach((jogo) => {
        if (!jogo?.id) return;
        const res = calcularPontosPartida(palpitesDoComp[jogo.id], reaisDiv[jogo.id], jogo, regras);
        pontosPartidas += Number(res?.pontos || 0);
        if (res?.tipo === "exato") exatos += 1;
        else if (res?.tipo === "casadinha") casadinhas += 1;
        else if (res?.tipo === "certo") certos += 1;
        else if (res?.tipo === "gol") gols += 1;
      });

      const surpresaCalc = calcularPontosSurpresas(surpresasDiv[comp.id], gabaritoDiv, regras);
      const pontosSurpresaSomados = regras?.turnoEncerrado ? Number(surpresaCalc?.total || 0) : 0;
      const totalPontos = pontosPartidas + pontosSurpresaSomados;

      return {
        ...comp,
        nome: comp?.nome || "Competidor",
        totalPontos,
        pontosPartidas,
        pontosSurpresaPrevistos: Number(surpresaCalc?.total || 0),
        pontosSurpresaSomados,
        exatos,
        casadinhas,
        certos,
        gols
      };
    });

    return lista.sort((a, b) => {
      if (b.totalPontos !== a.totalPontos) return b.totalPontos - a.totalPontos;
      if (b.exatos !== a.exatos) return b.exatos - a.exatos;
      if (b.casadinhas !== a.casadinhas) return b.casadinhas - a.casadinhas;
      if (b.certos !== a.certos) return b.certos - a.certos;
      if (b.gols !== a.gols) return b.gols - a.gols;
      if (b.pontosSurpresaSomados !== a.pontosSurpresaSomados) {
        return b.pontosSurpresaSomados - a.pontosSurpresaSomados;
      }
      return String(a.nome || "").localeCompare(String(b.nome || ""), "pt-BR");
    });
  }, [
    competidores,
    partidas,
    divisao,
    placaresReais,
    palpitesUsuarios,
    surpresasUsuarios,
    gabaritoOficial,
    regras
  ]);

  
  // Sincronização automática da Premier League via /api/premier-league
  useEffect(() => {
    if (divisao !== "PL") return;

    const MAPA_CLUBES_PL = {
      "Arsenal FC": "ars",
      "Aston Villa FC": "avl",
      "AFC Bournemouth": "bou",
      "Brentford FC": "bre",
      "Brighton & Hove Albion FC": "bha",
      "Chelsea FC": "che",
      "Coventry City FC": "cov",
      "Crystal Palace FC": "cry",
      "Everton FC": "eve",
      "Fulham FC": "ful",
      "Hull City AFC": "hul",
      "Ipswich Town FC": "ips",
      "Leeds United FC": "lee",
      "Liverpool FC": "liv",
      "Manchester City FC": "mci",
      "Manchester United FC": "mun",
      "Newcastle United FC": "new",
      "Nottingham Forest FC": "nfo",
      "Sunderland AFC": "sun",
      "Tottenham Hotspur FC": "tot"
    };

    let ativo = true;

    const sincronizarPlacaresPL = async () => {
      try {
        const resp = await fetch("/api/premier-league");
        if (!resp.ok) return;
        const json = await resp.json();
        const jogosApi = Array.isArray(json.matches) ? json.matches : [];
        const jogosLocais = Array.isArray(partidas?.PL) ? partidas.PL : [];

        const novosPlacares = {};
        const novosEventos = {};

        jogosApi.forEach((m) => {
          const homeId = MAPA_CLUBES_PL[m?.homeTeam?.name];
          const awayId = MAPA_CLUBES_PL[m?.awayTeam?.name];
          const rodada = Number(m?.matchday);
          if (!homeId || !awayId || !rodada) return;

          const local = jogosLocais.find(
            (j) =>
              Number(j.rodada) === rodada &&
              j.mandanteId === homeId &&
              j.visitanteId === awayId
          );
          if (!local) return;

          const scoreHome = m?.score?.fullTime?.home ?? m?.score?.regularTime?.home;
          const scoreAway = m?.score?.fullTime?.away ?? m?.score?.regularTime?.away;

          if (scoreHome !== null && scoreHome !== undefined && scoreAway !== null && scoreAway !== undefined) {
            novosPlacares[local.id] = {
              mandante: Number(scoreHome),
              visitante: Number(scoreAway)
            };
          }

          const statusApi = String(m?.status || "").toUpperCase();
          novosEventos[local.id] = {
            status:
              statusApi === "FINISHED"
                ? "ENCERRADO"
                : statusApi === "IN_PLAY" || statusApi === "PAUSED"
                ? "AO_VIVO"
                : "AGENDADO"
          };
        });

        if (!ativo) return;

                const oficiaisFixosR16 = {
          "PL-r16-j1": { mandante: 1, visitante: 4 },
          "PL-r16-j2": { mandante: 1, visitante: 1 },
          "PL-r16-j3": { mandante: 3, visitante: 0 },
          "PL-r16-j4": { mandante: 2, visitante: 1 },
          "PL-r16-j5": { mandante: 2, visitante: 1 }
        };
        if (Object.keys(novosPlacares).length > 0 || true) {
          setPlacaresReais((prev) => ({
            ...prev,
            PL: { ...(prev?.PL || {}), ...novosPlacares, ...oficiaisFixosR16 }
          }));
        }

        if (Object.keys(novosEventos).length > 0) {
          setEventosAoVivoPL((prev) => ({
            ...prev,
            ...novosEventos
          }));
        }
      } catch (e) {
        console.warn("Falha ao sincronizar Premier League:", e);
      }
    };

    sincronizarPlacaresPL();
    const timer = setInterval(sincronizarPlacaresPL, 60000);

    return () => {
      ativo = false;
      clearInterval(timer);
    };
  }, [divisao, partidas?.PL]);
  
  
  // Força confrontos oficiais da Rodada 17 da Premier League
  useEffect(() => {
    const r17Oficial = [
      { id: "PL-r17-j1", rodada: 17, data: "2026-12-26", hora: "09:30", mandanteId: "avl", visitanteId: "lee", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PL-r17-j2", rodada: 17, data: "2026-12-26", hora: "12:00", mandanteId: "eve", visitanteId: "sun", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PL-r17-j3", rodada: 17, data: "2026-12-26", hora: "12:00", mandanteId: "ful", visitanteId: "bha", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PL-r17-j4", rodada: 17, data: "2026-12-26", hora: "12:00", mandanteId: "ips", visitanteId: "bre", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PL-r17-j5", rodada: 17, data: "2026-12-26", hora: "12:00", mandanteId: "tot", visitanteId: "bou", jogoDificil: true, bonusExtra: 3, adiado: false },
      { id: "PL-r17-j6", rodada: 17, data: "2026-12-26", hora: "14:30", mandanteId: "hul", visitanteId: "liv", jogoDificil: true, bonusExtra: 3, adiado: false },
      { id: "PL-r17-j7", rodada: 17, data: "2026-12-26", hora: "17:00", mandanteId: "new", visitanteId: "mci", jogoDificil: true, bonusExtra: 3, adiado: false },
      { id: "PL-r17-j8", rodada: 17, data: "2026-12-27", hora: "11:00", mandanteId: "cov", visitanteId: "che", jogoDificil: false, bonusExtra: 0, adiado: false },
      { id: "PL-r17-j9", rodada: 17, data: "2026-12-27", hora: "13:30", mandanteId: "mun", visitanteId: "nfo", jogoDificil: true, bonusExtra: 3, adiado: false },
      { id: "PL-r17-j10", rodada: 17, data: "2026-12-27", hora: "16:00", mandanteId: "cry", visitanteId: "ars", jogoDificil: true, bonusExtra: 3, adiado: false }
    ];

    setPartidas((prev) => {
      const plAtual = Array.isArray(prev?.PL) ? prev.PL : [];
      const jaEstaCerto = r17Oficial.every((of) => {
        const j = plAtual.find((p) => p.id === of.id);
        return j && j.mandanteId === of.mandanteId && j.visitanteId === of.visitanteId && j.data === of.data && j.hora === of.hora;
      });
      if (jaEstaCerto) return prev;

      const outrosJogosPL = plAtual.filter((p) => Number(p.rodada) !== 17);
      return {
        ...prev,
        PL: [...outrosJogosPL, ...r17Oficial].sort((a, b) => Number(a.rodada) - Number(b.rodada) || a.id.localeCompare(b.id))
      };
    });
  }, []);
  // Força placares oficiais encerrados da Rodada 16 da Premier League
  useEffect(() => {
    const oficiaisR16 = {
      "PL-r16-j1": { mandante: 1, visitante: 4 }, // Brentford 1-4 Newcastle United
      "PL-r16-j2": { mandante: 1, visitante: 1 }, // Bournemouth 1-1 Coventry City
      "PL-r16-j3": { mandante: 3, visitante: 0 }, // Leeds United 3-0 Fulham
      "PL-r16-j4": { mandante: 2, visitante: 1 }, // Manchester City 2-1 Hull City
      "PL-r16-j5": { mandante: 2, visitante: 1 }  // Liverpool 2-1 Tottenham
    };

    setPlacaresReais((prev) => ({
      ...prev,
      PL: { ...(prev?.PL || {}), ...oficiaisR16 }
    }));

    setPartidas((prev) => {
      const oficiaisPartidasR16 = [
        { id: "PL-r16-j1", rodada: 16, data: "2026-12-19", hora: "09:30", mandanteId: "bre", visitanteId: "new", jogoDificil: true, bonusExtra: 3, adiado: false },
        { id: "PL-r16-j2", rodada: 16, data: "2026-12-19", hora: "12:00", mandanteId: "bou", visitanteId: "cov", jogoDificil: false, bonusExtra: 0, adiado: false },
        { id: "PL-r16-j3", rodada: 16, data: "2026-12-19", hora: "12:00", mandanteId: "lee", visitanteId: "ful", jogoDificil: false, bonusExtra: 0, adiado: false },
        { id: "PL-r16-j4", rodada: 16, data: "2026-12-19", hora: "12:00", mandanteId: "mci", visitanteId: "hul", jogoDificil: true, bonusExtra: 3, adiado: false },
        { id: "PL-r16-j5", rodada: 16, data: "2026-12-19", hora: "14:30", mandanteId: "liv", visitanteId: "tot", jogoDificil: true, bonusExtra: 3, adiado: false },
        { id: "PL-r16-j6", rodada: 16, data: "2026-12-20", hora: "11:00", mandanteId: "bha", visitanteId: "ips", jogoDificil: false, bonusExtra: 0, adiado: false },
        { id: "PL-r16-j7", rodada: 16, data: "2026-12-20", hora: "11:00", mandanteId: "nfo", visitanteId: "eve", jogoDificil: false, bonusExtra: 0, adiado: false },
        { id: "PL-r16-j8", rodada: 16, data: "2026-12-20", hora: "11:00", mandanteId: "sun", visitanteId: "cry", jogoDificil: false, bonusExtra: 0, adiado: false },
        { id: "PL-r16-j9", rodada: 16, data: "2026-12-20", hora: "13:30", mandanteId: "ars", visitanteId: "mun", jogoDificil: true, bonusExtra: 3, adiado: false },
        { id: "PL-r16-j10", rodada: 16, data: "2026-12-21", hora: "17:00", mandanteId: "che", visitanteId: "avl", jogoDificil: true, bonusExtra: 3, adiado: false }
      ];
      const listaAtual = Array.isArray(prev?.PL) ? prev.PL : [];
      const novaPL = listaAtual.map((j) => {
        const sub = oficiaisPartidasR16.find((o) => o.id === j.id);
        return sub || j;
      });
      return { ...prev, PL: novaPL };
    });

    setEventosAoVivoPL((prev) => ({
      ...prev,
      "PL-r16-j1": { status: "ENCERRADO" },
      "PL-r16-j2": { status: "ENCERRADO" },
      "PL-r16-j3": { status: "ENCERRADO" },
      "PL-r16-j4": { status: "ENCERRADO" },
      "PL-r16-j5": { status: "ENCERRADO" }
    }));
  }, []);
    // Regra de fechamento de palpites da Premier League (Rodada 16): 5 minutos antes
  const obterLimitePalpitePL = (jogo) => {
    if (!jogo?.data || !jogo?.hora) return null;
    if (jogo.data === "2026-12-20" && jogo.hora === "11:00") return new Date("2026-12-20T10:55:00-03:00");
    if (jogo.data === "2026-12-20" && jogo.hora === "13:30") return new Date("2026-12-20T13:25:00-03:00");
    if (jogo.data === "2026-12-21" && jogo.hora === "17:00") return new Date("2026-12-21T16:55:00-03:00");
    const dt = new Date(`${jogo.data}T${jogo.hora}:00-03:00`);
    return Number.isNaN(dt.getTime()) ? null : new Date(dt.getTime() - 5 * 60 * 1000);
  };
  const dadosGraficoEvolucao = useMemo(() => {
    const listaJogos = Array.isArray(partidas?.[divisao]) ? partidas[divisao] : [];
    const reaisDiv = placaresReais?.[divisao] || {};
    const palpitesDiv = palpitesUsuarios?.[divisao] || {};
    const listaComps = Array.isArray(competidores) ? competidores.filter(ehCompetidorElegivel) : [];

    // Filtra apenas partidas que já têm placar real (ou seja, já aconteceram ou estão rolando)
    const jogosComPlacar = listaJogos
      .filter((j) => {
        const real = reaisDiv[j?.id];
        return real && ehPlacarPreenchido(real.mandante) && ehPlacarPreenchido(real.visitante);
      })
      .sort((a, b) => {
        const rodDiff = Number(a?.rodada || 0) - Number(b?.rodada || 0);
        if (rodDiff !== 0) return rodDiff;
        const dataA = `${a?.data || ""} ${a?.hora || ""}`;
        const dataB = `${b?.data || ""} ${b?.hora || ""}`;
        return dataA.localeCompare(dataB);
      });

    if (jogosComPlacar.length === 0) return [];

    const acumulados = {};
    listaComps.forEach((c) => {
      if (c?.id) acumulados[c.id] = 0;
    });

    const pontos = [];
    // Ponto inicial 0 para visualizar a arrancada
    const pontoInicial = { rodada: "Início" };
    listaComps.forEach((comp) => {
      if (!comp?.id) return;
      pontoInicial[obterIniciais(comp.nome || comp.login || "CMP")] = 0;
    });
    pontos.push(pontoInicial);

    jogosComPlacar.forEach((jogo, i) => {
      const m = String(jogo.mandante || "").toUpperCase().slice(0, 3);
      const v = String(jogo.visitante || "").toUpperCase().slice(0, 3);
      const label = `R${jogo.rodada} • ${m && v ? `${m}x${v}` : `J${i + 1}`}`;
      const pontoGrafico = { rodada: label };

      listaComps.forEach((comp) => {
        if (!comp?.id) return;
        const palpitesComp = palpitesDiv[comp.id] || {};
        const ptsJogo = Number(
          calcularPontosPartida(palpitesComp[jogo.id], reaisDiv[jogo.id], jogo, regras)?.pontos || 0
        );
        acumulados[comp.id] = (acumulados[comp.id] || 0) + ptsJogo;
        pontoGrafico[obterIniciais(comp.nome || comp.login || "CMP")] = acumulados[comp.id];
      });

      pontos.push(pontoGrafico);
    });

    return pontos;
  }, [partidas, divisao, placaresReais, palpitesUsuarios, competidores, regras]);

  const tabelaClassificacao = useMemo(() => {
    if (divisao === "PL") {
      return clubesAtuais
        .map((c) => ({
          ...c,
          ...(TABELA_BASE_PREMIER_LEAGUE[c.id] || {
            pts: 0,
            pj: 0,
            vit: 0,
            emp: 0,
            der: 0,
            gp: 0,
            gc: 0,
            sg: 0
          })
        }))
        .sort((a, b) => {
          if (b.pts !== a.pts) return b.pts - a.pts;
          if (b.sg !== a.sg) return b.sg - a.sg;
          if (b.gp !== a.gp) return b.gp - a.gp;
          return a.nome.localeCompare(b.nome, "pt-BR");
        });
    }
    return calcularTabelaClassificacao(clubesAtuais, partidas[divisao], placaresReais[divisao]);
  }, [clubesAtuais, partidas, divisao, placaresReais]);

  const handleExportarRelatorioImagem = () => {
    const alturaClassificacaoDyn = Math.max(180, 110 + rankingCalculado.length * 60);
    const alturaTotalCanvas = Math.max(1680, 210 + alturaClassificacaoDyn + 36 + 340 + 36 + 210 + 70);
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = alturaTotalCanvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, 1080, alturaTotalCanvas);
    grad.addColorStop(0, "#020617");
    grad.addColorStop(0.5, "#064e3b");
    grad.addColorStop(1, "#020617");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, alturaTotalCanvas);

    ctx.fillStyle = "#fbbf24";
    ctx.font = "bold 26px sans-serif";
    ctx.fillText("BOLÃO DOS AMIGOS • EDIÇÃO ESPECIAL 10 ANOS", 60, 80);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 32px sans-serif";
    ctx.fillText(`Relatório Oficial & Desempenho • ${tituloCompeticaoAtual}`, 60, 135, 960);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "20px sans-serif";
    ctx.fillText(`Gerado em ${new Date().toLocaleString("pt-BR")} • Rodada ${rodadaSelecionada}`, 60, 172, 960);

    const alturaClassificacao = Math.max(180, 110 + rankingCalculado.length * 60);
    ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
    ctx.fillRect(60, 205, 960, alturaClassificacao);

    ctx.fillStyle = "#34d399";
    ctx.font = "bold 24px sans-serif";
    ctx.fillText("CLASSIFICAÇÃO GERAL DOS COMPETIDORES", 90, 250);

    rankingCalculado.forEach((comp, idx) => {
      const y = 305 + idx * 60;
      ctx.fillStyle = idx === 0 ? "#fbbf24" : "#e2e8f0";
      ctx.font = "bold 24px sans-serif";
      ctx.fillText(`${idx + 1}º  ${comp.nome} (${obterIniciais(comp.nome)})`, 90, y, 540);

      ctx.fillStyle = "#34d399";
      ctx.fillText(`${comp.totalPontos} pts`, 660, y);

      ctx.fillStyle = "#94a3b8";
      ctx.font = "19px sans-serif";
      ctx.fillText(`Exatos: ${comp.exatos} | Casad.: ${comp.casadinhas}`, 785, y, 210);
    });

    const yGrafico = 205 + alturaClassificacao + 35;
    const listaGrafico = rankingCalculado;
    const alturaGrafico = 360;

    ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
    ctx.fillRect(60, yGrafico, 960, alturaGrafico);
    ctx.fillStyle = "#fbbf24";
    ctx.font = "bold 24px sans-serif";
    ctx.fillText(`EVOLUÇÃO ACUMULADA ATÉ A RODADA ${rodadaSelecionada}`, 90, yGrafico + 48);

    const maxPts = Math.max(10, ...rankingCalculado.map((c) => c.totalPontos));
    const coresCompetidores = {
      "jonathan silva": "#10b981",
      "jonas timba": "#f59e0b",
      "luciano macieira": "#38bdf8",
      "jardel": "#f43f5e",
      "antonio jose da silva": "#a855f7",
      "eduardovitor87": "#84cc16",
      "deco": "#ffffff",
      "manoel felix": "#2563eb",
      "clerivan lucas": "#ef4444"
    };
    const obterCorCompetidor = (nome = "") => {
      const chave = String(nome).trim().toLowerCase();
      return coresCompetidores[chave] || "#10b981";
    };
    const xInicio = 140;
    const xFim = 920;
    const yBase = yGrafico + alturaGrafico - 50;
    const yTopo = yGrafico + 90;
    const hArea = yBase - yTopo;
    const nPontos = Math.max(1, listaGrafico.length);

    // Grade horizontal suave e eixo Y
    ctx.strokeStyle = "rgba(148, 163, 184, 0.2)";
    ctx.lineWidth = 1;
    ctx.fillStyle = "#94a3b8";
    ctx.font = "16px sans-serif";
    for (let g = 0; g <= 4; g++) {
      const yg = yBase - (g / 4) * hArea;
      const val = Math.round((g / 4) * maxPts);
      ctx.beginPath();
      ctx.moveTo(xInicio, yg);
      ctx.lineTo(xFim, yg);
      ctx.stroke();
      ctx.fillText(String(val), xInicio - 48, yg + 5);
    }

    // Linha principal conectando os competidores (evolução visual em linha)
    ctx.beginPath();
    ctx.strokeStyle = "#10b981";
    ctx.lineWidth = 4;
    listaGrafico.forEach((comp, idx) => {
      const x = nPontos === 1 ? (xInicio + xFim) / 2 : xInicio + (idx / (nPontos - 1)) * (xFim - xInicio);
      const y = yBase - (comp.totalPontos / maxPts) * hArea;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Pontos e rótulos de cada competidor
    listaGrafico.forEach((comp, idx) => {
      const x = nPontos === 1 ? (xInicio + xFim) / 2 : xInicio + (idx / (nPontos - 1)) * (xFim - xInicio);
      const y = yBase - (comp.totalPontos / maxPts) * hArea;
      const cor = obterCorCompetidor(comp.nome);

      ctx.beginPath();
      ctx.arc(x, y, 8, 0, Math.PI * 2);
      ctx.fillStyle = cor;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#0f172a";
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 16px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`${comp.totalPontos} pts`, x, y - 16);

      ctx.fillStyle = "#e2e8f0";
      ctx.font = "bold 17px sans-serif";
      ctx.fillText(obterIniciais(comp.nome), x, yBase + 28);
    });
    ctx.textAlign = "left";

    // Rodapé com as pílulas (tags) dos competidores mantendo nomes e cores originais
    const rodapeCompetidores = [
      { nome: "Jonathan Silva", cor: "#10b981" },
      { nome: "JONAS TIMBA", cor: "#f59e0b" },
      { nome: "Luciano macieira", cor: "#38bdf8" },
      { nome: "Jardel", cor: "#f43f5e" },
      { nome: "Antonio jose da silva", cor: "#a855f7" },
      { nome: "eduardovitor87", cor: "#84cc16" },
      { nome: "Deco", cor: "#ffffff" },
      { nome: "Manoel Felix", cor: "#2563eb" }
    ];

    const yRodape = yGrafico + alturaGrafico + 26;
    let fontSizeTag = 12;
    let gapTag = 8;
    let padX = 10;
    const hTag = 28;
    const maxLinhaW = 960;

    ctx.font = `bold ${fontSizeTag}px sans-serif`;
    let widths = rodapeCompetidores.map((item) => ctx.measureText(item.nome).width + padX * 2);
    let totalW = widths.reduce((a, b) => a + b, 0) + gapTag * (rodapeCompetidores.length - 1);

    // Reduz levemente a fonte se passar da largura segura para nunca cortar na impressão
    while (totalW > maxLinhaW && fontSizeTag > 9) {
      fontSizeTag -= 0.5;
      gapTag = Math.max(4, gapTag - 0.5);
      padX = Math.max(6, padX - 0.5);
      ctx.font = `bold ${fontSizeTag}px sans-serif`;
      widths = rodapeCompetidores.map((item) => ctx.measureText(item.nome).width + padX * 2);
      totalW = widths.reduce((a, b) => a + b, 0) + gapTag * (rodapeCompetidores.length - 1);
    }

    const desenharLinhaTags = (itens, wItens, yTop) => {
      const linhaW = wItens.reduce((a, b) => a + b, 0) + gapTag * (itens.length - 1);
      let xCur = (canvas.width - linhaW) / 2;
      itens.forEach((item, i) => {
        const w = wItens[i];
        const r = hTag / 2;
        ctx.beginPath();
        ctx.moveTo(xCur + r, yTop);
        ctx.lineTo(xCur + w - r, yTop);
        ctx.quadraticCurveTo(xCur + w, yTop, xCur + w, yTop + r);
        ctx.lineTo(xCur + w, yTop + hTag - r);
        ctx.quadraticCurveTo(xCur + w, yTop + hTag, xCur + w - r, yTop + hTag);
        ctx.lineTo(xCur + r, yTop + hTag);
        ctx.quadraticCurveTo(xCur, yTop + hTag, xCur, yTop + hTag - r);
        ctx.lineTo(xCur, yTop + r);
        ctx.quadraticCurveTo(xCur, yTop, xCur + r, yTop);
        ctx.closePath();

        ctx.fillStyle = "rgba(15, 23, 42, 0.92)";
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = item.cor;
        ctx.stroke();

        ctx.fillStyle = item.cor;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(item.nome, xCur + w / 2, yTop + hTag / 2 + 1);
        xCur += w + gapTag;
      });
    };

    desenharLinhaTags(rodapeCompetidores, widths, yRodape);

    // Mensagens de destaque: Líder (1º) e Bola Murcha (Último)
    if (rankingCalculado.length >= 2) {
      const lider = rankingCalculado[0];
      const lanterna = rankingCalculado[rankingCalculado.length - 1];
      const yCardMsg = yRodape + hTag + 20;
      const wCardMsg = 468;
      const hCardMsg = 78;
      const gapCards = 24;
      const xLider = (canvas.width - (wCardMsg * 2 + gapCards)) / 2;
      const xLanterna = xLider + wCardMsg + gapCards;

      const desenharCardMsg = (x, y, w, h, corBorda, titulo, texto1, texto2) => {
        const r = 12;
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();

        ctx.fillStyle = "rgba(15, 23, 42, 0.94)";
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = corBorda;
        ctx.stroke();

        ctx.textAlign = "left";
        ctx.textBaseline = "alphabetic";
        ctx.fillStyle = corBorda;
        ctx.font = "bold 14px sans-serif";
        ctx.fillText(titulo, x + 16, y + 24);

        ctx.fillStyle = "#f8fafc";
        ctx.font = "bold 15px sans-serif";
        ctx.fillText(texto1, x + 16, y + 47);

        ctx.fillStyle = "#cbd5e1";
        ctx.font = "13px sans-serif";
        ctx.fillText(texto2, x + 16, y + 66);
      };

      const mensagensLider = [
        "Mandou bem demais! Segue firme na ponta da tabela.",
        "Tá voando baixo! O pessoal já tá mirando suas costas.",
        "Aula de palpite! Líder isolado na moral.",
        "Só tapa de qualidade! Segue o líder que é sucesso.",
        "Quem tá na frente dita o ritmo. Parabéns, líder!",
        "Tá com o pé quente! Difícil segurar essa fase."
      ];

      const mensagensLanterna = [
        "Acorda pra vida! Hora de caprichar nos palpites.",
        "Tá segurando a lanterna com força, hein? Vai clarear!",
        "Abaixo de você só o subsolo. Reage na próxima rodada!",
        "Errar é humano, mas insistir no erro é arte.",
        "Bola murcha oficial! Nem o chute no escuro tá entrando.",
        "Se o bolão fosse de ponta-cabeça, você já era campeão!"
      ];

      const msgLider = mensagensLider[Math.floor(Math.random() * mensagensLider.length)];
      const msgLanterna = mensagensLanterna[Math.floor(Math.random() * mensagensLanterna.length)];

      desenharCardMsg(
        xLider,
        yCardMsg,
        wCardMsg,
        hCardMsg,
        "#fbbf24",
        "PARABÉNS, LÍDER!",
        `${lider.nome} (${lider.totalPontos} pts)`,
        msgLider
      );

      desenharCardMsg(
        xLanterna,
        yCardMsg,
        wCardMsg,
        hCardMsg,
        "#f43f5e",
        "BOLA MURCHA DA RODADA",
        `${lanterna.nome} (${lanterna.totalPontos} pts)`,
        msgLanterna
      );
    }

    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";

    const dataUrlRelatorio = canvas.toDataURL("image/png");
    window.__ultimoRelatorioPng = dataUrlRelatorio;

    if (window.__modoExportarPdf) {
      window.__modoExportarPdf = false;
      const iframe = document.createElement("iframe");
      iframe.style.position = "fixed";
      iframe.style.right = "0";
      iframe.style.bottom = "0";
      iframe.style.width = "0";
      iframe.style.height = "0";
      iframe.style.border = "0";
      document.body.appendChild(iframe);

      const doc = iframe.contentWindow.document;
      doc.open();
      doc.write(
        '<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8" />' +
        '<title>Relatório Oficial - Bolão 2027</title>' +
        '<style>' +
        '@page { size: A4 portrait; margin: 0; }' +
        'html, body { margin: 0; padding: 0; width: 210mm; height: 297mm; background: #061412; display: flex; align-items: center; justify-content: center; overflow: hidden; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }' +
        'img { width: 100%; height: 100%; object-fit: contain; }' +
        '</style></head><body>' +
        '<img src="' + dataUrlRelatorio + '" />' +
        '</body></html>'
      );
      doc.close();

      const img = doc.querySelector("img");
      const imprimir = () => {
        try {
          iframe.contentWindow.focus();
          iframe.contentWindow.print();
        } finally {
          setTimeout(() => iframe.remove(), 1500);
        }
      };
      if (img && img.complete) imprimir();
      else if (img) img.onload = imprimir;
      exibirToast("Abrindo PDF do relatório em 1 página A4 vertical!");
      return;
    }

    const link = document.createElement("a");
    link.download = `relatorio-bolao-${divisao}-rodada-${rodadaSelecionada}.png`;
    link.href = dataUrlRelatorio;
    link.click();
    exibirToast("Imagem PNG do relatório baixada com sucesso!");
  };

  const handleExportarRelatorioPDF = () => {
    window.__modoExportarPdf = true;
    const botoes = Array.from(document.querySelectorAll("button"));
    const btnImg = botoes.find((b) => b.textContent && b.textContent.includes("Enviar Imagem (PNG)"));
    if (btnImg) {
      btnImg.click();
    } else {
      window.__modoExportarPdf = false;
      window.print();
    }
  };

  if (mostrarAbertura) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{
            background:
              "radial-gradient(circle at 50% 25%, rgba(16, 185, 129, 0.35), transparent 55%), radial-gradient(circle at 50% 80%, rgba(245, 158, 11, 0.25), transparent 60%)"
          }}
        />

        <div className="relative z-10 max-w-lg w-full bg-slate-900/80 backdrop-blur-xl border border-emerald-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full badge-10-anos bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-extrabold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Desde 2017 • Celebrando 10 Anos
          </div>

          <BrasaoOficial10Anos tamanho="hero" />

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Bolão dos Amigos <span className="text-amber-400">2027</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-950/70 border border-slate-800 rounded-2xl p-4">
              “Uma década de história em campo! Este bolão celebra{" "}
              <span className="text-emerald-400 font-bold">10 anos de amizade, resenha e parceria</span> — onde cada
              palpite virou memória e cada rodada fortalece nossa{" "}
              <span className="text-amber-300 font-bold">união</span>. Que 2027 seja épico: muita disputa sadia, boas
              risadas e emoção a cada gol!”
            </p>
          </div>

          <button
            onClick={() => setMostrarAbertura(false)}
            className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-emerald-500 via-emerald-400 to-amber-400 text-slate-950 font-black text-sm sm:text-base uppercase tracking-wider shadow-lg shadow-emerald-950/60 hover:brightness-110 active:scale-[0.99] transition flex items-center justify-center gap-2"
          >
            <Trophy className="w-5 h-5" />
            Entrar em Campo
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  if (!usuarioLogado) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            background:
              "radial-gradient(circle at 20% 20%, rgba(16, 185, 129, 0.35), transparent 50%), radial-gradient(circle at 80% 80%, rgba(245, 158, 11, 0.25), transparent 50%)"
          }}
        />

        <div className="relative z-10 max-w-md w-full bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BrasaoOficial10Anos tamanho="mini" />
              <div>
                <h2 className="text-lg font-black text-white leading-tight">Acesso ao Bolão 2027</h2>
                <p className="text-xs text-emerald-400 font-semibold">Edição Especial 10 Anos</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMostrarAbertura(true)}
              className="text-xs text-slate-400 hover:text-white underline"
            >
              Capa
            </button>
          </div>

          {modoAuth !== "recuperar" && (
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-slate-950 border border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setModoAuth("login");
                  setErroAuth("");
                }}
                className={`py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition ${
                  modoAuth === "login"
                    ? "bg-emerald-500 text-slate-950 shadow"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <LogIn className="w-3.5 h-3.5" />
                Entrar
              </button>
              <button
                type="button"
                onClick={() => {
                  setModoAuth("cadastro");
                  setErroAuth("");
                }}
                className={`py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition ${
                  modoAuth === "cadastro"
                    ? "bg-amber-400 text-slate-950 shadow"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <UserPlus className="w-3.5 h-3.5" />
                Novo Cadastro
              </button>
            </div>
          )}

          {erroAuth && (
            <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{erroAuth}</span>
            </div>
          )}

          {modoAuth === "login" ? (
            <form onSubmit={handleFazerLogin} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Nome e Sobrenome</label>
                <input
                  type="text"
                  value={loginInput}
                  onChange={(e) => setLoginInput(e.target.value)}
                  placeholder="Ex: ADM Bolão"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:border-emerald-400 focus:outline-none"
                  required
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-slate-300">Senha</label>
                  <button
                    type="button"
                    onClick={() => {
                      setErroAuth("");
                      setRecuperarNome(loginInput);
                      setModoAuth("recuperar");
                    }}
                    className="text-[11px] font-bold text-amber-400 hover:text-amber-300 underline"
                  >
                    Esqueci minha senha
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={mostrarSenha ? "text" : "password"}
                    value={senhaInput}
                    onChange={(e) => setSenhaInput(e.target.value)}
                    placeholder="Digite sua senha"
                    className="w-full px-3.5 py-2.5 pr-10 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:border-emerald-400 focus:outline-none"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setMostrarSenha((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    {mostrarSenha ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-400 text-slate-950 font-black text-sm uppercase tracking-wider hover:brightness-110 transition shadow-lg"
              >
                Acessar Minhas Apostas
              </button>
            </form>
          ) : modoAuth === "recuperar" ? (
            <form onSubmit={handleRedefinirSenha} className="space-y-3.5">
              <div className="p-3 rounded-xl bg-amber-400/10 border border-amber-400/30 text-[11px] text-amber-200 leading-relaxed">
                Redefina sua senha sem criar outro cadastro. Todas as suas <strong>apostas das rodadas</strong> e{" "}
                <strong>apostas surpresas</strong> permanecerão salvas intactas.
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Nome e Sobrenome Cadastrado *
                </label>
                <input
                  type="text"
                  value={recuperarNome}
                  onChange={(e) => setRecuperarNome(e.target.value)}
                  placeholder="Digite seu Nome e Sobrenome"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:border-amber-400 focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Nova Senha *</label>
                  <input
                    type="password"
                    value={recuperarNovaSenha}
                    onChange={(e) => setRecuperarNovaSenha(e.target.value)}
                    placeholder="Nova senha"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:border-amber-400 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Confirmar Senha *</label>
                  <input
                    type="password"
                    value={recuperarConfirmarSenha}
                    onChange={(e) => setRecuperarConfirmarSenha(e.target.value)}
                    placeholder="Repita a senha"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:border-amber-400 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-emerald-400 text-slate-950 font-black text-sm uppercase tracking-wider hover:brightness-110 transition shadow-lg"
              >
                Salvar Nova Senha e Entrar
              </button>

              <button
                type="button"
                onClick={() => {
                  setErroAuth("");
                  setModoAuth("login");
                }}
                className="w-full py-2 text-xs font-bold text-slate-400 hover:text-white"
              >
                ← Voltar para o Login
              </button>
            </form>
          ) : (
            <form onSubmit={handleCadastrarCompetidor} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Nome e Sobrenome *</label>
                <input
                  type="text"
                  value={novoNome}
                  onChange={(e) => setNovoNome(e.target.value)}
                  placeholder="Ex: João Silva"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:border-amber-400 focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Senha *</label>
                  <input
                    type="password"
                    value={novaSenha}
                    onChange={(e) => setNovaSenha(e.target.value)}
                    placeholder="Crie sua senha"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:border-amber-400 focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">WhatsApp</label>
                  <input
                    type="text"
                    value={novoTelefone}
                    onChange={(e) => setNovoTelefone(formatarCelular(e.target.value))}
                    placeholder="(81) 99999-9999"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Foto do Perfil (Opcional)</label>
                <label className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-slate-950 border border-dashed border-slate-700 text-xs text-slate-300 hover:border-amber-400 cursor-pointer">
                  <Camera className="w-4 h-4 text-amber-400" />
                  <span>{novaFoto ? "Foto anexada com sucesso!" : "Anexar foto do competidor"}</span>
                  <input type="file" accept="image/*" onChange={handleUploadFoto} className="hidden" />
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-emerald-400 text-slate-950 font-black text-sm uppercase tracking-wider hover:brightness-110 transition shadow-lg"
              >
                Concluir Cadastro e Entrar
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  const jogosDaDivisao = Array.isArray(partidas?.[divisao]) ? partidas[divisao] : [];
  const rodadasDisponiveisDivisao = [...new Set(jogosDaDivisao.map((p) => Number(p.rodada || 1)))].sort(
    (a, b) => a - b
  );
  const fimRodada17PLMs = new Date("2026-12-27T18:15:00-03:00").getTime();
  const rodadasVisiveisUsuario = isAdmin
    ? rodadasDisponiveisDivisao
    : rodadasDisponiveisDivisao.filter((r) => {
        if (divisao === "PL" && Number(r) === 16) return false;
        if (divisao === "PL" && Number(r) === 17 && agoraTimestamp >= fimRodada17PLMs) return false;
        const jogosR = (Array.isArray(partidas?.[divisao]) ? partidas[divisao] : []).filter(
          (p) => Number(p.rodada) === Number(r)
        );
        if (jogosR.length === 0) return true;
        const todosEncerrados = jogosR.every((p) => {
          const st = String(p.status || "").toUpperCase();
          return Boolean(p.encerrado) || st === "ENCERRADO" || st === "FINISHED" || st === "FT";
        });
        return !todosEncerrados;
      });
  const rodadasSemR18PL = !isAdmin && divisao === "PL"
    ? rodadasVisiveisUsuario.filter((r) => Number(r) !== 18)
    : rodadasVisiveisUsuario;
  const listaRodadasExibicao = rodadasSemR18PL.length > 0 ? rodadasSemR18PL : rodadasDisponiveisDivisao;
  const rodadaAtivaReal = listaRodadasExibicao.includes(rodadaSelecionada)
    ? rodadaSelecionada
    : listaRodadasExibicao[0] || 1;

  const statusPrazoRodadaAtiva = verificarPrazoRodadaCBF(partidas[divisao], rodadaAtivaReal, agoraTimestamp);

  const jogosFiltradosRodada = jogosDaDivisao.filter((p) => {
    if (Number(p.rodada) !== Number(rodadaAtivaReal)) return false;
    if (filtroDataPartidas && p.data !== filtroDataPartidas) return false;
    return true;
  });

  const meusPalpitesRodada = palpitesUsuarios?.[divisao]?.[usuarioLogado.id] || {};
  const totalRodadas = Math.max(1, ...jogosDaDivisao.map((p) => Number(p.rodada || 1)));

  const abasNavegacao = [
    { id: "partidas", label: "Partidas", icon: Calendar },
    { id: "tabela", label: "Tabela", icon: Trophy },
    { id: "surpresas", label: "Surpresas", icon: Sparkles },
    { id: "ranking", label: "Ranking", icon: BarChart3 },
    { id: "artilheiros", label: "Artilheiros", icon: Trophy },
    ...(isAdmin ? [{ id: "pontuacao", label: "Pontuação", icon: Hash }] : []),
    { id: "aovivo", label: "Ao Vivo", icon: Clock },
    { id: "historico", label: "Histórico", icon: Hash },
    { id: "regras", label: "Regras", icon: Settings }
  ];
  const qtdJogosAoVivo = (Array.isArray(partidas?.[divisao]) ? partidas[divisao] : []).filter((j) => {
    const st = String(j.status || "").toUpperCase();
    const encerrado = Boolean(j.encerrado) || st === "ENCERRADO" || st === "FINISHED" || st === "FT";
    if (encerrado) return false;
    const statusLive = st === "IN_PLAY" || st === "PAUSED" || st === "LIVE" || st === "AO_VIVO" || st === "AO VIVO" || st === "EM ANDAMENTO";
    const tsIni = j?.data && j?.hora ? new Date(`${j.data}T${j.hora}:00-03:00`).getTime() : null;
    const diffMin = tsIni && !Number.isNaN(tsIni) ? (agoraTimestamp - tsIni) / 60000 : -1;
    return statusLive || (tsIni !== null && diffMin >= 0 && diffMin < 115);
  }).length;
  const temJogoAoVivo = qtdJogosAoVivo > 0;
  const competidoresFiltrados = Array.isArray(competidores) ? competidores.filter(ehCompetidorElegivel) : [];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-28 relative">
      <EfeitoGolBolinha eventoGol={eventoGol} />

      {mensagemToast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl bg-emerald-500 text-slate-950 font-extrabold text-xs sm:text-sm shadow-2xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{mensagemToast}</span>
        </div>
      )}

      <header className="sticky top-0 z-30 bg-slate-950/85 backdrop-blur-xl border-b border-slate-800/80">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <BrasaoOficial10Anos tamanho="mini" />
            <div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-black text-sm sm:text-base text-white tracking-tight">Bolão 2027</span>
                <span className="px-2 py-0.5 rounded-full badge-10-anos bg-amber-400/15 border border-amber-400/40 text-amber-300 text-[10px] font-black uppercase">
                  10 Anos
                </span>
                {divisao === "PL" && (
                  <span className="px-2 py-0.5 rounded-full bg-purple-500/20 border border-purple-400/40 text-purple-200 text-[10px] font-black uppercase">
                    
                  </span>
                )}
                {nuvemAtiva && (
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-[10px] font-bold flex items-center gap-1">
                    <Cloud className="w-3 h-3" />
                    Nuvem Ativa
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <span className="font-semibold text-emerald-400">{usuarioLogado.nome}</span>
                {isAdmin && (
                  <span className="px-1.5 py-0.2 rounded bg-amber-400 text-slate-950 font-black text-[9px] uppercase">
                    ADM
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex p-1 rounded-xl bg-slate-900 border border-slate-800">
              {[
                { id: "A", label: "Série A" },
                { id: "PE", label: "Pernambucano" }
              ].map((serie) => (
                <button
                  key={serie.id}
                  onClick={() => handleSelecionarDivisao(serie.id)}
                  className={`px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs font-black transition ${
                    divisao === serie.id
                      ? "bg-gradient-to-r from-emerald-500 to-amber-400 text-slate-950 shadow"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {serie.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setSomGolAtivo((prev) => !prev)}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold border transition ${
                somGolAtivo
                  ? "bg-emerald-600/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-600/30"
                  : "bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800"
              }`}
              title={somGolAtivo ? "Desativar som de gol" : "Ativar som de gol"}
            >
              {somGolAtivo ? "🔊 Gol: ON" : "🔇 Gol: OFF"}
            </button>

            <button
              onClick={handleLogout}
              title="Sair da conta"
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-rose-400 hover:border-rose-500/40 transition"
            >
              <LogOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setModalConfigAberto(true)}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-amber-300 hover:border-amber-400/50 hover:bg-amber-500/10 transition-all active:scale-95"
              title="Configurações"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>

                <div className="max-w-5xl mx-auto px-3 sm:px-6 pb-2.5 flex items-center gap-2 min-h-[36px]">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 shrink-0 z-10 pr-1">
            Competidores ({competidoresFiltrados.length}):
          </span>
          <div
            onWheel={(e) => {
              if (e.deltaY !== 0) {
                e.currentTarget.scrollLeft += e.deltaY;
              }
            }}
            className="esteira-competidores-wrapper relative flex-1 overflow-x-auto scroll-smooth cursor-grab active:cursor-grabbing"
          >
            <div className={`esteira-competidores-track ${perfilAbertoId ? "pausada" : ""}`}>
            {(competidoresSelecionadosGrafico.length > 0 ? competidoresFiltrados.filter((c) => competidoresSelecionadosGrafico.includes(c.id)) : competidoresFiltrados).map((comp, idx) => {
  const nomeExibicao = comp.nome || comp.login || "Competidor";
  const iniciais = obterIniciais(nomeExibicao);
  const estaOnline =
    !comp.suspenso &&
    (comp.id === usuarioLogado?.id ||
      (Boolean(comp.online) &&
        Number(comp.ultimoAcesso || 0) > 0 &&
        agoraTimestamp - Number(comp.ultimoAcesso) < 120000));

  const posIdx = rankingCalculado.findIndex((r) => r.id === comp.id);
  const dadosRank = posIdx >= 0 ? rankingCalculado[posIdx] : null;
  const posicaoTexto = posIdx >= 0 ? `${posIdx + 1}º lugar` : "Sem posição";
  const pontosTexto = dadosRank ? `${dadosRank.totalPontos} pts` : "0 pts";
  const telefoneTexto = comp.whatsapp || comp.telefone || "Não informado";
  const ultimoVistoComp = Number(msgsVistasPorComp?.[comp.id] || 0);
  const qtdNaoLidas =
    usuarioLogado?.id && comp.id && comp.id !== usuarioLogado.id
      ? (mensagensChat || []).filter(
          (m) => m.deId === comp.id && m.paraId === usuarioLogado.id && Number(m.em || 0) > ultimoVistoComp
        ).length
      : 0;

  return (
    <div
      key={comp.id || `${nomeExibicao}-${idx}`}
      className="relative group shrink-0"
    >
      <div
        onClick={(e) => {
          e.stopPropagation();
          const chaveComp = comp.id || `${nomeExibicao}-${idx}`;
          setPerfilAbertoId((atual) => (atual === chaveComp ? null : chaveComp));
          if (comp.id && usuarioLogado?.id && comp.id !== usuarioLogado.id) {
            setMsgsVistasPorComp((prev) => {
              const atualizado = { ...prev, [comp.id]: Date.now() };
              try {
                localStorage.setItem("bolao_chat_vistas_2027", JSON.stringify(atualizado));
              } catch {}
              return atualizado;
            });
          }
        }}
        className={`flex items-center gap-1.5 pl-1 pr-2.5 py-0.5 rounded-full border text-[11px] font-black cursor-pointer transition ${
          comp.suspenso
            ? "bg-rose-950/60 border-rose-500/60 text-rose-200"
            : comp.id === usuarioLogado?.id
            ? "bg-emerald-500/20 border-emerald-400 text-emerald-300"
            : "bg-slate-900 border-slate-700 text-slate-100 hover:border-amber-400/60"
        }`}
      >
        <div className="relative w-5 h-5 shrink-0">
          {comp.foto ? (
            <img
              src={comp.foto}
              alt={nomeExibicao}
              className="w-5 h-5 rounded-full object-cover"
            />
          ) : (
            <div className="w-5 h-5 rounded-full bg-slate-800 text-[9px] flex items-center justify-center text-amber-300 font-black">
              {iniciais}
            </div>
          )}
          {estaOnline && (
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 ring-1 ring-slate-950" />
          )}
          {!estaOnline && comp.notaStatus && (
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-amber-400 ring-1 ring-slate-950" />
          )}
        </div>
        <span className="whitespace-nowrap">{iniciais}</span>
        {qtdNaoLidas > 0 && (
          <span
            title={`${qtdNaoLidas} nova(s) mensagem(ns)`}
            className="absolute -top-1 -right-1 z-20 min-w-[17px] h-[17px] px-1 rounded-full bg-rose-500 text-white text-[9px] font-black flex items-center justify-center shadow-lg ring-2 ring-slate-950 animate-pulse"
          >
            {qtdNaoLidas > 9 ? "9+" : qtdNaoLidas}
          </span>
        )}
      </div>

      {/* Card flutuante ao passar o cursor do mouse */}
      {perfilAbertoId === (comp.id || `${nomeExibicao}-${idx}`) && (createPortal(
        <div
          onClick={(e) => {
            e.stopPropagation();
            setPerfilAbertoId(null);
          }}
          className="fixed inset-0 z-[9999] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xs rounded-2xl bg-slate-950 border border-slate-700 shadow-2xl p-4 text-left space-y-2"
          >
        <div className="flex items-center gap-3">
          <div className="relative w-12 h-12 shrink-0">
            {comp.foto ? (
              <img
                src={comp.foto}
                alt={nomeExibicao}
                className="w-12 h-12 rounded-full object-cover ring-2 ring-amber-400/50"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 text-sm flex items-center justify-center text-amber-300 font-black">
                {iniciais}
              </div>
            )}
            {estaOnline && (
              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-slate-950" />
            )}
          </div>
          <div className="flex-1 min-w-0 flex items-center justify-between gap-2">
          <span className="text-sm font-black text-white truncate">{nomeExibicao}</span>
          <span
            className={`px-1.5 py-0.5 rounded-full text-[9px] font-black uppercase ${
              comp.suspenso
                ? "bg-slate-700/60 text-slate-300"
                : estaOnline
                ? "bg-emerald-500/20 text-emerald-300"
                : "bg-slate-800 text-slate-400"
            }`}
          >
            {comp.suspenso ? "Suspenso" : estaOnline ? "Online" : "Offline"}
          </span>
          </div>
        </div>

        <div className="text-[11px] text-amber-300 font-black flex items-center justify-between pt-1 border-t border-slate-800/80">
          <span>Ranking: {posicaoTexto}</span>
          <span className="text-emerald-400">{pontosTexto}</span>
        </div>

        <div className="text-[10px] text-slate-400 space-y-0.5 pt-1 border-t border-slate-800/80">
          <div>
            <strong className="text-slate-300">WhatsApp:</strong> {telefoneTexto}
          </div>
          {comp.clubeCoracao && (
            <div>
              <strong className="text-slate-300">Clube:</strong> {comp.clubeCoracao}
            </div>
          )}
        </div>

        {/* Nota / Status estilo Instagram */}
        <div className="pt-2 border-t border-slate-800/80 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-300">
              Nota / Status
            </span>
          </div>
          {comp.notaStatus ? (
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-900 border border-amber-400/30 text-[11px] text-slate-100 italic">
              "{comp.notaStatus}"
            </div>
          ) : (
            <div className="text-[10px] text-slate-500">Nenhuma nota publicada ainda.</div>
          )}

          {comp.id === usuarioLogado?.id && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const texto = notaStatusInput.trim().slice(0, 80);
                setCompetidores((prev) =>
                  prev.map((c) =>
                    c.id === usuarioLogado.id
                      ? { ...c, notaStatus: texto, notaStatusEm: Date.now() }
                      : c
                  )
                );
                setNotaStatusInput("");
                if (typeof exibirToast === "function") {
                  exibirToast(texto ? "Nota publicada!" : "Nota removida.");
                }
              }}
              className="flex items-center gap-1.5 pt-1"
            >
              <input
                type="text"
                maxLength={80}
                value={notaStatusInput}
                onChange={(e) => setNotaStatusInput(e.target.value)}
                placeholder="Escreva uma provocação..."
                className="flex-1 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-[11px] text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                className="px-2.5 py-1.5 rounded-lg bg-amber-400 text-slate-950 font-black text-[10px] uppercase hover:brightness-110 transition"
              >
                Salvar
              </button>
            </form>
          )}
        </div>

        {/* Caixa de Entrada (apenas no proprio perfil) */}
        {usuarioLogado?.id && comp.id === usuarioLogado.id && (() => {
          const recebidas = (mensagensChat || [])
            .filter((m) => m.paraId === usuarioLogado.id)
            .slice(-15)
            .reverse();
          const idsRecebidas = recebidas.map((m) => m.id);
          const selecionadasAqui = idsRecebidas.filter((id) => msgsSelecionadas.includes(id));
          const todasMarcadas = idsRecebidas.length > 0 && selecionadasAqui.length === idsRecebidas.length;

          const alternarMsg = (id) => {
            setMsgsSelecionadas((prev) =>
              prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
            );
          };

          const alternarTodas = () => {
            if (todasMarcadas) {
              setMsgsSelecionadas((prev) => prev.filter((id) => !idsRecebidas.includes(id)));
            } else {
              setMsgsSelecionadas((prev) => Array.from(new Set([...prev, ...idsRecebidas])));
            }
          };

          const excluirMensagens = (idsParaRemover) => {
            if (!idsParaRemover.length) return;
            setMensagensChat((prev) => {
              const atualizada = prev.filter((m) => !idsParaRemover.includes(m.id));
              try {
                localStorage.setItem("bolao_chat_2027", JSON.stringify(atualizada));
              } catch {}
              return atualizada;
            });
            setMsgsSelecionadas((prev) => prev.filter((id) => !idsParaRemover.includes(id)));
          };

          return (
            <div className="pt-2 border-t border-slate-800/80 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-300">
                  Caixa de Entrada ({recebidas.length})
                </span>
                {recebidas.length > 0 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={alternarTodas}
                      className="text-[9px] font-bold uppercase tracking-wide text-slate-300 hover:text-amber-300 cursor-pointer"
                    >
                      {todasMarcadas ? "Desmarcar" : "Marcar todas"}
                    </button>
                    {selecionadasAqui.length > 0 && (
                      <button
                        type="button"
                        onClick={() => excluirMensagens(selecionadasAqui)}
                        className="px-2 py-0.5 rounded bg-rose-500/20 border border-rose-500/50 text-rose-300 hover:bg-rose-500 hover:text-white text-[9px] font-black uppercase tracking-wide cursor-pointer transition-colors"
                      >
                        Excluir ({selecionadasAqui.length})
                      </button>
                    )}
                  </div>
                )}
              </div>
              <div className="max-h-36 overflow-y-auto space-y-1.5 pr-1">
                {recebidas.length === 0 ? (
                  <div className="text-[10px] text-slate-500">Nenhuma mensagem recebida ainda.</div>
                ) : (
                  recebidas.map((m) => {
                    const remetente = (competidores || []).find((x) => x.id === m.deId);
                    const nomeRem = remetente?.nome || remetente?.apelido || "ADM / Sistema";
                    const marcada = msgsSelecionadas.includes(m.id);
                    return (
                      <div
                        key={m.id}
                        onClick={() => alternarMsg(m.id)}
                        className={`rounded-lg border px-2.5 py-1.5 text-[11px] cursor-pointer transition-colors ${
                          marcada
                            ? "bg-rose-950/35 border-rose-500/60"
                            : "bg-slate-900/90 border-slate-700/70 hover:border-slate-600"
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <input
                            type="checkbox"
                            checked={marcada}
                            onChange={() => alternarMsg(m.id)}
                            onClick={(e) => e.stopPropagation()}
                            className="mt-0.5 accent-rose-500 cursor-pointer shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2 mb-0.5">
                              <span className="font-bold text-emerald-300 truncate">{nomeRem}</span>
                              <div className="flex items-center gap-1.5 shrink-0">
                                {m.em && (
                                  <span className="text-[9px] text-slate-400">
                                    {new Date(Number(m.em)).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
                                  </span>
                                )}
                                <button
                                  type="button"
                                  title="Excluir mensagem"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    excluirMensagens([m.id]);
                                  }}
                                  className="text-[10px] text-slate-400 hover:text-rose-400 cursor-pointer"
                                >
                                  ✕
                                </button>
                              </div>
                            </div>
                            <div className="text-slate-200 break-words">{m.texto}</div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })()}

        {/* Chat direto 1 a 1 */}
        {usuarioLogado?.id && comp.id && comp.id !== usuarioLogado.id && (() => {
          const conversa = (mensagensChat || []).filter(
            (m) =>
              (m.deId === usuarioLogado.id && m.paraId === comp.id) ||
              (m.deId === comp.id && m.paraId === usuarioLogado.id)
          ).slice(-12);

          return (
            <div className="pt-2 border-t border-slate-800/80 space-y-1.5">
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-300">
                Chat Direto
              </span>
              <div className="max-h-28 overflow-y-auto space-y-1 pr-1">
                {conversa.length === 0 ? (
                  <div className="text-[10px] text-slate-500">Nenhuma mensagem ainda. Mande a primeira!</div>
                ) : (
                  conversa.map((m) => {
                    const souEu = m.deId === usuarioLogado.id;
                    return (
                      <div
                        key={m.id}
                        className={`flex ${souEu ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`px-2 py-1 rounded-lg text-[10px] max-w-[85%] break-words ${
                            souEu
                              ? "bg-emerald-500/20 border border-emerald-500/40 text-emerald-100"
                              : "bg-slate-800 border border-slate-700 text-slate-200"
                          }`}
                        >
                          {m.texto}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const texto = chatMsgInput.trim().slice(0, 140);
                  if (!texto) return;
                  const novaMsg = {
                    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                    deId: usuarioLogado.id,
                    paraId: comp.id,
                    texto,
                    em: Date.now()
                  };
                  setMensagensChat((prev) => {
                    const atualizada = [...prev, novaMsg].slice(-200);
                    try {
                      localStorage.setItem("bolao_chat_2027", JSON.stringify(atualizada));
                    } catch {}
                    return atualizada;
                  });
                  setChatMsgInput("");
                }}
                className="flex items-center gap-1.5 pt-1"
              >
                <input
                  type="text"
                  maxLength={140}
                  value={chatMsgInput}
                  onChange={(e) => setChatMsgInput(e.target.value)}
                  placeholder={`Msg para ${iniciais}...`}
                  className="flex-1 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-[11px] text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400"
                />
                <button
                  type="submit"
                  className="px-2.5 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-black text-[10px] uppercase hover:brightness-110 transition"
                >
                  Enviar
                </button>
              </form>
            </div>
          );
        })()}
      </div></div>, document.body))}</div>
  );
})}
          </div>
        </div>
          </div>
      </header>

      <main className="max-w-5xl mx-auto px-3 sm:px-6 pt-4 space-y-4">
        {abaAtiva === "partidas" && (
          <div className="space-y-4">
            <div
              className={`p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-3 ${
                statusPrazoRodadaAtiva.travado
                  ? "bg-slate-800/80 border-slate-700 text-slate-200"
                  : "bg-slate-900/90 border-emerald-500/30 text-slate-100"
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`p-2.5 rounded-xl ${
                    statusPrazoRodadaAtiva.travado
                      ? "bg-slate-700/60 text-slate-300"
                      : "bg-emerald-500/20 text-emerald-400"
                  }`}
                >
                  {statusPrazoRodadaAtiva.travado ? (
                    <Lock className="w-5 h-5" />
                  ) : (
                    <Clock className="w-5 h-5" />
                  )}
                </div>
                <div className="space-y-0.5">
                  <div className="text-xs sm:text-sm font-black flex items-center gap-2 flex-wrap">
                    <span>
                      {statusPrazoRodadaAtiva.travado
                        ? (((Array.isArray(partidas) ? partidas : (partidas?.[divisao] || [])).filter((p) => Number(p.rodada) === Number(rodadaAtivaReal)).length > 0 && (Array.isArray(partidas) ? partidas : (partidas?.[divisao] || [])).filter((p) => Number(p.rodada) === Number(rodadaAtivaReal)).every((p) => p.status === "ENCERRADO" || p.encerrado)) ? `Rodada ${rodadaAtivaReal} Encerrada` : `Rodada ${rodadaAtivaReal} Encerrada`)
                        : `Simulações Abertas • Minhas Apostas (${usuarioLogado.nome})`}
                    </span>
                    <span className="text-[11px] font-bold text-amber-300">- {tituloCompeticaoAtual}</span>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    1º jogo da rodada: <strong>{statusPrazoRodadaAtiva.primeiraPartidaTexto}</strong> • Limite para
                    envio/alteração (5 min antes):{" "}
                    <strong className="text-amber-300">{statusPrazoRodadaAtiva.limiteTexto}</strong>.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    const idx = listaRodadasExibicao.indexOf(rodadaAtivaReal);
                    if (idx > 0) setRodadaSelecionada(listaRodadasExibicao[idx - 1]);
                  }}
                  disabled={listaRodadasExibicao.indexOf(rodadaAtivaReal) <= 0}
                  className="p-2 rounded-xl bg-slate-950 border border-slate-800 disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-xs font-black text-amber-300">
                  Rodada {rodadaAtivaReal} (Máx: {totalRodadas})
                </span>
                <button
                  onClick={() => {
                    const idx = rodadasDisponiveisDivisao.indexOf(rodadaAtivaReal);
                    if (idx >= 0 && idx < rodadasDisponiveisDivisao.length - 1) {
                      setRodadaSelecionada(rodadasDisponiveisDivisao[idx + 1]);
                    }
                  }}
                  disabled={
                    listaRodadasExibicao.indexOf(rodadaAtivaReal) >=
                    rodadasDisponiveisDivisao.length - 1
                  }
                  className="p-2 rounded-xl bg-slate-950 border border-slate-800 disabled:opacity-40"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {jogosFiltradosRodada.map((jogo) => {
                const mandante = mapaClubes[jogo.mandanteId];
                const visitante = mapaClubes[jogo.visitanteId];
                const meuPalpite = meusPalpitesRodada[jogo.id] || { mandante: "", visitante: "" };
                const placarReal = placaresReais?.[divisao]?.[jogo.id];
                const resultadoCalculado = calcularPontosPartida(meuPalpite, placarReal, jogo, regras);

                const temPlacarRealPL =
                  divisao === "PL" &&
                  placarReal &&
                  ehPlacarPreenchido(placarReal.mandante) &&
                  ehPlacarPreenchido(placarReal.visitante);

                const placarExibicaoMandante = temPlacarRealPL ? placarReal.mandante : meuPalpite.mandante;
                const placarExibicaoVisitante = temPlacarRealPL ? placarReal.visitante : meuPalpite.visitante;

                return (
                  <div
                    key={jogo.id}
                    className={`p-4 rounded-2xl bg-slate-900/90 border transition space-y-3 ${
                      jogo.jogoDificil
                        ? "border-amber-400/50 shadow-lg shadow-amber-950/20"
                        : "border-slate-800"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span className="font-semibold">
                        {jogo.data.split("-").reverse().join("/")} • {jogo.hora}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {jogo.adiado && (
                          <span className="px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 font-bold text-[10px]">
                            Adiado
                          </span>
                        )}
                        {jogo.jogoDificil && (
                          <span className="px-2 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 font-black text-[10px] flex items-center gap-1">
                            <Flame className="w-3 h-3" />+{jogo.bonusExtra || regras.bonusJogoDificil} pts Extra
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <EscudoComNome clube={mandante} />
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <input
                          type="number"
                          min="0"
                          max="99"
                          disabled={jogoTravado(jogo, agoraTimestamp)}
                          value={(jogoTravado(jogo, agoraTimestamp)) && temPlacarRealPL ? placarExibicaoMandante : meuPalpite.mandante}
                          onChange={(e) => atualizarPalpiteUsuario(jogo.id, "mandante", e.target.value)}
                          placeholder="-"
                          className="w-11 h-11 rounded-xl bg-slate-950 border border-slate-700 text-center text-base font-black text-white focus:border-emerald-400 focus:outline-none disabled:opacity-80"
                        />
                        <span className="text-xs font-black text-slate-500">X</span>
                        <input
                          type="number"
                          min="0"
                          max="99"
                          disabled={jogoTravado(jogo, agoraTimestamp)}
                          value={(jogoTravado(jogo, agoraTimestamp)) && temPlacarRealPL ? placarExibicaoVisitante : meuPalpite.visitante}
                          onChange={(e) => atualizarPalpiteUsuario(jogo.id, "visitante", e.target.value)}
                          placeholder="-"
                          className="w-11 h-11 rounded-xl bg-slate-950 border border-slate-700 text-center text-base font-black text-white focus:border-emerald-400 focus:outline-none disabled:opacity-80"
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex justify-end">
                        <EscudoComNome clube={visitante} invertido />
                      </div>
                    </div>

                    {divisao === "PL" && (() => {
  const ev = eventosAoVivoPL?.[jogo?.id] || {};
  const gols = Array.isArray(ev?.gols) ? ev.gols : [];
  const palpiteExibicaoPL = meuPalpite || {};

  // Define se a partida está encerrada ou ao vivo pelo horário (aprox. 115 min de jogo)
  const tsInicio =
    jogo?.data && jogo?.hora
      ? new Date(`${jogo.data}T${jogo.hora}:00`).getTime()
      : null;
  const diffMin = tsInicio ? (agoraTimestamp - tsInicio) / 60000 : -1;
  const statusExplicito = String(ev?.status || "").toUpperCase();

  const estaEncerrado =
    statusExplicito === "ENCERRADO" ||
    statusExplicito === "FT" ||
    (tsInicio !== null && diffMin >= 115);

  const estaAoVivo =
    !estaEncerrado &&
    (statusExplicito === "AO_VIVO" ||
      statusExplicito === "LIVE" ||
      (tsInicio !== null && diffMin >= 0 && diffMin < 115));

  return (
    <div className="mt-2.5 rounded-xl bg-slate-950/70 border border-slate-800 p-2.5 space-y-2 text-[11px]">
      <div className="flex flex-wrap items-center gap-2 min-w-0">
        {estaEncerrado ? (
          <span className="inline-flex items-center gap-1.5 font-black text-rose-400 tracking-wide shrink-0">
            <span className="w-2 h-2 rounded-full bg-rose-500" />
            ENCERRADO
          </span>
        ) : estaAoVivo ? (
          <span className="inline-flex items-center gap-1.5 font-black text-emerald-400 tracking-wide animate-pulse shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
            AO VIVO
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 font-black text-slate-400 tracking-wide shrink-0">
            <span className="w-2 h-2 rounded-full bg-slate-600" />
            AGENDADO
          </span>
        )}

        {gols.length > 0 ? (
          <span className="text-slate-200 font-medium">
            {gols
              .map((g) => {
                const sigla =
                  g?.sigla ||
                  (g?.time === "mandante" ? mandante?.sigla : visitante?.sigla) ||
                  "";
                const min = g?.minuto ? `${g.minuto}'` : "";
                return `⚽ ${g?.jogador || "Gol"} ${min}${sigla ? ` (${sigla})` : ""}`.trim();
              })
              .join(" • ")}
          </span>
        ) : (
          <span className="text-slate-500">Sem gols registrados</span>
        )}
      </div>

      <div className="flex items-center justify-start gap-2 pt-1.5 border-t border-slate-800/80">
        <span className="text-slate-400 font-semibold">Seu palpite:</span>
        <span className="font-black text-sky-300 tabular-nums">
          {palpiteExibicaoPL?.mandante !== "" && palpiteExibicaoPL?.mandante !== undefined
            ? palpiteExibicaoPL.mandante
            : "-"}{" "}
          x{" "}
          {palpiteExibicaoPL?.visitante !== "" && palpiteExibicaoPL?.visitante !== undefined
            ? palpiteExibicaoPL.visitante
            : "-"}
        </span>
      </div>
    </div>
  );
})()}

                    {placarReal &&
                      ehPlacarPreenchido(placarReal.mandante) &&
                      ehPlacarPreenchido(placarReal.visitante) && (
                        <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
                          <span className="text-slate-400">
                            Oficial:{" "}
                            <strong className="text-white">
                              {placarReal.mandante} x {placarReal.visitante}
                            </strong>
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full font-black text-[11px] ${
                              resultadoCalculado.pontos > 0
                                ? "bg-emerald-500/20 text-emerald-300"
                                : "bg-slate-800 text-slate-400"
                            }`}
                          >
                            +{resultadoCalculado.pontos} pts ({resultadoCalculado.tipo.toUpperCase()})
                          </span>
                        </div>
                      )}
                  </div>
                );
              })}
            </div>

            {(partidas?.[divisao] || []).filter((j) => Number(j.rodada) === Number(rodadaAtivaReal)).some((j) => !jogoTravado(j, agoraTimestamp)) && (
              <div className="flex justify-end">
                <button
                  onClick={() => exibirToast("Suas apostas desta rodada foram salvas com sucesso!")}
                  className="px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-400 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg flex items-center gap-2 hover:brightness-110 transition"
                >
                  <Save className="w-4 h-4" />
                  Confirmar Minhas Apostas da Rodada {rodadaAtivaReal}
                </button>
              </div>
            )}
          </div>
        )}

        {abaAtiva === "tabela" && (
          <div className="space-y-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base sm:text-lg font-black text-white">
                  Classificação Oficial • {tituloCompeticaoAtual}
                </h2>
                <p className="text-xs text-slate-400">G4 zona de topo • Z4 zona de rebaixamento</p>
              </div>

              {isAdmin ? (
                <button
                  onClick={() => setModalJogoAdiadoAberto(true)}
                  className="px-3.5 py-2 rounded-xl bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-1.5 hover:brightness-110 transition shadow"
                >
                  <Plus className="w-4 h-4" />
                  Incluir Jogo Adiado ({tituloCompeticaoAtual})
                </button>
              ) : (
                <div
                  title="Apenas o Administrador (ADM) pode incluir jogos adiados"
                  className="px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-500 font-bold text-xs flex items-center gap-1.5 cursor-not-allowed select-none"
                >
                  <Lock className="w-3.5 h-3.5" />
                  Incluir Jogo Adiado (Somente ADM)
                </div>
              )}
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-950 text-slate-400 border-b border-slate-800 uppercase text-[10px]">
                      <th className="py-3 px-3">Pos</th>
                      <th className="py-3 px-3">Clube</th>
                      <th className="py-3 px-2 text-center">PTS</th>
                      <th className="py-3 px-2 text-center">PJ</th>
                      <th className="py-3 px-2 text-center">VIT</th>
                      <th className="py-3 px-2 text-center">EMP</th>
                      <th className="py-3 px-2 text-center">DER</th>
                      <th className="py-3 px-2 text-center">SG</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {tabelaClassificacao.map((clube, idx) => {
                      const pos = idx + 1;
                      const isG4 = pos <= 4;
                      const isZ4 = pos >= 17;
                      return (
                        <tr key={clube.id} className="hover:bg-slate-800/40">
                          <td className="py-2.5 px-3 font-black">
                            <span
                              className={`inline-flex items-center justify-center w-6 h-6 rounded-lg text-[11px] ${
                                isG4
                                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                                  : isZ4
                                  ? "bg-slate-700/60 text-slate-300 border border-rose-500/40"
                                  : "text-slate-300"
                              }`}
                            >
                              {pos}º
                            </span>
                          </td>
                          <td className="py-2.5 px-3">
                            <EscudoComNome clube={clube} compacto />
                          </td>
                          <td className="py-2.5 px-2 text-center font-black text-white">{clube.pts}</td>
                          <td className="py-2.5 px-2 text-center text-slate-300">{clube.pj}</td>
                          <td className="py-2.5 px-2 text-center text-slate-300">{clube.vit}</td>
                          <td className="py-2.5 px-2 text-center text-slate-300">{clube.emp}</td>
                          <td className="py-2.5 px-2 text-center text-slate-300">{clube.der}</td>
                          <td className="py-2.5 px-2 text-center text-slate-300">{clube.sg}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {abaAtiva === "surpresas" && (
          <div className="space-y-4">
            <div className="bg-slate-900 border border-purple-500/30 rounded-2xl p-4 sm:p-5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-400" />
                  <h2 className="text-base sm:text-lg font-black text-white">
                    Minhas Apostas Surpresas • {tituloCompeticaoAtual}
                  </h2>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-[11px] font-black flex items-center gap-1.5 ${
                    surpresaBloqueadaParaEdicao
                      ? "bg-slate-700/60 text-slate-300 border border-rose-500/40"
                      : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                  }`}
                >
                  {surpresaBloqueadaParaEdicao ? (
                    <>
                      <Lock className="w-3.5 h-3.5" />
                      Encerrada em {prazoSurpresasAtualTexto}
                    </>
                  ) : (
                    <>
                      <Unlock className="w-3.5 h-3.5" />
                      Aberta para ajustes até {prazoSurpresasAtualTexto}
                    </>
                  )}
                </span>
              </div>
              <p className="text-xs text-slate-300">
                Acerto no Alvo: <strong className="text-amber-300">{regras.surpresaAlvo} pts</strong> • Acerto
                Aleatório (G4/Z4): <strong className="text-emerald-300">{regras.surpresaAleatorio} pts</strong>. Os
                pontos são somados ao Ranking após o término do turno.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-4 space-y-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-emerald-400">
                  Os 4 Primeiros (G4) • Ordem Exata
                </h3>
                {[0, 1, 2, 3].map((idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-300 font-black text-xs flex items-center justify-center">
                      {idx + 1}º
                    </span>
                    <select
                      disabled={surpresaBloqueadaParaEdicao}
                      value={minhaApostaSurpresa.g4?.[idx] || ""}
                      onChange={(e) => atualizarMinhaSurpresa("g4", e.target.value, idx)}
                      className="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white disabled:opacity-60"
                    >
                      <option value="">Selecione o {idx + 1}º colocado...</option>
                      {clubesAtuais.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.nome}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>

              <div className="bg-slate-900 border border-rose-500/30 rounded-2xl p-4 space-y-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-rose-400">
                  Os 4 Rebaixados (Z4) • Ordem Exata
                </h3>
                {[0, 1, 2, 3].map((idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="w-8 h-7 rounded-lg bg-slate-700/60 text-slate-300 font-black text-xs flex items-center justify-center">
                      {17 + idx}º
                    </span>
                    <select
                      disabled={surpresaBloqueadaParaEdicao}
                      value={minhaApostaSurpresa.z4?.[idx] || ""}
                      onChange={(e) => atualizarMinhaSurpresa("z4", e.target.value, idx)}
                      className="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white disabled:opacity-60"
                    >
                      <option value="">Selecione o {17 + idx}º colocado...</option>
                      {clubesAtuais.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.nome}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 border border-amber-400/30 rounded-2xl p-4 sm:p-5 space-y-3">
              <h3 className="text-xs font-black uppercase tracking-wider text-amber-400">
                Artilheiro do Campeonato (Clube + Jogador)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">1. Escolha o Clube</label>
                  <select
                    disabled={surpresaBloqueadaParaEdicao}
                    value={minhaApostaSurpresa.artilheiroClube || ""}
                    onChange={(e) => {
                      atualizarMinhaSurpresa("artilheiroClube", e.target.value);
                      atualizarMinhaSurpresa("artilheiroNome", "");
                    }}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white disabled:opacity-60"
                  >
                    <option value="">Selecione o clube do artilheiro...</option>
                    {clubesAtuais.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.nome}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">2. Jogador Selecionado</label>
                  <input
                    type="text"
                    disabled={surpresaBloqueadaParaEdicao}
                    value={minhaApostaSurpresa.artilheiroNome || ""}
                    onChange={(e) => atualizarMinhaSurpresa("artilheiroNome", e.target.value)}
                    placeholder="Clique num jogador abaixo ou digite..."
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white disabled:opacity-60"
                  />
                </div>
              </div>

              {minhaApostaSurpresa.artilheiroClube && (
                <div className="pt-2">
                  <div className="text-[11px] text-slate-400 mb-2">
                    Relação de jogadores do{" "}
                    <strong className="text-white">{mapaClubes[minhaApostaSurpresa.artilheiroClube]?.nome}</strong>:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(ELENCOS_ARTILHEIROS_POR_CLUBE[minhaApostaSurpresa.artilheiroClube] || []).map((jogador) => {
                      const selecionado = minhaApostaSurpresa.artilheiroNome === jogador;
                      return (
                        <button
                          key={jogador}
                          type="button"
                          disabled={surpresaBloqueadaParaEdicao}
                          onClick={() => atualizarMinhaSurpresa("artilheiroNome", jogador)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ${
                            selecionado
                              ? "bg-amber-400 text-slate-950 border-amber-300 shadow"
                              : "bg-slate-950 text-slate-200 border-slate-700 hover:border-amber-400/50"
                          } disabled:opacity-60`}
                        >
                          {selecionado && <Check className="w-3.5 h-3.5" />}
                          {jogador}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {!surpresaBloqueadaParaEdicao && (
                <div className="pt-3 flex justify-end">
                  <button
                    type="button"
                    onClick={handleConfirmarETravarSurpresa}
                    className="px-5 py-3 rounded-2xl bg-gradient-to-r from-purple-500 to-amber-400 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg hover:brightness-110 transition flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Salvar e Enviar Aviso (Editável até {divisao === "PE" ? "02/01 às 16:25" : "26/01"})
                  </button>
                </div>
              )}

              {notificacaoWhatsappSurpresa && (
                <div className="mt-4 p-4 rounded-2xl bg-emerald-950/50 border border-emerald-500/40 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs font-black text-emerald-300 uppercase tracking-wider">
                      Notificar Participantes via WhatsApp
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(notificacaoWhatsappSurpresa.mensagem);
                        exibirToast("Mensagem copiada! Cole no grupo do WhatsApp.");
                      }}
                      className="px-3 py-1.5 rounded-xl bg-emerald-500 text-slate-950 font-black text-[11px] hover:brightness-110 transition"
                    >
                      Copiar Mensagem (Grupo)
                    </button>
                  </div>

                  <p className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-200 italic">
                    “{notificacaoWhatsappSurpresa.mensagem}”
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {notificacaoWhatsappSurpresa.destinatarios.map((dest) =>
                      dest.urlWhatsapp ? (
                        <a
                          key={dest.id}
                          href={dest.urlWhatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 hover:bg-emerald-500 hover:text-slate-950 font-bold text-xs transition"
                        >
                          Avisar {dest.nome} ({dest.telefoneFormatado})
                        </a>
                      ) : (
                        <span
                          key={dest.id}
                          className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-500 text-xs"
                        >
                          {dest.nome} (sem telefone cadastrado)
                        </span>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>

            {isAdmin && (
              <div className="bg-slate-900 border border-amber-400/40 rounded-2xl p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4 text-amber-400" />
                    <h3 className="text-sm font-black text-white">
                      Painel de Consulta ADM • Apostas Surpresas & Competidores
                    </h3>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Gestão ADM Ativa</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {competidores.map((comp) => {
                    const ap = surpresasUsuarios?.[divisao]?.[comp.id];
                    const estaOnline =
                      !comp.suspenso &&
                      (comp.id === usuarioLogado.id ||
                        (Boolean(comp.online) &&
                          Number(comp.ultimoAcesso || 0) > 0 &&
                          agoraTimestamp - Number(comp.ultimoAcesso) < 120000));
                    const ehContaAdm = comp.isAdmin || comp.role === "admin" || comp.id === "adm-bolao-2027";

                    return (
                      <div
                        key={comp.id}
                        className={`p-3.5 rounded-xl bg-slate-950 border space-y-2 text-xs ${
                          comp.suspenso ? "border-rose-500/60" : "border-slate-800"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            {estaOnline && (
                              <span
                                title="Online agora"
                                className="w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-slate-950 animate-pulse shrink-0"
                              />
                            )}
                            <span className="font-black text-white">{comp.nome}</span>
                            {comp.suspenso && <CartaoVermelhoBadge />}
                          </div>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              ap?.enviada || ap?.travado
                                ? "bg-emerald-500/20 text-emerald-300"
                                : "bg-slate-800 text-slate-400"
                            }`}
                          >
                            {ap?.enviada || ap?.travado ? "Enviada" : "Pendente"}
                          </span>
                        </div>
                        {ap ? (
                          <div className="space-y-1 text-[11px] text-slate-300">
                            <div>
                              <strong className="text-emerald-400">G4:</strong>{" "}
                              {(ap.g4 || []).map((id) => mapaClubes[id]?.sigla || "-").join(", ")}
                            </div>
                            <div>
                              <strong className="text-rose-400">Z4:</strong>{" "}
                              {(ap.z4 || []).map((id) => mapaClubes[id]?.sigla || "-").join(", ")}
                            </div>
                            <div>
                              <strong className="text-amber-300">Artilheiro:</strong>{" "}
                              {ap.artilheiroNome || "Não definido"}{" "}
                              {ap.artilheiroClube ? `(${mapaClubes[ap.artilheiroClube]?.sigla})` : ""}
                            </div>
                          </div>
                        ) : (
                          <div className="text-[11px] text-slate-500">Nenhuma aposta registrada ainda.</div>
                        )}

                        {!ehContaAdm && (
                          <div className="pt-2 border-t border-slate-800/80 flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => handleAlternarSuspensaoCompetidor(comp.id)}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold border transition ${
                                comp.suspenso
                                  ? "bg-emerald-500/20 border-emerald-400/50 text-emerald-300 hover:bg-emerald-500/30"
                                  : "bg-amber-400/15 border-amber-400/40 text-amber-300 hover:bg-amber-400/25"
                              }`}
                            >
                              {comp.suspenso ? "Reativar Usuário" : "Suspender Usuário"}
                            </button>

                            <button
                              type="button"
                              onClick={() => handleExcluirCompetidorAdm(comp.id)}
                              className="px-2.5 py-1 rounded-lg bg-rose-500/15 border border-rose-500/40 text-rose-300 hover:bg-rose-500/25 font-extrabold text-[11px] flex items-center gap-1 transition"
                            >
                              <Trash2 className="w-3 h-3" />
                              Excluir
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {abaAtiva === "ranking" && (
          <div ref={relatorioRankingRef} className="space-y-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base sm:text-lg font-black text-white">
                    Ranking Oficial dos Competidores • {tituloCompeticaoAtual}
                  </h2>
                  <p className="text-xs text-slate-400">
                    Critérios: Pontos -&gt; Placar Exato -&gt; Casadinhas -&gt; Ordem Alfabética
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-slate-950 border border-slate-800 text-[11px] font-bold text-amber-300">
                  Surpresas: {regras.turnoEncerrado ? "Somadas no Turno" : "Aguardando fim do Turno"}
                </span>
              </div>

              <div className="space-y-2.5">
                {rankingCalculado.map((comp, idx) => {
                  const podeVerFicha = isAdmin;
                  const fichaAberta = fichaCompetidorId === comp.id;
                  const ehContaAdm = comp.isAdmin || comp.role === "admin" || comp.id === "adm-bolao-2027";

                  return (
                    <div
                      key={comp.id}
                      className={`p-3.5 rounded-2xl bg-slate-950/90 border space-y-2.5 ${
                        comp.suspenso ? "border-rose-500/50" : "border-slate-800"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-8 h-8 rounded-xl font-black text-xs flex items-center justify-center ${
                              idx === 0
                                ? "bg-amber-400 text-slate-950"
                                : idx === 1
                                ? "bg-slate-300 text-slate-950"
                                : idx === 2
                                ? "bg-amber-700 text-white"
                                : "bg-slate-800 text-slate-300"
                            }`}
                          >
                            {idx + 1}º
                          </div>
                          <div className="w-9 h-9 rounded-full overflow-hidden shrink-0 border border-slate-700 bg-slate-800 flex items-center justify-center">
                            {comp.foto ? (
                              <img
                                src={comp.foto}
                                alt={comp.nome}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <span className="text-xs font-black text-slate-300">
                                {obterIniciais(comp.nome)}
                              </span>
                            )}
                          </div>
                          <div>
                            <div className="font-black text-sm text-white flex items-center gap-2 flex-wrap">
                              <span>{comp.nome}</span>
                              <span className="text-[10px] font-bold text-slate-400">
                                ({obterIniciais(comp.nome)})
                              </span>
                              {comp.suspenso && <CartaoVermelhoBadge />}
                            </div>
                            <div className="text-[11px] text-slate-400">
                              Exatos: <strong className="text-emerald-400">{comp.exatos}</strong> • Casadinhas:{" "}
                              <strong className="text-amber-300">{comp.casadinhas}</strong> • Certos:{" "}
                              <strong>{comp.certos}</strong> • Gols: <strong>{comp.gols}</strong>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <div className="text-right">
                            <div className="text-lg font-black text-emerald-400 leading-none">
                              {comp.totalPontos} <span className="text-xs">pts</span>
                            </div>
                            <div className="text-[10px] text-slate-500">Partidas: {comp.pontosPartidas} pts</div>
                          </div>

                          <button
                            type="button"
                            disabled={!podeVerFicha}
                            onClick={() => setFichaCompetidorId(fichaAberta ? null : comp.id)}
                            title={
                              podeVerFicha
                                ? "Visualizar ficha detalhada do competidor"
                                : "Ver Ficha habilitado apenas para o ADM"
                            }
                            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 border transition ${
                              podeVerFicha
                                ? "bg-slate-900 border-amber-400/50 text-amber-300 hover:bg-amber-400/10"
                                : "bg-slate-900/50 border-slate-800 text-slate-600 cursor-not-allowed"
                            }`}
                          >
                            {podeVerFicha ? <Eye className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                            Ver Ficha
                          </button>
                        </div>
                      </div>

                      {podeVerFicha && fichaAberta && (
                        <div className="pt-2.5 border-t border-slate-800 space-y-2.5 text-xs text-slate-300">
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            <div className="p-2 rounded-xl bg-slate-900">
                              <div className="text-[10px] text-slate-400">Placar Exato</div>
                              <div className="font-black text-emerald-400">{comp.exatos}x</div>
                            </div>
                            <div className="p-2 rounded-xl bg-slate-900">
                              <div className="text-[10px] text-slate-400">Casadinhas</div>
                              <div className="font-black text-amber-300">{comp.casadinhas}x</div>
                            </div>
                            <div className="p-2 rounded-xl bg-slate-900">
                              <div className="text-[10px] text-slate-400">Placar Certo</div>
                              <div className="font-black text-white">{comp.certos}x</div>
                            </div>
                            <div className="p-2 rounded-xl bg-slate-900">
                              <div className="text-[10px] text-slate-400">Surpresas (Turno)</div>
                              <div className="font-black text-purple-300">{comp.pontosSurpresaPrevistos} pts</div>
                            </div>
                          </div>

                          {!ehContaAdm && (
                            <div className="flex items-center justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => handleAlternarSuspensaoCompetidor(comp.id)}
                                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition ${
                                  comp.suspenso
                                    ? "bg-emerald-500/20 border-emerald-400/50 text-emerald-300 hover:bg-emerald-500/30"
                                    : "bg-amber-400/15 border-amber-400/40 text-amber-300 hover:bg-amber-400/25"
                                }`}
                              >
                                {comp.suspenso ? "Reativar Usuário" : "Suspender Usuário"}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleExcluirCompetidorAdm(comp.id)}
                                className="px-3 py-1.5 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 hover:bg-rose-500/25 font-extrabold text-xs flex items-center gap-1 transition"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                Excluir Competidor
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm sm:text-base font-black text-white">
                      Desempenho & Crescimento • {tituloCompeticaoAtual}
                    </h3>
                    <p className="text-xs text-slate-400">
                      Evolução ao Longo do Campeonato e na Rodada (Relatório Compartilhável)
                    </p>
                  </div>

                  {isAdmin && (<div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleExportarRelatorioImagem}
                      className="px-3 py-2 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs flex items-center gap-1.5 hover:brightness-110 transition shadow"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Enviar Imagem (PNG)
                    </button>
                    <button
                      type="button"
                      onClick={handleExportarRelatorioPDF}
                      className="px-3 py-2 rounded-xl bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-1.5 hover:brightness-110 transition shadow"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      Relatório PDF
                    </button>
                  </div>)}
                </div>

                <div className="h-64 w-full min-w-0 overflow-hidden bg-slate-950/80 border border-slate-800 rounded-2xl p-3">
                  {dadosGraficoEvolucao.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={dadosGraficoEvolucao} margin={{ top: 10, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                        <XAxis
  dataKey="rodada"
  stroke="#94a3b8"
  fontSize={11}
  ticks={
    divisao === "PL"
      ? [
          "Rodada 16", "Rodada 17",
          "Rodada 19",
          "Rodada 21",
          "Rodada 23",
          "Rodada 25",
          "Rodada 27",
          "Rodada 29",
          "Rodada 31",
          "Rodada 33",
          "Rodada 35",
          "Rodada 38"
        ]
      : undefined
  }
/>
                        <YAxis stroke="#94a3b8" fontSize={11} domain={[0, (dataMax) => Math.max(20, (dataMax || 0) + 4)]} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "#0f172a",
                            borderColor: "#334155",
                            borderRadius: "12px",
                            fontSize: "12px"
                          }}
                        />
                        {/* Legenda substituída por seletor interativo abaixo do gráfico */}
                        {(competidoresSelecionadosGrafico.length > 0 ? competidoresFiltrados.filter((c) => competidoresSelecionadosGrafico.includes(c.id)) : competidoresFiltrados).map((comp, idx) => {
  const nomeExibicao = comp.nome || comp.login || "Competidor";
  const iniciais = obterIniciais(nomeExibicao);
  const estaOnline =
    !comp.suspenso &&
    (comp.id === usuarioLogado?.id ||
      (Boolean(comp.online) &&
        Number(comp.ultimoAcesso || 0) > 0 &&
        agoraTimestamp - Number(comp.ultimoAcesso) < 120000));

  const posIdx = rankingCalculado.findIndex((r) => r.id === comp.id);
  const dadosRank = posIdx >= 0 ? rankingCalculado[posIdx] : null;
  const posicaoTexto = posIdx >= 0 ? `${posIdx + 1}º lugar` : "Sem posição";
  const pontosTexto = dadosRank ? `${dadosRank.totalPontos} pts` : "0 pts";
  const telefoneTexto = comp.whatsapp || comp.telefone || "Não informado";
  const ultimoVistoComp = Number(msgsVistasPorComp?.[comp.id] || 0);
  const qtdNaoLidas =
    usuarioLogado?.id && comp.id && comp.id !== usuarioLogado.id
      ? (mensagensChat || []).filter(
          (m) => m.deId === comp.id && m.paraId === usuarioLogado.id && Number(m.em || 0) > ultimoVistoComp
        ).length
      : 0;

  return (
    <div
      key={comp.id || `${nomeExibicao}-${idx}`}
      className="relative group shrink-0"
    >
      <div
        onClick={(e) => {
          e.stopPropagation();
          const chaveComp = comp.id || `${nomeExibicao}-${idx}`;
          setPerfilAbertoId((atual) => (atual === chaveComp ? null : chaveComp));
          if (comp.id && usuarioLogado?.id && comp.id !== usuarioLogado.id) {
            setMsgsVistasPorComp((prev) => {
              const atualizado = { ...prev, [comp.id]: Date.now() };
              try {
                localStorage.setItem("bolao_chat_vistas_2027", JSON.stringify(atualizado));
              } catch {}
              return atualizado;
            });
          }
        }}
        className={`flex items-center gap-1.5 pl-1 pr-2.5 py-0.5 rounded-full border text-[11px] font-black cursor-pointer transition ${
          comp.suspenso
            ? "bg-rose-950/60 border-rose-500/60 text-rose-200"
            : comp.id === usuarioLogado?.id
            ? "bg-emerald-500/20 border-emerald-400 text-emerald-300"
            : "bg-slate-900 border-slate-700 text-slate-100 hover:border-amber-400/60"
        }`}
      >
        <div className="relative w-5 h-5 shrink-0">
          {comp.foto ? (
            <img
              src={comp.foto}
              alt={nomeExibicao}
              className="w-5 h-5 rounded-full object-cover"
            />
          ) : (
            <div className="w-5 h-5 rounded-full bg-slate-800 text-[9px] flex items-center justify-center text-amber-300 font-black">
              {iniciais}
            </div>
          )}
          {estaOnline && (
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 ring-1 ring-slate-950" />
          )}
          {!estaOnline && comp.notaStatus && (
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-amber-400 ring-1 ring-slate-950" />
          )}
        </div>
        <span className="whitespace-nowrap">{iniciais}</span>
        {qtdNaoLidas > 0 && (
          <span
            title={`${qtdNaoLidas} nova(s) mensagem(ns)`}
            className="absolute -top-1 -right-1 z-20 min-w-[17px] h-[17px] px-1 rounded-full bg-rose-500 text-white text-[9px] font-black flex items-center justify-center shadow-lg ring-2 ring-slate-950 animate-pulse"
          >
            {qtdNaoLidas > 9 ? "9+" : qtdNaoLidas}
          </span>
        )}
      </div>

      {/* Card flutuante ao passar o cursor do mouse */}
      {perfilAbertoId === (comp.id || `${nomeExibicao}-${idx}`) && (createPortal(
        <div
          onClick={(e) => {
            e.stopPropagation();
            setPerfilAbertoId(null);
          }}
          className="fixed inset-0 z-[9999] bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xs rounded-2xl bg-slate-950 border border-slate-700 shadow-2xl p-4 text-left space-y-2"
          >
        <div className="flex items-center gap-3">
          <div className="relative w-12 h-12 shrink-0">
            {comp.foto ? (
              <img
                src={comp.foto}
                alt={nomeExibicao}
                className="w-12 h-12 rounded-full object-cover ring-2 ring-amber-400/50"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 text-sm flex items-center justify-center text-amber-300 font-black">
                {iniciais}
              </div>
            )}
            {estaOnline && (
              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-slate-950" />
            )}
          </div>
          <div className="flex-1 min-w-0 flex items-center justify-between gap-2">
          <span className="text-sm font-black text-white truncate">{nomeExibicao}</span>
          <span
            className={`px-1.5 py-0.5 rounded-full text-[9px] font-black uppercase ${
              comp.suspenso
                ? "bg-slate-700/60 text-slate-300"
                : estaOnline
                ? "bg-emerald-500/20 text-emerald-300"
                : "bg-slate-800 text-slate-400"
            }`}
          >
            {comp.suspenso ? "Suspenso" : estaOnline ? "Online" : "Offline"}
          </span>
          </div>
        </div>

        <div className="text-[11px] text-amber-300 font-black flex items-center justify-between pt-1 border-t border-slate-800/80">
          <span>Ranking: {posicaoTexto}</span>
          <span className="text-emerald-400">{pontosTexto}</span>
        </div>

        <div className="text-[10px] text-slate-400 space-y-0.5 pt-1 border-t border-slate-800/80">
          <div>
            <strong className="text-slate-300">WhatsApp:</strong> {telefoneTexto}
          </div>
          {comp.clubeCoracao && (
            <div>
              <strong className="text-slate-300">Clube:</strong> {comp.clubeCoracao}
            </div>
          )}
        </div>

        {/* Nota / Status estilo Instagram */}
        <div className="pt-2 border-t border-slate-800/80 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-300">
              Nota / Status
            </span>
          </div>
          {comp.notaStatus ? (
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-900 border border-amber-400/30 text-[11px] text-slate-100 italic">
              "{comp.notaStatus}"
            </div>
          ) : (
            <div className="text-[10px] text-slate-500">Nenhuma nota publicada ainda.</div>
          )}

          {comp.id === usuarioLogado?.id && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const texto = notaStatusInput.trim().slice(0, 80);
                setCompetidores((prev) =>
                  prev.map((c) =>
                    c.id === usuarioLogado.id
                      ? { ...c, notaStatus: texto, notaStatusEm: Date.now() }
                      : c
                  )
                );
                setNotaStatusInput("");
                if (typeof exibirToast === "function") {
                  exibirToast(texto ? "Nota publicada!" : "Nota removida.");
                }
              }}
              className="flex items-center gap-1.5 pt-1"
            >
              <input
                type="text"
                maxLength={80}
                value={notaStatusInput}
                onChange={(e) => setNotaStatusInput(e.target.value)}
                placeholder="Escreva uma provocação..."
                className="flex-1 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-[11px] text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
              />
              <button
                type="submit"
                className="px-2.5 py-1.5 rounded-lg bg-amber-400 text-slate-950 font-black text-[10px] uppercase hover:brightness-110 transition"
              >
                Salvar
              </button>
            </form>
          )}
        </div>

        {/* Caixa de Entrada (apenas no proprio perfil) */}
        {usuarioLogado?.id && comp.id === usuarioLogado.id && (() => {
          const recebidas = (mensagensChat || [])
            .filter((m) => m.paraId === usuarioLogado.id)
            .slice(-15)
            .reverse();
          const idsRecebidas = recebidas.map((m) => m.id);
          const selecionadasAqui = idsRecebidas.filter((id) => msgsSelecionadas.includes(id));
          const todasMarcadas = idsRecebidas.length > 0 && selecionadasAqui.length === idsRecebidas.length;

          const alternarMsg = (id) => {
            setMsgsSelecionadas((prev) =>
              prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
            );
          };

          const alternarTodas = () => {
            if (todasMarcadas) {
              setMsgsSelecionadas((prev) => prev.filter((id) => !idsRecebidas.includes(id)));
            } else {
              setMsgsSelecionadas((prev) => Array.from(new Set([...prev, ...idsRecebidas])));
            }
          };

          const excluirMensagens = (idsParaRemover) => {
            if (!idsParaRemover.length) return;
            setMensagensChat((prev) => {
              const atualizada = prev.filter((m) => !idsParaRemover.includes(m.id));
              try {
                localStorage.setItem("bolao_chat_2027", JSON.stringify(atualizada));
              } catch {}
              return atualizada;
            });
            setMsgsSelecionadas((prev) => prev.filter((id) => !idsParaRemover.includes(id)));
          };

          return (
            <div className="pt-2 border-t border-slate-800/80 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-300">
                  Caixa de Entrada ({recebidas.length})
                </span>
                {recebidas.length > 0 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={alternarTodas}
                      className="text-[9px] font-bold uppercase tracking-wide text-slate-300 hover:text-amber-300 cursor-pointer"
                    >
                      {todasMarcadas ? "Desmarcar" : "Marcar todas"}
                    </button>
                    {selecionadasAqui.length > 0 && (
                      <button
                        type="button"
                        onClick={() => excluirMensagens(selecionadasAqui)}
                        className="px-2 py-0.5 rounded bg-rose-500/20 border border-rose-500/50 text-rose-300 hover:bg-rose-500 hover:text-white text-[9px] font-black uppercase tracking-wide cursor-pointer transition-colors"
                      >
                        Excluir ({selecionadasAqui.length})
                      </button>
                    )}
                  </div>
                )}
              </div>
              <div className="max-h-36 overflow-y-auto space-y-1.5 pr-1">
                {recebidas.length === 0 ? (
                  <div className="text-[10px] text-slate-500">Nenhuma mensagem recebida ainda.</div>
                ) : (
                  recebidas.map((m) => {
                    const remetente = (competidores || []).find((x) => x.id === m.deId);
                    const nomeRem = remetente?.nome || remetente?.apelido || "ADM / Sistema";
                    const marcada = msgsSelecionadas.includes(m.id);
                    return (
                      <div
                        key={m.id}
                        onClick={() => alternarMsg(m.id)}
                        className={`rounded-lg border px-2.5 py-1.5 text-[11px] cursor-pointer transition-colors ${
                          marcada
                            ? "bg-rose-950/35 border-rose-500/60"
                            : "bg-slate-900/90 border-slate-700/70 hover:border-slate-600"
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <input
                            type="checkbox"
                            checked={marcada}
                            onChange={() => alternarMsg(m.id)}
                            onClick={(e) => e.stopPropagation()}
                            className="mt-0.5 accent-rose-500 cursor-pointer shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2 mb-0.5">
                              <span className="font-bold text-emerald-300 truncate">{nomeRem}</span>
                              <div className="flex items-center gap-1.5 shrink-0">
                                {m.em && (
                                  <span className="text-[9px] text-slate-400">
                                    {new Date(Number(m.em)).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
                                  </span>
                                )}
                                <button
                                  type="button"
                                  title="Excluir mensagem"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    excluirMensagens([m.id]);
                                  }}
                                  className="text-[10px] text-slate-400 hover:text-rose-400 cursor-pointer"
                                >
                                  ✕
                                </button>
                              </div>
                            </div>
                            <div className="text-slate-200 break-words">{m.texto}</div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })()}

        {/* Chat direto 1 a 1 */}
        {usuarioLogado?.id && comp.id && comp.id !== usuarioLogado.id && (() => {
          const conversa = (mensagensChat || []).filter(
            (m) =>
              (m.deId === usuarioLogado.id && m.paraId === comp.id) ||
              (m.deId === comp.id && m.paraId === usuarioLogado.id)
          ).slice(-12);

          return (
            <div className="pt-2 border-t border-slate-800/80 space-y-1.5">
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-300">
                Chat Direto
              </span>
              <div className="max-h-28 overflow-y-auto space-y-1 pr-1">
                {conversa.length === 0 ? (
                  <div className="text-[10px] text-slate-500">Nenhuma mensagem ainda. Mande a primeira!</div>
                ) : (
                  conversa.map((m) => {
                    const souEu = m.deId === usuarioLogado.id;
                    return (
                      <div
                        key={m.id}
                        className={`flex ${souEu ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`px-2 py-1 rounded-lg text-[10px] max-w-[85%] break-words ${
                            souEu
                              ? "bg-emerald-500/20 border border-emerald-500/40 text-emerald-100"
                              : "bg-slate-800 border border-slate-700 text-slate-200"
                          }`}
                        >
                          {m.texto}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const texto = chatMsgInput.trim().slice(0, 140);
                  if (!texto) return;
                  const novaMsg = {
                    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                    deId: usuarioLogado.id,
                    paraId: comp.id,
                    texto,
                    em: Date.now()
                  };
                  setMensagensChat((prev) => {
                    const atualizada = [...prev, novaMsg].slice(-200);
                    try {
                      localStorage.setItem("bolao_chat_2027", JSON.stringify(atualizada));
                    } catch {}
                    return atualizada;
                  });
                  setChatMsgInput("");
                }}
                className="flex items-center gap-1.5 pt-1"
              >
                <input
                  type="text"
                  maxLength={140}
                  value={chatMsgInput}
                  onChange={(e) => setChatMsgInput(e.target.value)}
                  placeholder={`Msg para ${iniciais}...`}
                  className="flex-1 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-[11px] text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400"
                />
                <button
                  type="submit"
                  className="px-2.5 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-black text-[10px] uppercase hover:brightness-110 transition"
                >
                  Enviar
                </button>
              </form>
            </div>
          );
        })()}
      </div></div>, document.body))}</div>
  );
})}
                                              {(competidoresSelecionadosGrafico.length > 0 ? competidoresFiltrados.filter((c) => competidoresSelecionadosGrafico.includes(c.id)) : competidoresFiltrados).map((comp, idx) => {
                          const cores = ["#10b981", "#f59e0b", "#38bdf8", "#f43f5e", "#a855f7", "#84cc16", "#ffffff", "#2563eb"];
                          const idxOriginal = competidoresFiltrados.findIndex((c) => c.id === comp.id);
                          const cor = cores[(idxOriginal >= 0 ? idxOriginal : idx) % cores.length];
                          const chave = obterIniciais(comp.nome || comp.login || "CMP");
                          return (
                            <Area
                              key={comp.id || chave}
                              type="monotone"
                              dataKey={chave}
                              name={comp.nome || comp.login}
                              stroke={cor}
                              fill={cor}
                              fillOpacity={0.15}
                              strokeWidth={1.5}
                              dot={{ r: 2.5, strokeWidth: 2, fill: cor }}
                              activeDot={{ r: 4.5 }}
                              isAnimationActive={false}
                            />
                          );
                        })}
                      </AreaChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="h-full flex items-center justify-center text-xs text-slate-400">
                      Nenhuma rodada disponível para exibir o gráfico de evolução.
                    </div>
                  )}
                </div>

                {/* Seletor interativo de competidores e opção Compare */}
                <div className="mt-3 pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {competidoresFiltrados.map((comp) => {
                      const selecionado = competidoresSelecionadosGrafico.includes(comp.id);
                      const ativo = competidoresSelecionadosGrafico.length === 0 || selecionado;
                      const coresBtn = ["#10b981", "#f59e0b", "#38bdf8", "#f43f5e", "#a855f7", "#84cc16", "#ffffff", "#2563eb"];
                      const idxBtn = competidoresFiltrados.findIndex((c) => c.id === comp.id);
                      const nomeLowerBtn = String(comp.nome || "").trim().toLowerCase();
                      const corBtn = nomeLowerBtn === "clerivan lucas" ? "#ef4444" : coresBtn[(idxBtn >= 0 ? idxBtn : 0) % coresBtn.length];
                      return (
                        <button
                          key={comp.id}
                          type="button"
                          onClick={() => toggleCompetidorGrafico(comp.id)}
                          style={ativo ? { borderColor: corBtn, color: corBtn } : undefined}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition border ${
                            selecionado
                              ? "bg-emerald-500/20 border-emerald-400 text-emerald-300"
                              : ativo
                              ? "bg-slate-900 border-slate-700 text-slate-200 hover:border-slate-500"
                              : "bg-slate-950 border-slate-800 text-slate-500 opacity-50 hover:opacity-100"
                          }`}
                        >
                          {comp.nome || comp.login}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2">
                    <label className="flex items-center gap-1.5 text-[11px] font-bold text-amber-300 bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 rounded-lg cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={modoCompareGrafico}
                        onChange={(e) => setModoCompareGrafico(e.target.checked)}
                        className="accent-amber-400"
                      />
                      Compare
                    </label>
                    {competidoresSelecionadosGrafico.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setCompetidoresSelecionadosGrafico([]);
                          setModoCompareGrafico(false);
                        }}
                        className="px-2 py-1 rounded-lg text-[11px] font-bold bg-slate-800 text-slate-300 hover:bg-slate-700 transition"
                      >
                        Mostrar Todos
                      </button>
                    )}
                  </div>
                </div>
              </div></div>
        )}

        {abaAtiva === "pontuacao" && isAdmin && (
          <div className="space-y-4">
            <div className="bg-slate-900 border border-amber-400/40 rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-400">
                    Área Exclusiva do Administrador (ADM)
                  </span>
                  <h2 className="text-base sm:text-lg font-black text-white">
                    Critérios de Pontuação & Lançamento de Resultados
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setRegras((prev) => ({ ...prev, turnoEncerrado: !prev.turnoEncerrado }))}
                  className={`px-3.5 py-2 rounded-xl text-xs font-black border transition ${
                    regras.turnoEncerrado
                      ? "bg-emerald-500 text-slate-950 border-emerald-400"
                      : "bg-slate-950 text-amber-300 border-amber-400/40"
                  }`}
                >
                  {regras.turnoEncerrado
                    ? "Turno Encerrado: Surpresas Somadas"
                    : "Liberar Soma das Apostas Surpresas (Fim do Turno)"}
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { chave: "placarExato", label: "Placar Exato (pts)" },
                  { chave: "casadinha", label: "Casadinha (pts)" },
                  { chave: "placarCerto", label: "Placar Certo (pts)" },
                  { chave: "golCerto", label: "Gol Certo (pt)" },
                  { chave: "placarErrado", label: "Placar Errado (pt)" },
                  { chave: "bonusJogoDificil", label: "Pontuação Extra (pts)" },
                  { chave: "artilheiro", label: "Artilheiro (pts)", padrao: 50 },
                  { chave: "g4OrdemCorreta", label: "G4 - Ordem Correta (pts/time)", padrao: 10 },
                  { chave: "g4Aleatorio", label: "G4 - Aleatório (pts/time)", padrao: 5 },
                  { chave: "z4OrdemCorreta", label: "Z4 - Ordem Correta (pts/time)", padrao: 10 },
                  { chave: "z4Aleatorio", label: "Z4 - Aleatório (pts/time)", padrao: 5 }
                ].map((item) => (
                  <div key={item.chave} className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                    <label className="block text-[11px] font-bold text-slate-400 mb-1">{item.label}</label>
                    <input
                      type="number"
                      value={regras[item.chave] ?? item.padrao ?? 0}
                      onChange={(e) =>
                        setRegras((prev) => ({ ...prev, [item.chave]: Number(e.target.value) }))
                      }
                      className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-sm font-black text-white"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 border border-emerald-500/40 rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-emerald-400">
                    Controle da Temporada • {tituloCompeticaoAtual}
                  </span>
                  <h3 className="text-sm sm:text-base font-black text-white">
                    Gerenciar Rodadas e Horários Oficiais
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-slate-950 border border-slate-800 text-[11px] font-bold text-amber-300">
                  Rodadas ativas: {totalRodadas} / 38
                </span>
              </div>

              <form
                onSubmit={handleCriarNovaRodadaAdm}
                className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 items-end"
              >
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Número da Rodada</label>
                  <input
                    type="number"
                    min="1"
                    max="38"
                    value={novaRodadaNumero}
                    onChange={(e) => setNovaRodadaNumero(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-black text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Data Base da Rodada</label>
                  <input
                    type="date"
                    value={novaRodadaDataBase}
                    onChange={(e) => setNovaRodadaDataBase(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Horário do 1º Jogo</label>
                  <input
                    type="time"
                    value={novaRodadaHoraBase}
                    onChange={(e) => setNovaRodadaHoraBase(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 px-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider hover:brightness-110 transition flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  Gerar Rodada {novaRodadaNumero}
                </button>
              </form>

              <div className="space-y-2 pt-2 border-t border-slate-800">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                  <span>
                    Jogos da <strong className="text-white">Rodada {rodadaAtivaReal}</strong> • Trava automática:{" "}
                    <strong className="text-amber-300">{statusPrazoRodadaAtiva.limiteTexto}</strong>
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        const idx = rodadasDisponiveisDivisao.indexOf(rodadaAtivaReal);
                        if (idx > 0) setRodadaSelecionada(rodadasDisponiveisDivisao[idx - 1]);
                      }}
                      disabled={listaRodadasExibicao.indexOf(rodadaAtivaReal) <= 0}
                      className="px-2 py-1 rounded-lg bg-slate-950 border border-slate-800 disabled:opacity-40 text-white font-bold"
                    >
                      Anterior
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const idx = rodadasDisponiveisDivisao.indexOf(rodadaAtivaReal);
                        if (idx >= 0 && idx < rodadasDisponiveisDivisao.length - 1) {
                          setRodadaSelecionada(rodadasDisponiveisDivisao[idx + 1]);
                        }
                      }}
                      disabled={
                        listaRodadasExibicao.indexOf(rodadaAtivaReal) >=
                        rodadasDisponiveisDivisao.length - 1
                      }
                      className="px-2 py-1 rounded-lg bg-slate-950 border border-slate-800 disabled:opacity-40 text-white font-bold"
                    >
                      Próxima
                    </button>
                  </div>
                </div>

                {jogosFiltradosRodada.map((jogo) => {
                  const mandante = mapaClubes[jogo.mandanteId];
                  const visitante = mapaClubes[jogo.visitanteId];
                  const estaEditando = jogoEditandoId === jogo.id;

                  return (
                    <div
                      key={jogo.id}
                      className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-black text-white">
                            {mandante?.nome} x {visitante?.nome}
                          </span>
                          <span className="text-[11px] text-slate-400">
                            ({jogo.data.split("-").reverse().join("/")} às {jogo.hora})
                          </span>
                          {jogo.adiado && (
                            <span className="px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 text-[10px] font-bold">
                              Adiado
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => (estaEditando ? setJogoEditandoId(null) : abrirEdicaoPartidaAdm(jogo))}
                            className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-amber-300 font-bold text-[11px] hover:border-amber-400"
                          >
                            {estaEditando ? "Fechar" : "Editar Data/Hora"}
                          </button>
                          <button
                            type="button"
                            onClick={() => excluirPartidaAdm(jogo.id)}
                            title="Remover partida"
                            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-rose-400 hover:border-rose-500/50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {estaEditando && (
                        <div className="pt-2 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-5 gap-2 items-center">
                          <input
                            type="date"
                            value={edicaoJogoForm.data}
                            onChange={(e) => setEdicaoJogoForm((prev) => ({ ...prev, data: e.target.value }))}
                            className="px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
                          />
                          <input
                            type="time"
                            value={edicaoJogoForm.hora}
                            onChange={(e) => setEdicaoJogoForm((prev) => ({ ...prev, hora: e.target.value }))}
                            className="px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
                          />
                          <label className="flex items-center gap-1.5 text-[11px] text-slate-300 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={edicaoJogoForm.adiado}
                              onChange={(e) =>
                                setEdicaoJogoForm((prev) => ({ ...prev, adiado: e.target.checked }))
                              }
                            />
                            Adiado
                          </label>
                          <label className="flex items-center gap-1.5 text-[11px] text-amber-300 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={edicaoJogoForm.jogoDificil}
                              onChange={(e) =>
                                setEdicaoJogoForm((prev) => ({ ...prev, jogoDificil: e.target.checked }))
                              }
                            />
                            Jogo Difícil
                          </label>
                          <button
                            type="button"
                            onClick={() => salvarEdicaoPartidaAdm(jogo.id)}
                            className="px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-black text-xs"
                          >
                            Salvar
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3">
              <h3 className="text-sm font-black text-white">
                Resultados Oficiais & Seleção de Jogos Difíceis (Rodada {rodadaAtivaReal} • {tituloCompeticaoAtual})
              </h3>
              <div className="space-y-2.5">
                {jogosFiltradosRodada.map((jogo) => {
                  const mandante = mapaClubes[jogo.mandanteId];
                  const visitante = mapaClubes[jogo.visitanteId];
                  const real = placaresReais?.[divisao]?.[jogo.id] || { mandante: "", visitante: "" };

                  return (
                    <div
                      key={jogo.id}
                      className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex flex-wrap items-center justify-between gap-2"
                    >
                      <div className="text-xs font-bold text-white">
                        {mandante?.sigla} x {visitante?.sigla}{" "}
                        <span className="text-[11px] text-slate-400">({jogo.hora})</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => alternarJogoDificilAdm(jogo.id)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-black border ${
                            jogo.jogoDificil
                              ? "bg-amber-400/20 border-amber-400 text-amber-300"
                              : "bg-slate-900 border-slate-700 text-slate-400"
                          }`}
                        >
                          {jogo.jogoDificil ? "★ Jogo Difícil (+3)" : "☆ Normal"}
                        </button>

                        <input
                          type="number"
                          min="0"
                          value={real.mandante}
                          onChange={(e) => atualizarPlacarRealAdm(jogo.id, "mandante", e.target.value)}
                          placeholder="-"
                          className="w-10 h-9 rounded-lg bg-slate-900 border border-slate-700 text-center text-xs font-black text-emerald-300"
                        />
                        <span className="text-xs text-slate-500">x</span>
                        <input
                          type="number"
                          min="0"
                          value={real.visitante}
                          onChange={(e) => atualizarPlacarRealAdm(jogo.id, "visitante", e.target.value)}
                          placeholder="-"
                          className="w-10 h-9 rounded-lg bg-slate-900 border border-slate-700 text-center text-xs font-black text-emerald-300"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {abaAtiva === "historico" && (() => {
          const jogosDivisao = Array.isArray(partidas?.[divisao]) ? partidas[divisao] : [];
          const rodadasDisponiveis = Array.from(new Set(jogosDivisao.map((j) => Number(j.rodada)).filter(Boolean))).sort((a, b) => a - b);
          const jogosFiltradosHist = jogosDivisao.filter((j) => {
            if (filtroHistRodada === "TODAS") return true;
            if (filtroHistRodada === "ATUAL") return Number(j.rodada) === Number(rodadaSelecionada);
            return Number(j.rodada) === Number(filtroHistRodada);
          });
          const compsAlvoHist = isAdmin
            ? (filtroHistCompetidores.length === 0
                ? competidoresFiltrados
                : competidoresFiltrados.filter((c) => filtroHistCompetidores.includes(c.id)))
            : competidoresFiltrados.filter((c) => c.id === usuarioLogadoId);

          return (
            <div className="space-y-4">
              <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-white">
                      {isAdmin ? "Histórico de Jogos & Palpites (ADM)" : "Meu Histórico de Jogos & Palpites"}
                    </h2>
                    <p className="text-xs text-slate-400">
                      {isAdmin
                        ? `Visualize os palpites, placares oficiais e pontuação por competidor (${tituloCompeticaoAtual}).`
                        : `Acompanhe seus palpites, placares oficiais e pontuação (${tituloCompeticaoAtual}).`}
                    </p>
                  </div>
                </div>

                <div className={`grid grid-cols-1 ${isAdmin ? "sm:grid-cols-2" : ""} gap-3`}>
                  {isAdmin && (
                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 mb-1 uppercase">Filtrar por competidor</label>
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => setMatchcodeHistAberto((v) => !v)}
                          className="w-full flex items-center justify-between rounded-xl bg-slate-950 border border-slate-700 hover:border-emerald-400 px-3 py-2 text-xs sm:text-sm text-white focus:border-emerald-400 focus:outline-none transition"
                        >
                          <span className="truncate">
                            {filtroHistCompetidores.length === 0
                              ? "Todos os competidores"
                              : filtroHistCompetidores.length === 1
                              ? (() => {
                                  const unico = competidoresFiltrados.find((c) => c.id === filtroHistCompetidores[0]);
                                  return unico ? `${unico.nome}${unico.sigla ? ` (${unico.sigla})` : ""}` : "1 selecionado";
                                })()
                              : `${filtroHistCompetidores.length} competidores selecionados`}
                          </span>
                          <span className="ml-2 text-[10px] text-slate-400">{matchcodeHistAberto ? "▲" : "▼"}</span>
                        </button>

                        {matchcodeHistAberto && (
                          <div className="absolute z-50 mt-1.5 w-full rounded-xl bg-slate-900 border border-slate-700 shadow-2xl p-2">
                            <input
                              type="text"
                              value={buscaMatchcodeHist}
                              onChange={(e) => setBuscaMatchcodeHist(e.target.value)}
                              placeholder="Buscar competidor..."
                              className="w-full px-2.5 py-1.5 mb-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400"
                            />

                            <div className="flex items-center justify-between px-1 pb-1.5 mb-1 border-b border-slate-800 text-[11px]">
                              <button
                                type="button"
                                onClick={() => setFiltroHistCompetidores([])}
                                className="text-emerald-400 hover:text-emerald-300 font-bold"
                              >
                                Todos (limpar)
                              </button>
                              <button
                                type="button"
                                onClick={() => setFiltroHistCompetidores(competidoresFiltrados.map((c) => c.id))}
                                className="text-slate-300 hover:text-white"
                              >
                                Marcar todos
                              </button>
                            </div>

                            <div className="max-h-52 overflow-y-auto space-y-0.5">
                              {competidoresFiltrados
                                .filter((c) =>
                                  String(c.nome || "")
                                    .toLowerCase()
                                    .includes(buscaMatchcodeHist.trim().toLowerCase())
                                )
                                .map((c) => {
                                  const marcado = filtroHistCompetidores.includes(c.id);
                                  return (
                                    <label
                                      key={c.id}
                                      className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-slate-800 cursor-pointer text-xs text-slate-200"
                                    >
                                      <input
                                        type="checkbox"
                                        checked={marcado}
                                        onChange={() =>
                                          setFiltroHistCompetidores((prev) =>
                                            prev.includes(c.id) ? prev.filter((id) => id !== c.id) : [...prev, c.id]
                                          )
                                        }
                                        className="accent-emerald-500"
                                      />
                                      <span className="truncate">
                                        {c.nome}
                                        {c.sigla ? ` (${c.sigla})` : ""}
                                      </span>
                                    </label>
                                  );
                                })}
                            </div>

                            <button
                              type="button"
                              onClick={() => setMatchcodeHistAberto(false)}
                              className="mt-2 w-full py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white"
                            >
                              Aplicar
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 mb-1 uppercase">Filtrar por rodada</label>
                    <select
                      value={filtroHistRodada}
                      onChange={(e) => setFiltroHistRodada(e.target.value)}
                      className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-xs sm:text-sm text-white focus:border-emerald-400 focus:outline-none"
                    >
                      <option value="ATUAL">Rodada atual ({rodadaSelecionada})</option>
                      <option value="TODAS">Todas as rodadas</option>
                      {rodadasDisponiveis.map((r) => (
                        <option key={r} value={String(r)}>
                          Rodada {r}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead className="bg-slate-950/90 text-slate-400 uppercase text-[10px] tracking-wider">
                      <tr>
                        <th className="py-3 px-3">Rodada</th>
                        <th className="py-3 px-3">Confronto</th>
                        <th className="py-3 px-3 text-center">Oficial</th>
                        <th className="py-3 px-3">Competidor</th>
                        <th className="py-3 px-3 text-center">Palpite</th>
                        <th className="py-3 px-3 text-right">Pts</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {jogosFiltradosHist.length === 0 || compsAlvoHist.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="py-8 px-4 text-center text-slate-400">
                            Nenhum registro encontrado para os filtros selecionados.
                          </td>
                        </tr>
                      ) : (
                        jogosFiltradosHist.flatMap((jogo) => {
                          const real = placaresReais?.[divisao]?.[jogo.id];
                          const temReal = real && ehPlacarPreenchido(real.mandante) && ehPlacarPreenchido(real.visitante);
                          const listaClubesHist = (typeof CLUBES_POR_DIVISAO !== "undefined" && CLUBES_POR_DIVISAO?.[divisao]) || [];
                          const mand = listaClubesHist.find((cl) => cl.id === jogo.mandanteId) || null;
                          const vist = listaClubesHist.find((cl) => cl.id === jogo.visitanteId) || null;
                          return compsAlvoHist.map((comp) => {
                            const palp = palpitesUsuarios?.[divisao]?.[comp.id]?.[jogo.id];
                            const temPalp = palp && ehPlacarPreenchido(palp.mandante) && ehPlacarPreenchido(palp.visitante);
                            const res = temReal && temPalp ? calcularPontosPartida(palp, real, jogo, regras) : { pontos: 0, tipo: "pendente" };
                            return (
                              <tr key={`${jogo.id}-${comp.id}`} className="hover:bg-slate-800/40">
                                <td className="py-2.5 px-3 text-slate-400 whitespace-nowrap">R{jogo.rodada}</td>
                                <td className="py-2.5 px-3 text-white font-semibold whitespace-nowrap">
                                  {mand?.nomeCurto || mand?.nome || jogo.mandanteId} × {vist?.nomeCurto || vist?.nome || jogo.visitanteId}
                                </td>
                                <td className="py-2.5 px-3 text-center font-black text-emerald-300 tabular-nums whitespace-nowrap">
                                  {temReal ? `${real.mandante} - ${real.visitante}` : "-"}
                                </td>
                                <td className="py-2.5 px-3 text-slate-200 whitespace-nowrap">
                                  {comp.nome} <span className="text-slate-500">({obterIniciais(comp.nome)})</span>
                                </td>
                                <td className="py-2.5 px-3 text-center font-bold text-sky-300 tabular-nums whitespace-nowrap">
                                  {temPalp ? `${palp.mandante} x ${palp.visitante}` : "-"}
                                </td>
                                <td className="py-2.5 px-3 text-right whitespace-nowrap">
                                  <span
                                    className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-black ${
                                      res.tipo === "exato"
                                        ? "bg-amber-400/20 text-amber-300"
                                        : res.tipo === "casadinha"
                                        ? "bg-emerald-500/20 text-emerald-300"
                                        : res.pontos > 0
                                        ? "bg-sky-500/20 text-sky-300"
                                        : "bg-slate-800 text-slate-400"
                                    }`}
                                  >
                                    {temReal ? `+${res.pontos} pts` : "Pendente"}
                                  </span>
                                </td>
                              </tr>
                            );
                          });
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          );
        })()}

        {abaAtiva === "aovivo" && (() => {
          const jogosDivisao = Array.isArray(partidas?.[divisao]) ? partidas[divisao] : [];
          const jogosAoVivo = jogosDivisao.filter((j) => {
            const st = String(j.status || "").toUpperCase();
            const encerrado =
              Boolean(j.encerrado) ||
              st === "ENCERRADO" ||
              st === "FINISHED" ||
              st === "FT";
            if (encerrado) return false;
            const statusLive = st === "IN_PLAY" || st === "PAUSED" || st === "LIVE" || st === "AO_VIVO" || st === "AO VIVO" || st === "EM ANDAMENTO";
            const tsIni = j?.data && j?.hora ? new Date(`${j.data}T${j.hora}:00-03:00`).getTime() : null;
            const diffMin = tsIni && !Number.isNaN(tsIni) ? (agoraTimestamp - tsIni) / 60000 : -1;
            return statusLive || (tsIni !== null && diffMin >= 0 && diffMin < 115);
          });

          return (
            <div className="space-y-4">
              <div className="bg-slate-900 border border-emerald-500/50 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <h2 className="text-lg sm:text-xl font-black flex items-center gap-2 text-white">
                    <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)] animate-pulse" />
                    Jogos Ao Vivo — {tituloCompeticaoAtual}
                  </h2>
                  <p className="text-xs text-slate-300">
                    Palpites de todos os competidores nas partidas em andamento. Assim que o jogo encerrar, ele sai automaticamente desta tela.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-red-500/15 border border-red-400/40 text-red-300 text-xs font-black">
                  {jogosAoVivo.length} em andamento
                </span>
              </div>

              {jogosAoVivo.length === 0 ? (
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center space-y-2">
                  <p className="text-sm font-bold text-slate-200">
                    Nenhum jogo ao vivo neste momento.
                  </p>
                  <p className="text-xs text-slate-400">
                    Quando uma partida começar, ela aparecerá aqui com os placares apostados por todos os competidores.
                  </p>
                </div>
              ) : (
                jogosAoVivo.map((jogo) => {
                  const clubeM = (clubesAtuais || []).find((c) => c.id === (jogo.mandanteId || jogo.mandante));
                  const clubeV = (clubesAtuais || []).find((c) => c.id === (jogo.visitanteId || jogo.visitante));
                  const mandanteNome = clubeM?.nome || formatTeamName(jogo.mandante || jogo.casa || jogo.homeTeam) || jogo.mandanteId || "";
                  const visitanteNome = clubeV?.nome || formatTeamName(jogo.visitante || jogo.fora || jogo.awayTeam) || jogo.visitanteId || "";
                  const dataTexto = jogo.data || jogo.dataHora || "";
                  const horaTexto = jogo.hora || jogo.horario || "";
                  const evLive = eventosAoVivoPL?.[jogo.id] || {};
                  const golsLive = Array.isArray(evLive?.gols) ? evLive.gols : [];
                  const placarRes = placaresReais?.[divisao]?.[jogo.id] || {};
                  const placarMApi =
                    evLive.mandante ??
                    evLive.golsMandante ??
                    evLive.placarM ??
                    evLive.home ??
                    evLive.casa ??
                    evLive.score?.home ??
                    evLive.score?.fullTime?.home ??
                    jogo.golsMandante ??
                    jogo.placarMandante ??
                    jogo.homeScore ??
                    jogo.placar?.mandante ??
                    jogo.placarReal?.mandante ??
                    jogo.score?.fullTime?.home;
                  const placarVApi =
                    evLive.visitante ??
                    evLive.golsVisitante ??
                    evLive.placarV ??
                    evLive.away ??
                    evLive.fora ??
                    evLive.score?.away ??
                    evLive.score?.fullTime?.away ??
                    jogo.golsVisitante ??
                    jogo.placarVisitante ??
                    jogo.awayScore ??
                    jogo.placar?.visitante ??
                    jogo.placarReal?.visitante ??
                    jogo.score?.fullTime?.away;
                  const placarM = ehPlacarPreenchido(placarRes.mandante)
                    ? placarRes.mandante
                    : ehPlacarPreenchido(placarMApi)
                    ? placarMApi
                    : 0;
                  const placarV = ehPlacarPreenchido(placarRes.visitante)
                    ? placarRes.visitante
                    : ehPlacarPreenchido(placarVApi)
                    ? placarVApi
                    : 0;

                  return (
                    <div
                      key={jogo.id}
                      className="bg-slate-900 border border-emerald-500/40 rounded-2xl p-4 sm:p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
                        <div>
                          <div className="text-sm sm:text-base font-black text-white">
                            {mandanteNome} x {visitanteNome}
                            {(dataTexto || horaTexto) && (
                              <span className="text-amber-300 font-bold text-xs sm:text-sm">
                                {" "}
                                - {dataTexto}
                                {dataTexto && horaTexto ? " • " : ""}
                                {horaTexto}
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] font-bold text-emerald-400 flex items-center gap-1.5 mt-0.5 animate-pulse">
                            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)] animate-pulse" />
                            AO VIVO • Rodada {jogo.rodada}
                          </div>
                          {golsLive.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mt-1.5">
                              {golsLive.map((g, idx) => (
                                <span key={idx} className="inline-flex items-center gap-1 text-[10px] font-semibold bg-slate-950/90 border border-slate-700/80 text-slate-200 px-2 py-0.5 rounded-full">
                                  ⚽ {g.jogador || g.autor || g.nome}{g.minuto ? ` (${g.minuto}')` : ""}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-base font-black text-white tracking-wider">
                          {placarM} x {placarV}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="text-[11px] font-black uppercase tracking-wider text-slate-400">
                          Placares apostados ({competidoresFiltrados.length})
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {competidoresFiltrados.map((comp) => {
                            const palpite =
                              palpitesUsuarios?.[divisao]?.[comp.id]?.[jogo.id] ??
                              comp?.palpites?.[jogo.id] ??
                              comp?.apostas?.[jogo.id] ??
                              null;
                            const pm =
                              palpite && palpite.mandante !== "" && palpite.mandante !== undefined
                                ? palpite.mandante
                                : palpite?.casa;
                            const pv =
                              palpite && palpite.visitante !== "" && palpite.visitante !== undefined
                                ? palpite.visitante
                                : palpite?.fora;
                            const temPalpite = pm !== undefined && pm !== "" && pv !== undefined && pv !== "";
                            const temPlacarLive = placarM !== "-" && placarV !== "-" && placarM !== "" && placarV !== "" && placarM !== undefined && placarV !== undefined;
                            const ptsLiveObj = temPalpite && temPlacarLive
                              ? calcularPontosPartida({ mandante: pm, visitante: pv }, { mandante: placarM, visitante: placarV }, jogo, regras)
                              : null;
                            const ptsLive = ptsLiveObj && typeof ptsLiveObj.pontos === "number" ? ptsLiveObj.pontos : null;

                            return (
                              <div
                                key={comp.id}
                                className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-950 border border-slate-800"
                              >
                                <span className="text-xs font-bold text-slate-100 truncate">
                                  {comp.nome}
                                </span>
                                <div className="flex items-center gap-1.5">
                                  {(() => {
                                    if (!temPalpite) return null;
                                    const nPm = Number(pm);
                                    const nPv = Number(pv);
                                    const nRm = Number(placarM);
                                    const nRv = Number(placarV);
                                    if ([nPm, nPv, nRm, nRv].some((n) => Number.isNaN(n))) return null;

                                    let ptsParcial = 0;
                                    if (typeof ptsLive === "number") { ptsParcial = ptsLive; } else if (typeof calcularPontuacao === "function") {
                                      const res = calcularPontuacao(
                                        { mandante: nPm, visitante: nPv },
                                        { mandante: nRm, visitante: nRv },
                                        regras
                                      );
                                      ptsParcial = typeof res === "number" ? res : (res?.pontos ?? res?.total ?? 0);
                                    } else {
                                      const exato = nPm === nRm && nPv === nRv;
                                      const diffP = nPm - nPv;
                                      const diffR = nRm - nRv;
                                      const mesmoResultado =
                                        (diffP > 0 && diffR > 0) ||
                                        (diffP < 0 && diffR < 0) ||
                                        (diffP === 0 && diffR === 0);
                                      if (exato) ptsParcial = regras?.pontosExato ?? 10;
                                      else if (mesmoResultado && (nPm === nRm || nPv === nRv)) ptsParcial = regras?.pontosVencedorGols ?? 7;
                                      else if (mesmoResultado) ptsParcial = regras?.pontosVencedor ?? 5;
                                      else if (nPm === nRm || nPv === nRv) ptsParcial = regras?.pontosGols ?? 2;
                                    }

                                    const classePts =
                                      ptsParcial >= 10
                                        ? "bg-amber-500/20 text-amber-300 border border-amber-400/40"
                                        : ptsParcial > 0
                                        ? "bg-sky-500/20 text-sky-300 border border-sky-400/40"
                                        : "bg-slate-800/90 text-slate-400 border border-slate-700";

                                    return (
                                      <span className={`text-[11px] font-black px-2 py-0.5 rounded-lg ${classePts}`}>
                                        {ptsParcial > 0 ? `+${ptsParcial} pts` : "0 pts"}
                                      </span>
                                    );
                                  })()}
                                  <span
                                    className={`text-xs font-black px-2.5 py-0.5 rounded-lg ${
                                      temPalpite
                                        ? "bg-emerald-500/15 text-emerald-300 border border-emerald-400/30"
                                        : "bg-slate-800 text-slate-400"
                                    }`}
                                  >
                                    {temPalpite ? `${pm} x ${pv}` : "Sem palpite"}
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          );
        })()}

        {abaAtiva === "artilheiros" && (
          <div className="space-y-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5">
              <h2 className="text-lg sm:text-xl font-black text-white flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-400" />
                Top 3 Artilheiros dos Campeonatos
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Os três primeiros goleadores de cada campeonato (Série A e Pernambucano).
                {isAdmin ? " Como ADM, você pode editar os nomes, clubes e gols diretamente abaixo." : ""}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { key: "A", titulo: "Brasileirão Série A", cor: "border-emerald-500/40" },
                { key: "PE", titulo: "Campeonato Pernambucano", cor: "border-amber-500/40" }
              ].map((camp) => {
                const top3 = Array.isArray(artilheirosTop3?.[camp.key]) && artilheirosTop3[camp.key].length > 0 ? artilheirosTop3[camp.key].slice(0, 3) : [{ nome: "A definir", clube: "-", gols: 0 }, { nome: "A definir", clube: "-", gols: 0 }, { nome: "A definir", clube: "-", gols: 0 }];
                return (
                  <div key={camp.key} className={`bg-slate-900 border ${camp.cor} rounded-2xl p-4 space-y-3`}>
                    <h3 className="text-sm font-black text-white uppercase tracking-wide">
                      {camp.titulo}
                    </h3>
                    <div className="space-y-2.5">
                      {top3.map((jog, idx) => {
                        const selo =
                          idx === 0
                            ? "bg-amber-400/20 text-amber-300 border-amber-400/40"
                            : idx === 1
                            ? "bg-slate-300/20 text-slate-200 border-slate-300/40"
                            : "bg-orange-500/20 text-orange-300 border-orange-400/40";
                        return (
                          <div key={idx} className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <span className={`text-[11px] font-black px-2 py-0.5 rounded-lg border ${selo}`}>
                                {idx + 1}º
                              </span>
                              <span className="text-sm font-black text-emerald-400">
                                {jog.gols} {Number(jog.gols) === 1 ? "gol" : "gols"}
                              </span>
                            </div>
                            {isAdmin ? (
                              <div className="space-y-1.5">
                                <input
                                  type="text"
                                  value={jog.nome}
                                  onChange={(e) => atualizarArtilheiro(camp.key, idx, "nome", e.target.value)}
                                  placeholder="Nome do artilheiro"
                                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-bold text-white outline-none"
                                />
                                <div className="flex gap-1.5">
                                  <input
                                    type="text"
                                    value={jog.clube}
                                    onChange={(e) => atualizarArtilheiro(camp.key, idx, "clube", e.target.value)}
                                    placeholder="Clube"
                                    className="flex-1 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 outline-none"
                                  />
                                  <input
                                    type="number"
                                    min="0"
                                    value={jog.gols}
                                    onChange={(e) => atualizarArtilheiro(camp.key, idx, "gols", e.target.value)}
                                    className="w-16 px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-bold text-white text-center outline-none"
                                  />
                                </div>
                              </div>
                            ) : (
                              <div>
                                <div className="text-sm font-bold text-white">{jog.nome}</div>
                                <div className="text-xs text-slate-400">{jog.clube}</div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {abaAtiva === "regras" && (
          <div className="space-y-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base sm:text-lg font-black text-white">Regulamento Oficial do Bolão 2027</h2>
                <p className="text-xs text-slate-400">
                  Transparência total para todos os participantes • Trava 5 minutos antes do início
                </p>
              </div>

              {isAdmin ? null : (
                <span className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-bold text-slate-400">
                  Somente Visualização
                </span>
              )}
            </div>

            <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-4 sm:p-5 space-y-3 text-xs sm:text-sm text-slate-200">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-black uppercase tracking-wider text-emerald-400">
                  Regras
                </h3>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => {
                      if (editandoRegrasAdm && secaoRegraEdicao === "regras") {
                        concluirESalvarRegra();
                      } else {
                        setSecaoRegraEdicao("regras");
                        setEditandoRegrasAdm(true);
                      }
                    }}
                    className="px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-emerald-300 text-[10px] font-black cursor-pointer transition"
                  >
                    {editandoRegrasAdm && secaoRegraEdicao === "regras" ? "Concluir" : "Editar"}
                  </button>
                )}
              </div>
              <div className="space-y-2.5">
                {(regras.regulamentoExtra || []).map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-start justify-between gap-2"
                  >
                    <p className="text-xs leading-relaxed text-slate-200">
                      <strong className="text-amber-300">• </strong>
                      {item}
                    </p>
                    {isAdmin && editandoRegrasAdm && secaoRegraEdicao === "regras" && (
                      <button
                        type="button"
                        onClick={() =>
                          setRegras((prev) => ({
                            ...prev,
                            regulamentoExtra: prev.regulamentoExtra.filter((_, i) => i !== idx)
                          }))
                        }
                        className="text-rose-400 hover:text-rose-300 shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}

                {isAdmin && editandoRegrasAdm && secaoRegraEdicao === "regras" && (
                  <div className="flex gap-2 pt-2">
                    <input
                      type="text"
                      value={novaClausulaRegra}
                      onChange={(e) => setNovaClausulaRegra(e.target.value)}
                      placeholder="Adicionar nova cláusula ao regulamento..."
                      className="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!novaClausulaRegra.trim()) return;
                        setRegras((prev) => ({
                          ...prev,
                          regulamentoExtra: [...(prev.regulamentoExtra || []), novaClausulaRegra.trim()]
                        }));
                        setNovaClausulaRegra("");
                      }}
                      className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs"
                    >
                      Incluir
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3 text-xs text-slate-200">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-black uppercase tracking-wider text-amber-400">
                  Tabela Oficial de Pontuação
                </h3>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => {
                      if (editandoRegrasAdm && secaoRegraEdicao === "pontuacao") {
                        concluirESalvarRegra();
                      } else {
                        setSecaoRegraEdicao("pontuacao");
                        setEditandoRegrasAdm(true);
                      }
                    }}
                    className="px-2.5 py-1 rounded-lg bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/40 text-amber-300 text-[10px] font-black cursor-pointer transition"
                  >
                    {editandoRegrasAdm && secaoRegraEdicao === "pontuacao" ? "Concluir" : "Editar"}
                  </button>
                )}
              </div>
              {(regras.pontuacaoExtra || []).length > 0 && (
                <div className="space-y-1.5 pt-1">
                  {(regras.pontuacaoExtra || []).map((item, idx) => (
                    <div key={idx} className="flex items-start justify-between gap-2 p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                      <p className="text-xs text-slate-200 leading-relaxed">{item}</p>
                      {isAdmin && editandoRegrasAdm && secaoRegraEdicao === "pontuacao" && (
                        <button
                          type="button"
                          onClick={() =>
                            setRegras((prev) => ({
                              ...prev,
                              pontuacaoExtra: (prev.pontuacaoExtra || []).filter((_, i) => i !== idx)
                            }))
                          }
                          className="text-[10px] font-bold text-rose-400 hover:text-rose-300 shrink-0 cursor-pointer"
                        >
                          Remover
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
              {isAdmin && editandoRegrasAdm && secaoRegraEdicao === "pontuacao" && (
                <div className="flex gap-2 pt-2">
                  <input
                    type="text"
                    value={novaClausulaRegra}
                    onChange={(e) => setNovaClausulaRegra(e.target.value)}
                    placeholder="Adicionar nova regra de pontuação..."
                    className="flex-1 bg-slate-950 border border-amber-500/40 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!novaClausulaRegra.trim()) return;
                      setRegras((prev) => ({
                        ...prev,
                        pontuacaoExtra: [...(prev.pontuacaoExtra || []), novaClausulaRegra.trim()]
                      }));
                      setNovaClausulaRegra("");
                    }}
                    className="px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs cursor-pointer"
                  >
                    Adicionar
                  </button>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <strong className="text-emerald-400">Placar Exato — {regras.placarExato} pontos:</strong> Cravou o
                  placar exato da partida.
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <strong className="text-amber-300">Casadinha — {regras.casadinha} pontos:</strong> Acertou o
                  vencedor/empate + os gols exatos de um dos times (Ex: apostou 1x0 e acabou 2x0).
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <strong className="text-white">Placar Certo — {regras.placarCerto} pontos:</strong> Acertou apenas o
                  vencedor ou empate sem cravar gols.
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <strong className="text-sky-300">Gol Certo — {regras.golCerto} ponto:</strong> Errou o resultado da
                  partida, mas acertou a quantidade de gols marcada por um dos times (Ex: apostou 1x1 e o jogo foi 3x1,
                  acertando 1 gol do visitante). *Obs.: Se além de acertar o gol de um time você também acertou o
                  vencedor (Ex: apostou 2x1 e foi 3x1), vale a Casadinha ({regras.casadinha} pts).*
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <strong className="text-rose-400">Placar Errado — {regras.placarErrado} Ponto:</strong> Não acertou
                  resultado nem gols de nenhuma equipe.
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <strong className="text-amber-400">Pontuação Extra — +{regras.bonusJogoDificil} pontos:</strong>{" "}
                  Aplicada nos 5 jogos escolhidos pelo ADM em cada rodada.
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-2.5 text-xs text-slate-200">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-black uppercase tracking-wider text-purple-400">
                  Apostas Surpresa & Critérios de Desempate
                </h3>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => {
                      if (editandoRegrasAdm && secaoRegraEdicao === "surpresas_desempate") {
                        concluirESalvarRegra();
                      } else {
                        setSecaoRegraEdicao("surpresas_desempate");
                        setEditandoRegrasAdm(true);
                      }
                    }}
                    className="px-2.5 py-1 rounded-lg bg-purple-500/15 hover:bg-purple-500/25 border border-purple-400/40 text-purple-300 text-[10px] font-black cursor-pointer transition"
                  >
                    {editandoRegrasAdm && secaoRegraEdicao === "surpresas_desempate" ? "Concluir" : "Editar"}
                  </button>
                )}
              </div>
              {(regras.surpresasDesempateExtra || []).length > 0 && (
                <div className="space-y-1.5 pt-1">
                  {(regras.surpresasDesempateExtra || []).map((item, idx) => (
                    <div key={idx} className="flex items-start justify-between gap-2 p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                      <p className="text-xs text-slate-200 leading-relaxed">{item}</p>
                      {isAdmin && editandoRegrasAdm && secaoRegraEdicao === "surpresas_desempate" && (
                        <button
                          type="button"
                          onClick={() =>
                            setRegras((prev) => ({
                              ...prev,
                              surpresasDesempateExtra: (prev.surpresasDesempateExtra || []).filter((_, i) => i !== idx)
                            }))
                          }
                          className="text-[10px] font-bold text-rose-400 hover:text-rose-300 shrink-0 cursor-pointer"
                        >
                          Remover
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
              {isAdmin && editandoRegrasAdm && secaoRegraEdicao === "surpresas_desempate" && (
                <div className="flex gap-2 pt-2">
                  <input
                    type="text"
                    value={novaClausulaRegra}
                    onChange={(e) => setNovaClausulaRegra(e.target.value)}
                    placeholder="Adicionar regra em Apostas Surpresa / Desempate..."
                    className="flex-1 bg-slate-950 border border-purple-500/40 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!novaClausulaRegra.trim()) return;
                      setRegras((prev) => ({
                        ...prev,
                        surpresasDesempateExtra: [...(prev.surpresasDesempateExtra || []), novaClausulaRegra.trim()]
                      }));
                      setNovaClausulaRegra("");
                    }}
                    className="px-3 py-2 rounded-xl bg-purple-500 hover:bg-purple-400 text-white font-black text-xs cursor-pointer"
                  >
                    Adicionar
                  </button>
                </div>
              )}
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <p>
                - <strong>Apostas Surpresa:</strong> 4 primeiros (G4) + 4 rebaixados (Z4) + Artilheiro. Cada acerto no
                alvo vale <strong>{regras.surpresaAlvo} pontos</strong>; acerto aleatório no G4/Z4 vale{" "}
                <strong>{regras.surpresaAleatorio} pontos</strong>. Somados ao Ranking apenas após o término do turno.
              </p>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <p>
                - <strong>Desempate Oficial:</strong> Maior quantidade de <strong>Placar Exato</strong>, seguido de{" "}
                <strong>Casadinhas</strong>, Placar Certo e Gol Certo. Persistindo empate total ao final do campeonato, a
                premiação é somada e dividida entre os empatados.
              </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {modalJogoAdiadoAberto && isAdmin && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleIncluirJogoAdiado}
            className="max-w-md w-full bg-slate-900 border border-amber-400/40 rounded-3xl p-5 space-y-4 shadow-2xl"
          >
            <h3 className="text-base font-black text-white">Incluir Jogo Adiado • {tituloCompeticaoAtual}</h3>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Rodada</label>
                <input
                  type="number"
                  min="1"
                  max="38"
                  value={novoJogoRodada}
                  onChange={(e) => setNovoJogoRodada(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Data</label>
                <input
                  type="date"
                  value={novoJogoData}
                  onChange={(e) => setNovoJogoData(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Hora</label>
                <input
                  type="time"
                  value={novoJogoHora}
                  onChange={(e) => setNovoJogoHora(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Mandante</label>
                <select
                  value={novoJogoMandante}
                  onChange={(e) => setNovoJogoMandante(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                >
                  {clubesAtuais.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nome}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Visitante</label>
                <select
                  value={novoJogoVisitante}
                  onChange={(e) => setNovoJogoVisitante(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs text-white"
                >
                  {clubesAtuais.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nome}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalJogoAdiadoAberto(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-amber-400 text-slate-950 text-xs font-black"
              >
                Salvar Jogo
              </button>
            </div>
          </form>
        </div>
      )}

      <nav className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[95%] max-w-2xl bg-slate-900/90 backdrop-blur-xl border border-slate-700/80 rounded-2xl p-1.5 shadow-2xl">
        <div className={`grid ${isAdmin ? "grid-cols-6" : "grid-cols-5"} gap-1`}>
          {abasNavegacao.map((aba) => {
            const Icone = aba.icon;
            const ativa = abaAtiva === aba.id;
            return (
              <button
                key={aba.id}
                onClick={() => setAbaAtiva(aba.id)}
                className={`py-2 px-1 rounded-xl flex flex-col items-center justify-center gap-1 transition ${
                  ativa
                    ? "bg-gradient-to-r from-emerald-500 to-amber-400 text-slate-950 font-black shadow"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/60 font-semibold"
                }`}
              >
                <Icone className="w-4 h-4" />
                <span className="text-[10px] leading-none truncate max-w-full">{aba.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {modalConfigAberto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setModalConfigAberto(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-[#070d17] border border-slate-700/90 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Settings className="w-5 h-5 text-amber-300" />
                <div>
                  <h3 className="text-sm font-black text-white">Configurações</h3>
                  <p className="text-[11px] text-slate-400">
                    Marque os sons desejados e escolha o ecrã de cada campeonato.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModalConfigAberto(false)}
                className="px-2 py-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 text-xs font-bold"
              >
                Fechar
              </button>
            </div>

            <div className="p-5 space-y-5 max-h-[75vh] overflow-y-auto">
              <div className="space-y-3">
                <div className="text-[11px] font-black uppercase tracking-wider text-emerald-400">
                  Efeitos Sonoros por Campeonato e Série
                </div>
                {[
                  { id: "A", nome: "Série A" },
                  { id: "PE", nome: "Pernambucano" }
                ].map((liga) => {
                  const marcados = configApp.sonsAtivosPorLiga[liga.id] || [];
                  return (
                    <div
                      key={liga.id}
                      className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-white">{liga.nome}</span>
                        <button
                          type="button"
                          onClick={() => testarSonsLiga(liga.id)}
                          disabled={marcados.length === 0}
                          className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 disabled:opacity-40 text-[11px] font-black"
                        >
                          Testar ({marcados.length})
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {[
                          { id: "apito_gol", label: "Apito de Gol (Longo)" },
                          { id: "apito_curto", label: "Apito Início/Falta" },
                          { id: "apito_fim", label: "Apito Fim de Jogo (3x)" },
                          { id: "apito_torcida", label: "Apito + Torcida" },
                          { id: "torcida", label: "Torcida Vibrando" }
                        ].map((som) => {
                          const checked = marcados.includes(som.id);
                          return (
                            <label
                              key={som.id}
                              className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold cursor-pointer transition-all ${
                                checked
                                  ? "bg-emerald-500/15 border-emerald-400/60 text-emerald-200"
                                  : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => alternarSomLiga(liga.id, som.id)}
                                className="accent-emerald-400 rounded cursor-pointer"
                              />
                              <span>{som.label}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-2.5 pt-3 border-t border-slate-800">
                <div className="text-[11px] font-black uppercase tracking-wider text-amber-400">
                  Ecrã por Campeonato e Série
                </div>
                {[
                  { id: "A", nome: "Série A" },
                  { id: "PE", nome: "Pernambucano" }
                ].map((liga) => (
                  <div
                    key={`ecra-${liga.id}`}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-900/90 border border-slate-800"
                  >
                    <span className="text-xs font-bold text-slate-200 min-w-[96px]">{liga.nome}</span>
                    <select
                      value={configApp.ecraPorLiga[liga.id] || "classico"}
                      onChange={(e) => {
                        const novoTema = e.target.value;
                        setConfigApp((prev) => ({
                          ...prev,
                          ecraPorLiga: {
                            ...prev.ecraPorLiga,
                            [liga.id]: novoTema
                          }
                        }));
                      }}
                      className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-100"
                    >
                      <option value="classico">Clássico Escuro</option>
                      <option value="estadio">Estádio Noite</option>
                      <option value="ouro">Edição 10 Anos</option>
                      <option value="seriea">Série A Brasileirão 2027</option>
                      <option value="pernambuco">Bandeira de Pernambuco</option>
                    </select>
                  </div>
                ))}
              </div>

              <div className="space-y-2 pt-3 border-t border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-black uppercase tracking-wider text-slate-300">
                    Volume dos Sons
                  </span>
                  <span className="text-xs font-black text-emerald-400">{Math.round(configApp.volume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={configApp.volume}
                  onChange={(e) => setConfigApp((prev) => ({ ...prev, volume: parseFloat(e.target.value) }))}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
              </div>

              <div className="space-y-2 pt-3 border-t border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-black uppercase tracking-wider text-amber-300">
                    Brilho do Ecrã
                  </span>
                  <span className="text-xs font-black text-amber-400">
                    {Math.round((configApp.brilhoEcra ?? 0.75) * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0.2"
                  max="1"
                  step="0.05"
                  value={configApp.brilhoEcra ?? 0.75}
                  onChange={(e) =>
                    setConfigApp((prev) => ({
                      ...prev,
                      brilhoEcra: parseFloat(e.target.value)
                    }))
                  }
                  className="w-full accent-amber-400 cursor-pointer"
                />
                <p className="text-[10px] text-slate-400">
                  Deixe mais escuro para destacar os placares ou mais claro para realçar o fundo.
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-black uppercase tracking-wider text-emerald-300">
                    Foto do Cadastro
                  </span>
                </div>
                {(() => {
                  const compAtual = competidores.find((c) => c.id === usuarioLogadoId);
                  if (!compAtual) return null;
                  return (
                    <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800">
                      <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border border-emerald-500/40 bg-slate-800 flex items-center justify-center">
                        {compAtual.foto ? (
                          <img src={compAtual.foto} alt={compAtual.nome} className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-sm font-black text-slate-300">{obterIniciais(compAtual.nome)}</span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold text-white truncate">{compAtual.nome}</div>
                        <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                          <label className="cursor-pointer px-3 py-1.5 rounded-lg bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-600/30 text-[11px] font-bold transition">
                            Alterar foto
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (!file) return;
                                const reader = new FileReader();
                                reader.onload = (ev) => {
                                  const img = new Image();
                                  img.onload = () => {
                                    const canvas = document.createElement("canvas");
                                    const max = 256;
                                    const scale = Math.min(max / img.width, max / img.height, 1);
                                    canvas.width = Math.round(img.width * scale);
                                    canvas.height = Math.round(img.height * scale);
                                    const ctx = canvas.getContext("2d");
                                    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                                    const base64 = canvas.toDataURL("image/jpeg", 0.8);
                                    setCompetidores((prev) =>
                                      prev.map((c) => (c.id === usuarioLogadoId ? { ...c, foto: base64 } : c))
                                    );
                                  };
                                  img.src = ev.target.result;
                                };
                                reader.readAsDataURL(file);
                                e.target.value = "";
                              }}
                            />
                          </label>
                          {compAtual.foto && (
                            <button
                              type="button"
                              onClick={() =>
                                setCompetidores((prev) =>
                                  prev.map((c) => (c.id === usuarioLogadoId ? { ...c, foto: "" } : c))
                                )
                              }
                              className="px-2.5 py-1.5 rounded-lg bg-red-500/15 border border-red-500/30 text-red-300 hover:bg-red-500/25 text-[11px] font-bold transition"
                            >
                              Remover
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {isAdmin && (
                <div className="pt-3 border-t border-slate-800/80 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-black uppercase tracking-wider text-amber-300">
                      Senhas dos Competidores (ADM)
                    </span>
                    <button
                      type="button"
                      onClick={() => setMostrarSenha((prev) => !prev)}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-[10px] font-bold text-slate-200 hover:bg-slate-700 transition"
                    >
                      {mostrarSenha ? "Ocultar" : "Mostrar"}
                    </button>
                  </div>
                  <div className="max-h-56 overflow-y-auto space-y-1.5 pr-1">
                    {(Array.isArray(competidores) ? competidores : []).map((c) => (
                      <div
                        key={c.id}
                        className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl bg-slate-950/70 border border-slate-800 text-xs"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="font-bold text-white truncate">{c.nome}</div>
                          <div className="font-mono text-[11px] text-emerald-300 truncate">
                            {mostrarSenha ? (c.senha || "(sem senha)") : "••••••••"}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText(String(c.senha || ""));
                            exibirToast(`Senha de ${c.nome} copiada!`);
                          }}
                          className="shrink-0 px-2.5 py-1 rounded-lg bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-600/30 text-[10px] font-bold transition"
                        >
                          Copiar
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="px-5 py-3.5 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between gap-2">
              <a
                href="/tutorial.html"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-amber-400/60 text-amber-300 text-xs font-black transition-colors"
              >
                Tutorial
              </a>
<button
                type="button"
                onClick={() => setModalConfigAberto(false)}
                className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black"
              >
                Salvar e Fechar
              </button>
            </div>
          </div>
        </div>
      )}
            {/* Botão Flutuante de Ajuda & Suporte WhatsApp */}
      <button
        type="button"
        onClick={() => {
          const nomeComp = usuarioLogado?.nome || "Participante";
          const liga = divisao === "PL" ? "Premier League" : divisao === "PE" ? "Pernambucano" : "Brasileirão Série A";
          const msgInicial = `Olá, ADM! Sou *${nomeComp}* (liga *${liga}*, rodada *${rodadaAtivaReal}*).\n\nGostaria de *contestar minha pontuação* na rodada atual. Pode verificar, por favor?`;
          if (!mensagemAjuda) setMensagemAjuda(msgInicial);
          setModalAjudaAberto(true);
        }}
        className="fixed bottom-4 right-4 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs shadow-lg shadow-emerald-950/60 border border-emerald-300/60 transition-transform active:scale-95"
        title="Ajuda, dúvidas ou contestação via WhatsApp"
      >
        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-slate-950 text-emerald-400 text-[11px] font-black">?</span>
        Ajuda
      </button>

      {modalAjudaAberto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setModalAjudaAberto(false)}
        >
          <div
            className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl p-5 space-y-4 text-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-black text-white">
                  Central de Ajuda &amp; Suporte
                </h3>
                <p className="text-[11px] text-slate-400">
                  Dúvidas, contestações de pontuação, reclamações ou sugestões direto no WhatsApp do ADM.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalAjudaAberto(false)}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wide">
                Escolha o assunto (mensagem predefinida)
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  {
                    id: "contestacao",
                    label: "⚠️ Contestar pontuação",
                    texto: (nome, liga, r) =>
                      `Olá, ADM! Sou *${nome}* (liga *${liga}*, rodada *${r}*).\n\nGostaria de *contestar minha pontuação* na rodada atual. Pode verificar, por favor?`
                  },
                  {
                    id: "duvida",
                    label: "❓ Dúvida sobre regras",
                    texto: (nome, liga, r) =>
                      `Olá, ADM! Sou *${nome}* (liga *${liga}*, rodada *${r}*).\n\nTenho uma *dúvida* sobre as regras/prazos do Bolão:`
                  },
                  {
                    id: "erro",
                    label: "🐞 Erro no app",
                    texto: (nome, liga, r) =>
                      `Olá, ADM! Sou *${nome}* (liga *${liga}*, rodada *${r}*).\n\nEncontrei um *problema técnico* no app:`
                  },
                  {
                    id: "sugestao",
                    label: "💡 Sugestão",
                    texto: (nome, liga, r) =>
                      `Olá, ADM! Sou *${nome}* (liga *${liga}*).\n\nTenho uma *sugestão* para melhorar o Bolão 2027:`
                  },
                  {
                    id: "reclamacao",
                    label: "📣 Reclamação",
                    texto: (nome, liga, r) =>
                      `Olá, ADM! Sou *${nome}* (liga *${liga}*, rodada *${r}*).\n\nGostaria de registrar uma *reclamação*:`
                  }
                ].map((op) => (
                  <button
                    key={op.id}
                    type="button"
                    onClick={() => {
                      const nomeComp = usuarioLogado?.nome || "Participante";
                      const liga = divisao === "PL" ? "Premier League" : divisao === "PE" ? "Pernambucano" : "Brasileirão Série A";
                      setTipoAjudaSelecionado(op.id);
                      setMensagemAjuda(op.texto(nomeComp, liga, rodadaAtivaReal));
                    }}
                    className={`px-3 py-2 rounded-xl text-[11px] font-bold text-left border transition ${
                      tipoAjudaSelecionado === op.id
                        ? "bg-emerald-500/20 border-emerald-400 text-emerald-300"
                        : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"
                    }`}
                  >
                    {op.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wide">
                Edite sua mensagem antes de enviar
              </label>
              <textarea
                rows={4}
                value={mensagemAjuda}
                onChange={(e) => setMensagemAjuda(e.target.value)}
                placeholder="Descreva sua dúvida, contestação, reclamação ou sugestão..."
                className="w-full rounded-xl bg-slate-950 border border-slate-700 focus:border-emerald-400 outline-none p-3 text-xs text-slate-100 resize-none"
              />
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-[11px] text-slate-400">
                WhatsApp: <strong className="text-slate-200">(81) 9 9742-2792</strong>
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setModalAjudaAberto(false)}
                  className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold"
                >
                  Cancelar
                </button>
                <a
                  href={`https://wa.me/5581997422792?text=${encodeURIComponent(
                    mensagemAjuda || "Olá, ADM! Preciso de ajuda no Bolão 2027."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    const mapaTemas = {
                      contestacao: "Contestar pontuação",
                      duvida: "Dúvida sobre regras",
                      erro: "Erro no app",
                      sugestao: "Sugestão",
                      reclamacao: "Reclamação"
                    };
                    const temaAtual = mapaTemas[tipoAjudaSelecionado] || "Suporte";
                    registrarChamadoAjuda(
                      temaAtual,
                      mensagemAjuda || "Olá, ADM! Preciso de ajuda no Bolão 2027."
                    );
                    setModalAjudaAberto(false);
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black transition"
                >
                  Enviar no WhatsApp
                </a>
              </div>
            </div>

            {/* Histórico de Chamados do Usuário */}
            <div className="pt-3 border-t border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wide">
                  Meu histórico de chamados ({historicoAjuda.length})
                </span>
              </div>
              {historicoAjuda.length === 0 ? (
                <p className="text-[11px] text-slate-500">
                  Você ainda não abriu nenhum chamado.
                </p>
              ) : (
                <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                  {historicoAjuda.map((ch) => (
                    <div
                      key={ch.id}
                      className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2 text-[10px]">
                        <span className="font-bold text-emerald-400">{ch.tema}</span>
                        <span className="text-slate-400">{ch.dataHora}</span>
                      </div>
                      <div className="text-[10px] text-slate-500">
                        {ch.liga} • Rodada {ch.rodada}
                      </div>
                      <p className="text-[11px] text-slate-300 line-clamp-2 whitespace-pre-line">
                        {ch.mensagem}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
