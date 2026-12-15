import React, { useState, useEffect, useMemo } from 'react';
import {
  Trophy,
  Flame,
  Users,
  Settings,
  Shield,
  Award,
  TrendingDown,
  Target,
  CheckCircle2,
  Plus,
  Minus,
  ChevronRight,
  UserPlus,
  Trash2,
  RotateCcw,
  Sparkles,
  Calendar,
  Eye,
  Lock,
  Unlock,
  Star,
  AlertCircle,
  BarChart3,
  Crown,
  Medal,
  CalendarDays,
  ChevronLeft,
  Filter,
  ListOrdered,
  Save,
  Eraser,
  ArrowUpRight,
  Camera,
  Phone,
  TrendingUp,
  Hash,
  BookOpen
} from 'lucide-react';

const STORAGE_KEY = 'bolao_brasileirao_2027_v1';

// ============================================================================
// CLUBES OFICIAIS DO BRASILEIRÃO 2027 (SÉRIE A E SÉRIE B)
// ============================================================================
const CLUBES_SERIE_A = [
  { id: 'cap', nome: 'Athletico-PR', sigla: 'CAP', cor: '#CE181E', corSec: '#111111', estilo: 'diagonal_vermelho_preto' },
  { id: 'cam', nome: 'Atlético-MG', sigla: 'CAM', cor: '#111111', corSec: '#FFFFFF', estilo: 'listras_verticais_pb' },
  { id: 'bah', nome: 'Bahia', sigla: 'BAH', cor: '#0057B8', corSec: '#E4002B', estilo: 'tricolor_bahia' },
  { id: 'cor', nome: 'Corinthians', sigla: 'COR', cor: '#111111', corSec: '#FFFFFF', estilo: 'corinthians' },
  { id: 'cfc', nome: 'Coritiba', sigla: 'CFC', cor: '#006341', corSec: '#FFFFFF', estilo: 'faixa_horizontal_verde' },
  { id: 'cru', nome: 'Cruzeiro', sigla: 'CRU', cor: '#003399', corSec: '#FFFFFF', estilo: 'cruzeiro' },
  { id: 'fla', nome: 'Flamengo', sigla: 'FLA', cor: '#C8102E', corSec: '#111111', estilo: 'listras_horizontais_rubronegro' },
  { id: 'flu', nome: 'Fluminense', sigla: 'FLU', cor: '#7F1734', corSec: '#006633', estilo: 'listras_verticais_flu' },
  { id: 'for', nome: 'Fortaleza', sigla: 'FOR', cor: '#1D4ED8', corSec: '#DC2626', estilo: 'tricolor_fortaleza' },
  { id: 'gre', nome: 'Grêmio', sigla: 'GRE', cor: '#0D80BF', corSec: '#111111', estilo: 'listras_verticais_gremio' },
  { id: 'juv', nome: 'Juventude', sigla: 'JUV', cor: '#00843D', corSec: '#FFFFFF', estilo: 'listras_verticais_vb' },
  { id: 'mir', nome: 'Mirassol', sigla: 'MIR', cor: '#FFD100', corSec: '#007A33', estilo: 'amarelo_verde' },
  { id: 'nov', nome: 'Novorizontino', sigla: 'NOV', cor: '#FFD100', corSec: '#111111', estilo: 'listras_horizontais_ap' },
  { id: 'pal', nome: 'Palmeiras', sigla: 'PAL', cor: '#006437', corSec: '#FFFFFF', estilo: 'palmeiras' },
  { id: 'rbb', nome: 'RB Bragantino', sigla: 'RBB', cor: '#D4002A', corSec: '#FFFFFF', estilo: 'bragantino' },
  { id: 'san', nome: 'Santos', sigla: 'SAN', cor: '#FFFFFF', corSec: '#111111', estilo: 'santos' },
  { id: 'sao', nome: 'São Paulo', sigla: 'SAO', cor: '#E4002B', corSec: '#111111', estilo: 'saopaulo' },
  { id: 'vas', nome: 'Vasco', sigla: 'VAS', cor: '#111111', corSec: '#FFFFFF', estilo: 'vasco' },
  { id: 'vil', nome: 'Vila Nova', sigla: 'VIL', cor: '#E4002B', corSec: '#FFFFFF', estilo: 'vermelho_branco' },
  { id: 'vit', nome: 'Vitória', sigla: 'VIT', cor: '#E4002B', corSec: '#111111', estilo: 'listras_horizontais_rubronegro' }
];

const CLUBES_SERIE_B = [
  { id: 'ath', nome: 'Athletic', sigla: 'ATH', cor: '#111111', corSec: '#FFFFFF', estilo: 'listras_verticais_pb' },
  { id: 'acg', nome: 'Atlético-GO', sigla: 'ACG', cor: '#D4002A', corSec: '#111111', estilo: 'listras_horizontais_rubronegro' },
  { id: 'bot', nome: 'Botafogo', sigla: 'BOT', cor: '#111111', corSec: '#FFFFFF', estilo: 'botafogo' },
  { id: 'bfp', nome: 'Botafogo-SP', sigla: 'BFP', cor: '#D4002A', corSec: '#111111', estilo: 'tricolor_sp_bot' },
  { id: 'cea', nome: 'Ceará', sigla: 'CEA', cor: '#111111', corSec: '#FFFFFF', estilo: 'listras_verticais_pb' },
  { id: 'cha', nome: 'Chapecoense', sigla: 'CHA', cor: '#007A33', corSec: '#FFFFFF', estilo: 'verde_branco' },
  { id: 'crb', nome: 'CRB', sigla: 'CRB', cor: '#D4002A', corSec: '#FFFFFF', estilo: 'faixa_vermelha' },
  { id: 'cri', nome: 'Criciúma', sigla: 'CRI', cor: '#FFD100', corSec: '#111111', estilo: 'tricolor_criciuma' },
  { id: 'cui', nome: 'Cuiabá', sigla: 'CUI', cor: '#007A33', corSec: '#FFD100', estilo: 'verde_amarelo' },
  { id: 'fer', nome: 'Ferroviária', sigla: 'FER', cor: '#7F1D1D', corSec: '#FFFFFF', estilo: 'grena_branco' },
  { id: 'goi', nome: 'Goiás', sigla: 'GOI', cor: '#006633', corSec: '#FFFFFF', estilo: 'verde_branco' },
  { id: 'inl', nome: 'Inter de Limeira', sigla: 'INL', cor: '#111111', corSec: '#FFFFFF', estilo: 'listras_verticais_pb' },
  { id: 'int', nome: 'Internacional', sigla: 'INT', cor: '#E4002B', corSec: '#FFFFFF', estilo: 'internacional' },
  { id: 'mar', nome: 'Maringá', sigla: 'MAR', cor: '#007A33', corSec: '#111111', estilo: 'tricolor_maringa' },
  { id: 'nau', nome: 'Náutico', sigla: 'NAU', cor: '#D4002A', corSec: '#FFFFFF', estilo: 'listras_verticais_vb_red' },
  { id: 'ope', nome: 'Operário-PR', sigla: 'OPE', cor: '#111111', corSec: '#FFFFFF', estilo: 'faixa_horizontal_pb' },
  { id: 'rem', nome: 'Remo', sigla: 'REM', cor: '#00205B', corSec: '#FFFFFF', estilo: 'azul_marinho' },
  { id: 'sta', nome: 'Santa Cruz', sigla: 'STA', cor: '#D4002A', corSec: '#111111', estilo: 'tricolor_santa' },
  { id: 'sbe', nome: 'São Bernardo', sigla: 'SBE', cor: '#FFD100', corSec: '#111111', estilo: 'amarelo_preto' },
  { id: 'spt', nome: 'Sport', sigla: 'SPT', cor: '#D4002A', corSec: '#111111', estilo: 'listras_horizontais_rubronegro' }
];

// ============================================================================
// DADOS DO CALENDÁRIO OFICIAL CBF 2027
// ============================================================================
const MESES_2027 = [
  { indice: 0, nome: 'Janeiro', dias: 31, inicioSemana: 5 },
  { indice: 1, nome: 'Fevereiro', dias: 28, inicioSemana: 1 },
  { indice: 2, nome: 'Março', dias: 31, inicioSemana: 1 },
  { indice: 3, nome: 'Abril', dias: 30, inicioSemana: 4 },
  { indice: 4, nome: 'Maio', dias: 31, inicioSemana: 6 },
  { indice: 5, nome: 'Junho', dias: 30, inicioSemana: 2 },
  { indice: 6, nome: 'Julho', dias: 31, inicioSemana: 4 },
  { indice: 7, nome: 'Agosto', dias: 31, inicioSemana: 0 },
  { indice: 8, nome: 'Setembro', dias: 30, inicioSemana: 3 },
  { indice: 9, nome: 'Outubro', dias: 31, inicioSemana: 5 },
  { indice: 10, nome: 'Novembro', dias: 30, inicioSemana: 1 },
  { indice: 11, nome: 'Dezembro', dias: 31, inicioSemana: 3 }
];

const MARCOS_CALENDARIO_2027 = [
  {
    iso: '2027-01-27',
    dataFormatada: '27/01/2027',
    divisao: 'A',
    rodada: 1,
    tipo: 'abertura',
    titulo: 'Abertura Brasileirão Série A 2027',
    descricao: 'Pontapé inicial oficial da 1ª rodada da Série A.'
  },
  {
    iso: '2027-02-03',
    dataFormatada: '03/02/2027',
    divisao: 'A',
    rodada: 2,
    tipo: 'rodada',
    titulo: '2ª Rodada • Série A',
    descricao: 'Confrontos de meio de semana da elite nacional.'
  },
  {
    iso: '2027-02-10',
    dataFormatada: '10/02/2027',
    divisao: 'A',
    rodada: 3,
    tipo: 'trava',
    titulo: '3ª Rodada Série A • Fechamento Apostas Surpresas (A)',
    descricao: 'Prazo limite para cravar Pódio, G4, Z4 e Artilheiro da Série A!'
  },
  {
    iso: '2027-03-20',
    dataFormatada: '20/03/2027',
    divisao: 'B',
    rodada: 1,
    tipo: 'abertura',
    titulo: 'Abertura Brasileirão Série B 2027',
    descricao: 'Início oficial da disputa pelo acesso à Série A.'
  },
  {
    iso: '2027-03-24',
    dataFormatada: '24/03/2027',
    divisao: 'AMBAS',
    rodada: null,
    tipo: 'fifa',
    titulo: 'Pausa Data FIFA (Março 2027)',
    descricao: 'Paralisação oficial para amistosos e eliminatórias de seleções.'
  },
  {
    iso: '2027-04-03',
    dataFormatada: '03/04/2027',
    divisao: 'B',
    rodada: 3,
    tipo: 'trava',
    titulo: '3ª Rodada Série B • Fechamento Apostas Surpresas (B)',
    descricao: 'Prazo limite para salvar as projeções finais da Série B!'
  },
  {
    iso: '2027-06-09',
    dataFormatada: '09/06/2027',
    divisao: 'AMBAS',
    rodada: null,
    tipo: 'fifa',
    titulo: 'Janela Data FIFA (Junho 2027)',
    descricao: 'Pausa de meio de temporada no calendário CBF.'
  },
  {
    iso: '2027-07-18',
    dataFormatada: '18/07/2027',
    divisao: 'A',
    rodada: 19,
    tipo: 'turno',
    titulo: 'Encerramento do 1º Turno • Série A',
    descricao: 'Definição do campeão simbólico do primeiro turno.'
  },
  {
    iso: '2027-09-05',
    dataFormatada: '05/09/2027',
    divisao: 'AMBAS',
    rodada: null,
    tipo: 'fifa',
    titulo: 'Data FIFA de Setembro 2027',
    descricao: 'Reta decisiva do segundo turno.'
  },
  {
    iso: '2027-11-27',
    dataFormatada: '27/11/2027',
    divisao: 'B',
    rodada: 38,
    tipo: 'final',
    titulo: '38ª Rodada • Grande Final da Série B 2027',
    descricao: 'Definição oficial do Campeão, G4 do acesso e rebaixados da Série B.'
  },
  {
    iso: '2027-12-01',
    dataFormatada: '01/12/2027',
    divisao: 'A',
    rodada: 38,
    tipo: 'final',
    titulo: '38ª Rodada • Encerramento Série A 2027',
    descricao: 'Última rodada simultânea: apuração final do Bolão 2027!'
  }
];

// ============================================================================
// PARTIDAS INICIAIS 2027 (COM JOGOS DIFÍCEIS MANUAIS CONFIGURADOS)
// ============================================================================
const PARTIDAS_INICIAIS = {
  A: [
    {
      id: 'a1',
      rodada: 1,
      dataIso: '2027-01-27',
      mandante: 'fla',
      visitante: 'pal',
      data: 'Qua, 27/01/2027 • 21:30',
      estadio: 'Maracanã',
      ehJogoDificil: true,
      bonusExtra: 3,
      golsMandanteReal: 2,
      golsVisitanteReal: 1,
      finalizado: true
    },
    {
      id: 'a2',
      rodada: 1,
      dataIso: '2027-01-27',
      mandante: 'cor',
      visitante: 'sao',
      data: 'Qua, 27/01/2027 • 21:30',
      estadio: 'Neo Química Arena',
      ehJogoDificil: true,
      bonusExtra: 3,
      golsMandanteReal: 1,
      golsVisitanteReal: 1,
      finalizado: true
    },
    {
      id: 'a3',
      rodada: 1,
      dataIso: '2027-01-28',
      mandante: 'cru',
      visitante: 'cam',
      data: 'Qui, 28/01/2027 • 20:00',
      estadio: 'Mineirão',
      ehJogoDificil: true,
      bonusExtra: 3,
      golsMandanteReal: null,
      golsVisitanteReal: null,
      finalizado: false
    },
    {
      id: 'a4',
      rodada: 1,
      dataIso: '2027-01-28',
      mandante: 'bah',
      visitante: 'vit',
      data: 'Qui, 28/01/2027 • 21:30',
      estadio: 'Casa de Apostas Arena Fonte Nova',
      ehJogoDificil: true,
      bonusExtra: 3,
      golsMandanteReal: null,
      golsVisitanteReal: null,
      finalizado: false
    },
    {
      id: 'a5',
      rodada: 2,
      dataIso: '2027-02-03',
      mandante: 'gre',
      visitante: 'flu',
      data: 'Qua, 03/02/2027 • 19:30',
      estadio: 'Arena do Grêmio',
      ehJogoDificil: false,
      bonusExtra: 3,
      golsMandanteReal: null,
      golsVisitanteReal: null,
      finalizado: false
    },
    {
      id: 'a6',
      rodada: 2,
      dataIso: '2027-02-03',
      mandante: 'san',
      visitante: 'vas',
      data: 'Qua, 03/02/2027 • 21:30',
      estadio: 'Vila Belmiro',
      ehJogoDificil: false,
      bonusExtra: 3,
      golsMandanteReal: null,
      golsVisitanteReal: null,
      finalizado: false
    }
  ],
  B: [
    {
      id: 'b1',
      rodada: 1,
      dataIso: '2027-03-20',
      mandante: 'spt',
      visitante: 'sta',
      data: 'Sáb, 20/03/2027 • 16:00',
      estadio: 'Ilha do Retiro',
      ehJogoDificil: true,
      bonusExtra: 3,
      golsMandanteReal: 2,
      golsVisitanteReal: 1,
      finalizado: true
    },
    {
      id: 'b2',
      rodada: 1,
      dataIso: '2027-03-20',
      mandante: 'int',
      visitante: 'bot',
      data: 'Sáb, 20/03/2027 • 18:30',
      estadio: 'Beira-Rio',
      ehJogoDificil: true,
      bonusExtra: 3,
      golsMandanteReal: null,
      golsVisitanteReal: null,
      finalizado: false
    },
    {
      id: 'b3',
      rodada: 1,
      dataIso: '2027-03-21',
      mandante: 'goi',
      visitante: 'acg',
      data: 'Dom, 21/03/2027 • 16:00',
      estadio: 'Serrinha',
      ehJogoDificil: true,
      bonusExtra: 3,
      golsMandanteReal: null,
      golsVisitanteReal: null,
      finalizado: false
    },
    {
      id: 'b4',
      rodada: 1,
      dataIso: '2027-03-21',
      mandante: 'cea',
      visitante: 'nau',
      data: 'Dom, 21/03/2027 • 18:30',
      estadio: 'Arena Castelão',
      ehJogoDificil: false,
      bonusExtra: 3,
      golsMandanteReal: null,
      golsVisitanteReal: null,
      finalizado: false
    }
  ]
};

// ============================================================================
// COMPETIDORES PRÉ-POPULADOS E SIMULAÇÕES INICIAIS 2027
// ============================================================================
const COMPETIDORES_INICIAIS = [
  { id: 'comp_1', nome: 'Jonathan', apelido: 'Jhow', celular: '(81) 99999-0001', fotoUrl: '', corAvatar: 'from-emerald-500 to-teal-700' },
  { id: 'comp_2', nome: 'Carlos', apelido: 'Carlão', celular: '(81) 99999-0002', fotoUrl: '', corAvatar: 'from-amber-500 to-orange-700' },
  { id: 'comp_3', nome: 'Mariana', apelido: 'Mari', celular: '(81) 99999-0003', fotoUrl: '', corAvatar: 'from-purple-500 to-indigo-700' },
  { id: 'comp_4', nome: 'Lucas', apelido: 'Lukinha', celular: '(81) 99999-0004', fotoUrl: '', corAvatar: 'from-sky-500 to-blue-700' }
];

const REGRAS_INICIAIS = {
  partidas: {
    placarExato: 11,
    casadinha: 7,
    placarCerto: 6,
    golCerto: 1,
    pontuacaoExtra: 3
  },
  surpresas: {
    A: {
      acertoAlvo: 10,
      acertoAleatorio: 5,
      artilheiro: 10,
      turnoEncerrado: false,
      bloqueado: false
    },
    B: {
      acertoAlvo: 10,
      acertoAleatorio: 5,
      artilheiro: 10,
      turnoEncerrado: false,
      bloqueado: false
    }
  }
};

const PALPITES_PARTIDAS_INICIAIS = {};

const SURPRESAS_INICIAIS = {
  comp_1: {
    A: {
      primeiro: 'fla',
      segundo: 'pal',
      terceiro: 'cru',
      quarto: 'cam',
      rebaixados: ['vit', 'vil', 'nov', 'mir'],
      artilheiroNome: 'Pedro',
      artilheiroClube: 'fla'
    },
    B: {
      primeiro: 'spt',
      segundo: 'int',
      terceiro: 'bot',
      quarto: 'goi',
      rebaixados: ['ath', 'inl', 'sbe', 'fer'],
      artilheiroNome: 'Gustavo Coutinho',
      artilheiroClube: 'spt'
    }
  }
};

const GABARITO_OFICIAL_INICIAL = {
  A: {
    primeiro: '',
    segundo: '',
    terceiro: '',
    quarto: '',
    rebaixados: ['', '', '', ''],
    artilheiroNome: ''
  },
  B: {
    primeiro: '',
    segundo: '',
    terceiro: '',
    quarto: '',
    rebaixados: ['', '', '', ''],
    artilheiroNome: ''
  }
};

function ehPlacarPreenchido(palpite) {
  if (!palpite) return false;
  return (
    palpite.mandante !== '' &&
    palpite.mandante !== null &&
    palpite.mandante !== undefined &&
    palpite.visitante !== '' &&
    palpite.visitante !== null &&
    palpite.visitante !== undefined
  );
}

const BrasaoOficial10Anos = ({
  className = 'w-72 h-72',
  rounded = 'rounded-2xl',
  comEfeito3D = false
}) => {
  const [imgIndex, setImgIndex] = useState(0);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, hovered: false });
  const fontes = [
    '/Bolão dos Amigos 2027_5.jpeg',
    '/Bolão dos Amigos 2027_3.jpeg',
    '/brasao-bolao-2027.jpeg',
    '/Bolão dos Amigos 2027_2.jpeg'
  ];

  const handlePointerMove = (e) => {
    if (!comEfeito3D) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const xPct = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const yPct = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    setTilt({
      rotateX: (0.5 - yPct) * 18,
      rotateY: (xPct - 0.5) * 22,
      glareX: xPct * 100,
      glareY: yPct * 100,
      hovered: true
    });
  };

  const handlePointerLeave = () => {
    if (!comEfeito3D) return;
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, hovered: false });
  };

  const renderEscudoConteudo = () => {
    if (imgIndex < fontes.length) {
      return (
        <img
          src={fontes[imgIndex]}
          alt="Bolão do Brasileirão - Edição Especial 10 Anos"
          onError={() => setImgIndex((prev) => prev + 1)}
          className="w-full h-full object-contain select-none"
        />
      );
    }

    return (
      <svg viewBox="0 0 320 320" className="w-full h-full drop-shadow-2xl">
        <defs>
          <linearGradient id="goldRim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="50%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#FEF08A" />
          </linearGradient>
          <linearGradient id="greenHalf" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#16A34A" />
            <stop offset="100%" stopColor="#14532D" />
          </linearGradient>
          <linearGradient id="yellowHalf" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FACC15" />
            <stop offset="100%" stopColor="#CA8A04" />
          </linearGradient>
        </defs>

        <circle cx="160" cy="145" r="118" fill="#0B131E" stroke="url(#goldRim)" strokeWidth="7" />
        <path d="M 160 33 A 112 112 0 0 0 160 257 Z" fill="url(#greenHalf)" />
        <path d="M 160 33 A 112 112 0 0 1 160 257 Z" fill="url(#yellowHalf)" />
        <circle cx="160" cy="145" r="95" fill="none" stroke="url(#goldRim)" strokeWidth="4" />

        <rect x="115" y="75" width="90" height="106" rx="14" fill="#111827" stroke="url(#goldRim)" strokeWidth="4" />
        <rect x="122" y="82" width="38" height="58" rx="6" fill="#FACC15" />
        <rect x="160" y="82" width="38" height="58" rx="6" fill="#16A34A" />
        <circle cx="160" cy="103" r="8" fill="#E5E7EB" />
        <path d="M145 132 L160 112 L177 124 M160 112 L152 136" stroke="#E5E7EB" strokeWidth="5" strokeLinecap="round" fill="none" />
        <text x="160" y="154" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">BOLÃO DO</text>
        <text x="160" y="166" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="900">BRASILEIRÃO</text>
        <text x="160" y="176" textAnchor="middle" fill="#FDE047" fontSize="7" fontWeight="800">DESDE 2017</text>

        <path d="M24 185 L296 185 L286 248 L160 272 L34 248 Z" fill="#15803D" stroke="url(#goldRim)" strokeWidth="5" strokeLinejoin="round" />
        <text x="160" y="207" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">BOLÃO DO</text>
        <text x="160" y="238" textAnchor="middle" fill="#F8FAFC" fontSize="30" fontWeight="900">BRASILEIRÃO</text>

        <rect x="55" y="246" width="210" height="24" rx="6" fill="#EAB308" stroke="#78350F" strokeWidth="2.5" />
        <text x="160" y="262" textAnchor="middle" fill="#111827" fontSize="11" fontWeight="900">
          — EDIÇÃO ESPECIAL 10 ANOS —
        </text>
        <circle cx="160" cy="288" r="20" fill="#FFFFFF" stroke="url(#goldRim)" strokeWidth="3.5" />
        <polygon points="160,278 168,284 165,294 155,294 152,284" fill="#111827" />
      </svg>
    );
  };

  if (!comEfeito3D) {
    return (
      <div className={`${className} ${rounded} flex items-center justify-center select-none`}>
        {renderEscudoConteudo()}
      </div>
    );
  }

  return (
    <div
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      onTouchMove={handlePointerMove}
      onTouchEnd={handlePointerLeave}
      style={{ perspective: '1000px' }}
      className="relative flex items-center justify-center select-none cursor-pointer"
    >
      <style>{`
        @keyframes brasaoFloat3D {
          0%, 100% {
            transform: rotateY(-7deg) rotateX(4deg) scale(1);
            filter: drop-shadow(0 0 22px rgba(250, 204, 21, 0.35)) drop-shadow(0 0 42px rgba(16, 185, 129, 0.25));
          }
          50% {
            transform: rotateY(7deg) rotateX(-4deg) scale(1.03);
            filter: drop-shadow(0 0 34px rgba(250, 204, 21, 0.65)) drop-shadow(0 0 60px rgba(16, 185, 129, 0.45));
          }
        }
        @keyframes brasaoSweepShine {
          0% { transform: translateX(-140%) skewX(-22deg); opacity: 0; }
          25% { opacity: 0.75; }
          55% { transform: translateX(160%) skewX(-22deg); opacity: 0; }
          100% { transform: translateX(160%) skewX(-22deg); opacity: 0; }
        }
      `}</style>

      {/* Halo luminoso verde e dourado com textura pontilhada */}
      <div
        className="pointer-events-none absolute -inset-6 rounded-full opacity-80 blur-2xl transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle at 35% 35%, rgba(34,197,94,0.45), rgba(234,179,8,0.35) 55%, transparent 75%)'
        }}
      />
      <div
        className="pointer-events-none absolute -inset-4 rounded-3xl opacity-35"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.55) 1px, transparent 1px)',
          backgroundSize: '7px 7px',
          maskImage: 'radial-gradient(circle, black 45%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(circle, black 45%, transparent 75%)'
        }}
      />

      {/* Container 3D do Brasão */}
      <div
        style={{
          transform: tilt.hovered
            ? `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(1.04)`
            : undefined,
          animation: tilt.hovered ? 'none' : 'brasaoFloat3D 5.5s ease-in-out infinite',
          transition: tilt.hovered ? 'transform 120ms ease-out' : 'transform 450ms ease-out',
          transformStyle: 'preserve-3d'
        }}
        className={`${className} ${rounded} relative overflow-hidden bg-black flex items-center justify-center shadow-[0_20px_60px_rgba(0,0,0,0.9)]`}
      >
        {renderEscudoConteudo()}

        {/* Reflexo dinâmico ao passar o mouse/dedo */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300 mix-blend-screen"
          style={{
            opacity: tilt.hovered ? 0.55 : 0.25,
            background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.85), rgba(250,204,21,0.25) 35%, transparent 68%)`
          }}
        />

        {/* Feixe de brilho metálico periódico */}
        <div
          className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/45 to-transparent mix-blend-overlay"
          style={{ animation: 'brasaoSweepShine 4.5s ease-in-out infinite' }}
        />
      </div>
    </div>
  );
};

function calcularTabelaClassificacao(clubes, listaPartidas, modo, palpitesDoComp) {
  const stats = {};
  clubes.forEach((c) => {
    stats[c.id] = {
      clube: c,
      pontos: 0,
      jogos: 0,
      vitorias: 0,
      empates: 0,
      derrotas: 0,
      golsPro: 0,
      golsContra: 0,
      saldoGols: 0,
      aproveitamento: 0
    };
  });

  (listaPartidas || []).forEach((p) => {
    let gm = null;
    let gv = null;

    if (p.finalizado && p.golsMandanteReal !== null && p.golsVisitanteReal !== null) {
      gm = Number(p.golsMandanteReal);
      gv = Number(p.golsVisitanteReal);
    } else if (modo === 'SIMULADA' && ehPlacarPreenchido(palpitesDoComp?.[p.id])) {
      gm = Number(palpitesDoComp[p.id].mandante);
      gv = Number(palpitesDoComp[p.id].visitante);
    }

    if (gm === null || gv === null || !stats[p.mandante] || !stats[p.visitante]) return;

    const mand = stats[p.mandante];
    const visit = stats[p.visitante];

    mand.jogos += 1;
    visit.jogos += 1;
    mand.golsPro += gm;
    mand.golsContra += gv;
    visit.golsPro += gv;
    visit.golsContra += gm;

    if (gm > gv) {
      mand.pontos += 3;
      mand.vitorias += 1;
      visit.derrotas += 1;
    } else if (gm < gv) {
      visit.pontos += 3;
      visit.vitorias += 1;
      mand.derrotas += 1;
    } else {
      mand.pontos += 1;
      visit.pontos += 1;
      mand.empates += 1;
      visit.empates += 1;
    }
  });

  return Object.values(stats)
    .map((row) => {
      const saldoGols = row.golsPro - row.golsContra;
      const aproveitamento = row.jogos > 0 ? Math.round((row.pontos / (row.jogos * 3)) * 100) : 0;
      return { ...row, saldoGols, aproveitamento };
    })
    .sort((a, b) => {
      if (b.pontos !== a.pontos) return b.pontos - a.pontos;
      if (b.vitorias !== a.vitorias) return b.vitorias - a.vitorias;
      if (b.saldoGols !== a.saldoGols) return b.saldoGols - a.saldoGols;
      if (b.golsPro !== a.golsPro) return b.golsPro - a.golsPro;
      return a.clube.nome.localeCompare(b.clube.nome);
    });
}

// ============================================================================
// COMPONENTE DE ESCUDO VETORIAL SVG AUTÊNTICO (40 CLUBES DO BRASILEIRÃO 2027)
// ============================================================================
const ClubCrest = ({ club, size = 'md' }) => {
  if (!club) {
    return (
      <div className="w-11 h-11 rounded-full bg-slate-800/90 border border-dashed border-slate-600 flex items-center justify-center text-slate-500 shrink-0">
        <Shield className="w-5 h-5 opacity-50" />
      </div>
    );
  }

  const dims = {
    sm: 'w-9 h-9',
    md: 'w-12 h-12',
    lg: 'w-14 h-14'
  }[size] || 'w-12 h-12';

  const clipId = `crest-clip-${club.id}-${size}`;

  const renderPadraoInterno = () => {
    switch (club.id) {
      case 'fla':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#111111" />
            <rect x="0" y="16" width="100" height="16" fill="#C8102E" />
            <rect x="0" y="48" width="100" height="16" fill="#C8102E" />
            <rect x="0" y="80" width="100" height="20" fill="#C8102E" />
            <rect x="0" y="0" width="46" height="46" fill="#C8102E" />
            <path d="M16 14 H30 M23 10 V36 M17 24 H29" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          </>
        );
      case 'pal':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#006437" />
            <circle cx="50" cy="50" r="32" fill="#FFFFFF" />
            <circle cx="50" cy="50" r="26" fill="#006437" />
            <path d="M38 62 V38 H54 C60 38 60 50 54 50 H38" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <polygon points="50,12 52,17 57,17 53,20 54,25 50,22 46,25 47,20 43,17 48,17" fill="#FFD100" />
          </>
        );
      case 'cor':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#111111" />
            <circle cx="50" cy="50" r="34" fill="#FFFFFF" stroke="#E4002B" strokeWidth="4" />
            <line x1="28" y1="28" x2="72" y2="72" stroke="#E4002B" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="72" y1="28" x2="28" y2="72" stroke="#E4002B" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M50 30 V68 M38 58 C38 68 62 68 62 58 M42 40 H58" fill="none" stroke="#111111" strokeWidth="4.5" strokeLinecap="round" />
          </>
        );
      case 'sao':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#FFFFFF" />
            <rect x="6" y="8" width="88" height="24" fill="#E4002B" />
            <polygon points="12,38 47,38 47,86" fill="#E4002B" />
            <polygon points="53,38 88,38 53,86" fill="#111111" />
            <polygon points="34,4 36,9 41,9 37,12 38,17 34,14 30,17 31,12 27,9 32,9" fill="#FFD100" />
            <polygon points="66,4 68,9 73,9 69,12 70,17 66,14 62,17 63,12 59,9 64,9" fill="#FFD100" />
          </>
        );
      case 'san':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#FFFFFF" />
            <rect x="44" y="34" width="13" height="66" fill="#111111" />
            <rect x="68" y="34" width="13" height="66" fill="#111111" />
            <rect x="20" y="34" width="13" height="66" fill="#111111" />
            <rect x="0" y="0" width="100" height="34" fill="#FFFFFF" />
            <line x1="0" y1="34" x2="100" y2="34" stroke="#111111" strokeWidth="4" />
            <circle cx="24" cy="18" r="10" fill="none" stroke="#111111" strokeWidth="3" />
            <polygon points="40,8 45,14 50,6 55,14 60,8 58,18 42,18" fill="#FFD100" />
          </>
        );
      case 'vas':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#111111" />
            <polygon points="0,78 78,0 100,0 100,22 22,100 0,100" fill="#FFFFFF" />
            <path d="M50 32 L56 44 L68 50 L56 56 L50 68 L44 56 L32 50 L44 44 Z" fill="#E4002B" />
          </>
        );
      case 'cru':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#003399" />
            <circle cx="50" cy="50" r="34" fill="none" stroke="#FFFFFF" strokeWidth="3.5" />
            <circle cx="50" cy="28" r="4" fill="#FFFFFF" />
            <circle cx="50" cy="72" r="4" fill="#FFFFFF" />
            <circle cx="32" cy="48" r="4" fill="#FFFFFF" />
            <circle cx="68" cy="48" r="4" fill="#FFFFFF" />
            <circle cx="58" cy="56" r="3" fill="#FFFFFF" />
          </>
        );
      case 'cam':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#FFFFFF" />
            <rect x="12" y="34" width="14" height="66" fill="#111111" />
            <rect x="43" y="34" width="14" height="66" fill="#111111" />
            <rect x="74" y="34" width="14" height="66" fill="#111111" />
            <rect x="0" y="0" width="100" height="36" fill="#111111" />
            <polygon points="50,6 53,14 62,14 55,19 57,27 50,22 43,27 45,19 38,14 47,14" fill="#FFD100" />
          </>
        );
      case 'gre':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#0D80BF" />
            <rect x="26" y="0" width="48" height="100" fill="#FFFFFF" />
            <rect x="33" y="0" width="34" height="100" fill="#111111" />
            <rect x="0" y="42" width="100" height="16" fill="#FFFFFF" />
            <line x1="0" y1="42" x2="100" y2="42" stroke="#111111" strokeWidth="2.5" />
            <line x1="0" y1="58" x2="100" y2="58" stroke="#111111" strokeWidth="2.5" />
          </>
        );
      case 'flu':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#7F1734" />
            <rect x="25" y="0" width="10" height="100" fill="#FFFFFF" />
            <rect x="35" y="0" width="30" height="100" fill="#006633" />
            <rect x="65" y="0" width="10" height="100" fill="#FFFFFF" />
            <circle cx="50" cy="48" r="18" fill="none" stroke="#FFFFFF" strokeWidth="3" />
          </>
        );
      case 'bah':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#0057B8" />
            <circle cx="50" cy="52" r="33" fill="#FFFFFF" stroke="#E4002B" strokeWidth="5" />
            <rect x="24" y="34" width="26" height="20" fill="#0057B8" />
            <rect x="24" y="56" width="52" height="12" fill="#E4002B" />
            <polygon points="50,8 53,14 60,14 54,18 56,24 50,20 44,24 46,18 40,14 47,14" fill="#FFD100" />
          </>
        );
      case 'for':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#FFFFFF" />
            <rect x="0" y="0" width="100" height="32" fill="#1D4ED8" />
            <polygon points="10,36 47,36 47,88" fill="#DC2626" />
            <polygon points="53,36 90,36 53,88" fill="#1D4ED8" />
            <polygon points="50,6 53,13 60,13 54,17 56,24 50,20 44,24 46,17 40,13 47,13" fill="#FFD100" />
          </>
        );
      case 'cap':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#111111" />
            <polygon points="15,85 45,15 58,15 28,85" fill="#CE181E" />
            <polygon points="36,85 66,15 79,15 49,85" fill="#CE181E" />
            <polygon points="57,85 87,15 98,15 68,85" fill="#CE181E" />
          </>
        );
      case 'cfc':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#006341" />
            <circle cx="50" cy="52" r="34" fill="#FFFFFF" stroke="#006341" strokeWidth="4" />
            <rect x="16" y="42" width="68" height="20" fill="#006341" />
            <polygon points="50,6 53,12 60,12 54,16 56,22 50,18 44,22 46,16 40,12 47,12" fill="#FFD100" />
          </>
        );
      case 'rbb':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#FFFFFF" />
            <rect x="0" y="0" width="100" height="28" fill="#D4002A" />
            <circle cx="50" cy="58" r="14" fill="#FFD100" />
            <polygon points="22,58 46,48 44,64" fill="#D4002A" />
            <polygon points="78,58 54,48 56,64" fill="#D4002A" />
          </>
        );
      case 'bot':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#111111" />
            <polygon
              points="50,24 57,43 77,43 61,55 67,74 50,62 33,74 39,55 23,43 43,43"
              fill="#FFFFFF"
            />
          </>
        );
      case 'int':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#E4002B" />
            <circle cx="50" cy="50" r="34" fill="#FFFFFF" />
            <circle cx="50" cy="50" r="28" fill="#E4002B" />
            <path d="M50 26 V74 M38 36 C38 28 62 28 62 38 C62 48 38 50 38 60 C38 70 62 70 62 62" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
          </>
        );
      case 'spt':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#111111" />
            <rect x="0" y="14" width="100" height="18" fill="#D4002A" />
            <rect x="0" y="50" width="100" height="18" fill="#D4002A" />
            <rect x="0" y="84" width="100" height="16" fill="#D4002A" />
            <circle cx="50" cy="50" r="20" fill="#FFD100" stroke="#111111" strokeWidth="3" />
            <circle cx="50" cy="50" r="10" fill="#D4002A" />
          </>
        );
      case 'sta':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#111111" />
            <rect x="0" y="0" width="100" height="32" fill="#D4002A" />
            <rect x="0" y="32" width="100" height="12" fill="#FFFFFF" />
            <rect x="0" y="64" width="100" height="12" fill="#FFFFFF" />
            <rect x="0" y="76" width="100" height="24" fill="#D4002A" />
          </>
        );
      case 'nau':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#FFFFFF" />
            <rect x="10" y="0" width="16" height="100" fill="#D4002A" />
            <rect x="42" y="0" width="16" height="100" fill="#D4002A" />
            <rect x="74" y="0" width="16" height="100" fill="#D4002A" />
            <circle cx="50" cy="48" r="20" fill="#FFFFFF" stroke="#D4002A" strokeWidth="4" />
          </>
        );
      case 'cea':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#111111" />
            <rect x="20" y="28" width="14" height="72" fill="#FFFFFF" />
            <rect x="43" y="28" width="14" height="72" fill="#FFFFFF" />
            <rect x="66" y="28" width="14" height="72" fill="#FFFFFF" />
            <polygon points="50,6 53,13 60,13 54,17 56,24 50,20 44,24 46,17 40,13 47,13" fill="#FFD100" />
          </>
        );
      case 'goi':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#006633" />
            <circle cx="50" cy="50" r="32" fill="#FFFFFF" />
            <circle cx="50" cy="50" r="26" fill="#006633" />
            <path d="M60 40 C52 34 38 38 38 50 C38 62 52 66 60 60 V50 H50" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
          </>
        );
      case 'vil':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#E4002B" />
            <circle cx="50" cy="50" r="32" fill="#FFFFFF" />
            <polyline points="36,38 50,66 64,38" fill="none" stroke="#E4002B" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </>
        );
      case 'juv':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#FFFFFF" />
            <rect x="12" y="0" width="16" height="100" fill="#00843D" />
            <rect x="42" y="0" width="16" height="100" fill="#00843D" />
            <rect x="72" y="0" width="16" height="100" fill="#00843D" />
            <circle cx="50" cy="50" r="22" fill="#FFFFFF" stroke="#00843D" strokeWidth="4" />
          </>
        );
      case 'mir':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#FFD100" />
            <rect x="0" y="38" width="100" height="24" fill="#007A33" />
            <circle cx="50" cy="50" r="18" fill="#FFD100" stroke="#007A33" strokeWidth="4" />
          </>
        );
      case 'nov':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#FFD100" />
            <rect x="0" y="18" width="100" height="16" fill="#111111" />
            <rect x="0" y="50" width="100" height="16" fill="#111111" />
            <rect x="0" y="80" width="100" height="20" fill="#111111" />
          </>
        );
      case 'vit':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#111111" />
            <rect x="0" y="0" width="100" height="22" fill="#E4002B" />
            <rect x="0" y="42" width="100" height="20" fill="#E4002B" />
            <rect x="0" y="80" width="100" height="20" fill="#E4002B" />
          </>
        );
      case 'cri':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#FFD100" />
            <rect x="0" y="36" width="100" height="14" fill="#FFFFFF" />
            <rect x="0" y="50" width="100" height="50" fill="#111111" />
          </>
        );
      case 'cui':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#007A33" />
            <polygon points="0,75 75,0 100,0 100,25 25,100 0,100" fill="#FFD100" />
          </>
        );
      case 'cha':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#007A33" />
            <circle cx="50" cy="52" r="30" fill="#FFFFFF" />
            <circle cx="50" cy="52" r="24" fill="#007A33" />
            <polygon points="50,8 53,14 60,14 54,18 56,24 50,20 44,24 46,18 40,14 47,14" fill="#FFFFFF" />
          </>
        );
      case 'rem':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#00205B" />
            <circle cx="50" cy="50" r="30" fill="none" stroke="#FFFFFF" strokeWidth="4" />
            <line x1="34" y1="34" x2="66" y2="66" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
            <line x1="66" y1="34" x2="34" y2="66" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          </>
        );
      case 'ope':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#111111" />
            <rect x="0" y="38" width="100" height="24" fill="#FFFFFF" />
            <circle cx="50" cy="50" r="15" fill="#111111" />
          </>
        );
      case 'fer':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#7F1D1D" />
            <polygon points="0,78 78,0 100,0 100,22 22,100 0,100" fill="#FFFFFF" />
          </>
        );
      case 'crb':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#D4002A" />
            <polygon points="0,22 22,0 100,78 100,100 78,100 0,22" fill="#FFFFFF" />
          </>
        );
      case 'acg':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#111111" />
            <rect x="0" y="16" width="100" height="16" fill="#D4002A" />
            <rect x="0" y="48" width="100" height="16" fill="#D4002A" />
            <rect x="0" y="80" width="100" height="20" fill="#D4002A" />
            <circle cx="50" cy="50" r="18" fill="#FFFFFF" />
          </>
        );
      case 'bfp':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#FFFFFF" />
            <rect x="0" y="0" width="100" height="32" fill="#D4002A" />
            <polygon points="10,36 47,36 47,88" fill="#111111" />
            <polygon points="53,36 90,36 53,88" fill="#D4002A" />
          </>
        );
      case 'mar':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#007A33" />
            <rect x="30" y="0" width="40" height="100" fill="#111111" />
            <rect x="36" y="0" width="28" height="100" fill="#FFFFFF" />
          </>
        );
      case 'sbe':
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#FFD100" />
            <polygon points="50,15 85,50 50,85 15,50" fill="#111111" />
            <circle cx="50" cy="50" r="14" fill="#FFD100" />
          </>
        );
      default:
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#FFFFFF" />
            <rect x="12" y="0" width="16" height="100" fill="#111111" />
            <rect x="42" y="0" width="16" height="100" fill="#111111" />
            <rect x="72" y="0" width="16" height="100" fill="#111111" />
            <circle cx="50" cy="50" r="20" fill="#111111" stroke="#FFFFFF" strokeWidth="3" />
          </>
        );
    }
  };

  return (
    <div className={`${dims} shrink-0 flex items-center justify-center drop-shadow-md select-none`} title={club.nome}>
      <svg viewBox="0 0 100 108" className="w-full h-full overflow-visible">
        <defs>
          <clipPath id={clipId}>
            <path d="M50 4 L92 16 V52 C92 78 72 95 50 104 C28 95 8 78 8 52 V16 L50 4 Z" />
          </clipPath>
        </defs>

        <g clipPath={`url(#${clipId})`}>{renderPadraoInterno()}</g>

        <path
          d="M50 4 L92 16 V52 C92 78 72 95 50 104 C28 95 8 78 8 52 V16 L50 4 Z"
          fill="none"
          stroke="rgba(255,255,255,0.85)"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

const EscudoComNome = ({ club, size = 'md', textClass = 'text-xs font-bold text-white' }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center gap-1 min-w-0">
      <ClubCrest club={club} size={size} />
      <span className={`${textClass} leading-tight line-clamp-2 max-w-[105px] sm:max-w-[130px]`}>
        {club ? club.nome : 'A definir'}
      </span>
    </div>
  );
};

// ============================================================================
// FUNÇÃO DE CÁLCULO DE PONTOS DE UMA PARTIDA (REGRAS OFICIAIS DO BOLÃO)
// ============================================================================
function calcularPontosPartida(partida, palpite, regrasPartidas) {
  if (!partida.finalizado || partida.golsMandanteReal === null || partida.golsVisitanteReal === null) {
    return { pontosBase: 0, pontosBonus: 0, total: 0, tipoAcerto: null };
  }
  if (!ehPlacarPreenchido(palpite)) {
    return { pontosBase: 0, pontosBonus: 0, total: 0, tipoAcerto: 'Sem palpite' };
  }

  const pm = Number(palpite.mandante);
  const pv = Number(palpite.visitante);
  const rm = Number(partida.golsMandanteReal);
  const rv = Number(partida.golsVisitanteReal);

  const saldoPalpite = pm - pv;
  const saldoReal = rm - rv;

  const resultadoPalpite = saldoPalpite > 0 ? 'M' : saldoPalpite < 0 ? 'V' : 'E';
  const resultadoReal = saldoReal > 0 ? 'M' : saldoReal < 0 ? 'V' : 'E';
  const acertouAlgumGol = pm === rm || pv === rv;

  let pontosBase = 0;
  let tipoAcerto = 'Errou';

  if (pm === rm && pv === rv) {
    pontosBase = Number(regrasPartidas.placarExato ?? 11);
    tipoAcerto = 'Placar Exato';
  } else if (resultadoPalpite === resultadoReal && acertouAlgumGol) {
    pontosBase = Number(regrasPartidas.casadinha ?? 7);
    tipoAcerto = 'Casadinha';
  } else if (resultadoPalpite === resultadoReal) {
    pontosBase = Number(regrasPartidas.placarCerto ?? 6);
    tipoAcerto = 'Placar Certo';
  } else if (acertouAlgumGol) {
    pontosBase = Number(regrasPartidas.golCerto ?? 1);
    tipoAcerto = 'Gol Certo';
  }

  const pontosBonus =
    pontosBase > 0 && partida.ehJogoDificil
      ? Number(partida.bonusExtra ?? regrasPartidas.pontuacaoExtra ?? 3)
      : 0;

  return {
    pontosBase,
    pontosBonus,
    total: pontosBase + pontosBonus,
    tipoAcerto
  };
}

// ============================================================================
// FUNÇÃO DE CÁLCULO DE PONTOS DAS APOSTAS SURPRESAS
// ============================================================================
function calcularPontosSurpresas(apostaComp, gabaritoDivisao, pesosDivisao, turnoEncerrado = false) {
  if (!apostaComp || !gabaritoDivisao || !pesosDivisao) {
    return { total: 0, totalBruto: 0, detalhes: [], aguardandoTurno: !turnoEncerrado };
  }

  const ptsAlvo = Number(pesosDivisao.acertoAlvo ?? 10);
  const ptsAleatorio = Number(pesosDivisao.acertoAleatorio ?? 5);
  const ptsArtilheiro = Number(pesosDivisao.artilheiro ?? 10);

  let totalBruto = 0;
  const detalhes = [];

  const g4Oficial = [
    gabaritoDivisao.primeiro,
    gabaritoDivisao.segundo,
    gabaritoDivisao.terceiro,
    gabaritoDivisao.quarto
  ];
  const g4OficialValidos = g4Oficial.filter(Boolean);
  const g4Aposta = [
    { pos: '1º Lugar', id: apostaComp.primeiro, oficial: gabaritoDivisao.primeiro },
    { pos: '2º Lugar', id: apostaComp.segundo, oficial: gabaritoDivisao.segundo },
    { pos: '3º Lugar', id: apostaComp.terceiro, oficial: gabaritoDivisao.terceiro },
    { pos: '4º Lugar', id: apostaComp.quarto, oficial: gabaritoDivisao.quarto }
  ];

  g4Aposta.forEach((item) => {
    if (!item.id) return;
    if (item.oficial && item.id === item.oficial) {
      totalBruto += ptsAlvo;
      detalhes.push({ label: `${item.pos} (No Alvo)`, pts: ptsAlvo });
    } else if (g4OficialValidos.includes(item.id)) {
      totalBruto += ptsAleatorio;
      detalhes.push({ label: `${item.pos} (Aleatório no G4)`, pts: ptsAleatorio });
    }
  });

  const z4Oficial = gabaritoDivisao.rebaixados || ['', '', '', ''];
  const z4OficialValidos = z4Oficial.filter(Boolean);
  const z4Aposta = apostaComp.rebaixados || ['', '', '', ''];

  z4Aposta.forEach((clubeId, idx) => {
    if (!clubeId) return;
    const posLabel = `${17 + idx}º (Z4)`;
    if (z4Oficial[idx] && z4Oficial[idx] === clubeId) {
      totalBruto += ptsAlvo;
      detalhes.push({ label: `${posLabel} (No Alvo)`, pts: ptsAlvo });
    } else if (z4OficialValidos.includes(clubeId)) {
      totalBruto += ptsAleatorio;
      detalhes.push({ label: `${posLabel} (Aleatório no Z4)`, pts: ptsAleatorio });
    }
  });

  const artilheiroReal = (gabaritoDivisao.artilheiroNome || '').trim().toLowerCase();
  const artilheiroAposta = (apostaComp.artilheiroNome || '').trim().toLowerCase();
  if (artilheiroReal && artilheiroAposta && artilheiroReal === artilheiroAposta) {
    totalBruto += ptsArtilheiro;
    detalhes.push({ label: 'Artilheiro (No Alvo)', pts: ptsArtilheiro });
  }

  const liberado = Boolean(turnoEncerrado || pesosDivisao.turnoEncerrado);

  return {
    total: liberado ? totalBruto : 0,
    totalBruto,
    detalhes,
    aguardandoTurno: !liberado
  };
}

// ============================================================================
// APLICAÇÃO PRINCIPAL
// ============================================================================
export default function App() {
  const loadInitialState = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Erro ao ler localStorage:', e);
    }
    return null;
  };

  const savedData = useMemo(() => loadInitialState(), []);

  const [divisao, setDivisao] = useState('A');
  const [abaAtiva, setAbaAtiva] = useState('partidas');
  const [competidores, setCompetidores] = useState(savedData?.competidores || COMPETIDORES_INICIAIS);
  const [competidorAtivoId, setCompetidorAtivoId] = useState(
    savedData?.competidorAtivoId || COMPETIDORES_INICIAIS[0].id
  );
  const [partidas, setPartidas] = useState(savedData?.partidas || PARTIDAS_INICIAIS);

  const [palpitesPartidas, setPalpitesPartidas] = useState(
    savedData?.palpitesPartidas || PALPITES_PARTIDAS_INICIAIS
  );
  const [apostasSurpresas, setApostasSurpresas] = useState(
    savedData?.apostasSurpresas || SURPRESAS_INICIAIS
  );

  const [draftPalpitesPartidas, setDraftPalpitesPartidas] = useState(
    savedData?.palpitesPartidas || PALPITES_PARTIDAS_INICIAIS
  );
  const [draftApostasSurpresas, setDraftApostasSurpresas] = useState(
    savedData?.apostasSurpresas || SURPRESAS_INICIAIS
  );

  const [hasUnsavedPartidas, setHasUnsavedPartidas] = useState(false);
  const [hasUnsavedSurpresas, setHasUnsavedSurpresas] = useState(false);

  const [regras, setRegras] = useState(savedData?.regras || REGRAS_INICIAIS);
  const [gabaritoOficial, setGabaritoOficial] = useState(
    savedData?.gabaritoOficial || GABARITO_OFICIAL_INICIAL
  );

  const [toast, setToast] = useState(null);
  const [modalNovoCompetidor, setModalNovoCompetidor] = useState(false);
  const [novoNome, setNovoNome] = useState('');
  const [novoApelido, setNovoApelido] = useState('');
  const [novoCelular, setNovoCelular] = useState('');
  const [novaFoto, setNovaFoto] = useState('');
  const [novaCor, setNovaCor] = useState('from-emerald-500 to-teal-700');

  const [modalNovaPartida, setModalNovaPartida] = useState(false);
  const [novaPartidaForm, setNovaPartidaForm] = useState({
    mandante: 'fla',
    visitante: 'pal',
    rodada: 1,
    dataIso: '2027-01-27',
    hora: '21:30',
    estadio: 'Maracanã',
    ehJogoDificil: false,
    bonusExtra: 3
  });

  const [competidorInspecionado, setCompetidorInspecionado] = useState(null);
  const [mesCalendario2027, setMesCalendario2027] = useState(0);
  const [dataSelecionadaCalendario, setDataSelecionadaCalendario] = useState('2027-01-27');
  const [filtroRodadaPartidas, setFiltroRodadaPartidas] = useState(1);
  const [blocoRodadasInicio, setBlocoRodadasInicio] = useState(1);
  const [filtroDataPartidas, setFiltroDataPartidas] = useState('');
  const [modoClassificacao] = useState('SIMULADA');

  const [mostrarAbertura, setMostrarAbertura] = useState(true);

  const ELENCOS_ARTILHEIROS_POR_CLUBE = useMemo(
    () => ({
      cap: ['Pablo', 'Mastriani', 'Julimar', 'Zapelli', 'Nikão', 'Canobbio'],
      cam: ['Hulk', 'Paulinho', 'Deyverson', 'Gustavo Scarpa', 'Eduardo Vargas', 'Alisson'],
      bah: ['Luciano Rodríguez', 'Everaldo', 'Thaciano', 'Cauly', 'Everton Ribeiro', 'Ademir'],
      cor: ['Yuri Alberto', 'Memphis Depay', 'Rodrigo Garro', 'Talles Magno', 'Romero', 'Pedro Raul'],
      cfc: ['Robson', 'Matheus Frizzo', 'Lucas Ronier', 'Leandro Damião', 'Alef Manga', 'Figueiredo'],
      cru: ['Kaio Jorge', 'Gabigol', 'Matheus Pereira', 'Dudu', 'Lautaro Díaz', 'Rafa Silva'],
      fla: ['Pedro', 'Arrascaeta', 'Bruno Henrique', 'Gerson', 'Luiz Araújo', 'Gonzalo Plata', 'Michael'],
      flu: ['Germán Cano', 'Kauã Elias', 'Jhon Arias', 'Ganso', 'Keno', 'Kevin Serna'],
      for: ['Juan Martín Lucero', 'Moisés', 'Breno Lopes', 'Marinho', 'Yago Pikachu', 'Pochettino'],
      gre: ['Martin Braithwaite', 'Diego Costa', 'Cristaldo', 'Soteldo', 'Monsalve', 'Aravena'],
      juv: ['Gilberto', 'Lucas Barbosa', 'Erick Farias', 'Nenê', 'Jean Carlos', 'Ronnie Carrillo'],
      mir: ['Dellatorre', 'Fernandinho', 'Chico Kim', 'Iury Castilho', 'Gabriel', 'Negueba'],
      nov: ['Rodolfo', 'Neto Pessoa', 'Waguininho', 'Lucca', 'Marlon', 'Fabrício Daniel'],
      pal: ['Vitor Roque', 'Estêvão', 'Flaco López', 'Raphael Veiga', 'Felipe Anderson', 'Rony', 'Maurício'],
      rbb: ['Eduardo Sasha', 'Helinho', 'Vitinho', 'Thiago Borbas', 'Lincoln', 'Jhon Jhon'],
      san: ['Neymar', 'Guilherme', 'Wendel Silva', 'Otero', 'Julio Furch', 'Willian Bigode'],
      sao: ['Jonathan Calleri', 'Lucas Moura', 'Luciano', 'Ferreirinha', 'André Silva', 'Wellington Rato'],
      vas: ['Pablo Vegetti', 'Philippe Coutinho', 'Payet', 'David', 'Adson', 'Rayan'],
      vil: ['Alesson', 'Henrique Almeida', 'Júnior Todinho', 'Emerson Urso', 'Juan Christian', 'Igor Henrique'],
      vit: ['Alerrandro', 'Matheuzinho', 'Osvaldo', 'Janderson', 'Carlos Eduardo', 'Everaldo'],
      ath: ['Jonathas', 'Neto Costa', 'Welinton Torrão', 'David Braga', 'Paul Villero', 'Robinho'],
      acg: ['Derek', 'Luiz Fernando', 'Emiliano Rodríguez', 'Shaylon', 'Alejo Cruz', 'Janderson'],
      bot: ['Igor Jesus', 'Savarino', 'Luiz Henrique', 'Tiquinho Soares', 'Almada', 'Junior Santos'],
      bfp: ['Alex Sandro', 'Alexandre Jesus', 'Douglas Baggio', 'Toró', 'Emerson Negueba', 'Bruno Marques'],
      cea: ['Aylon', 'Erick Pulga', 'Saulo Mineiro', 'Lucas Mugni', 'Facundo Barceló', 'Recalde'],
      cha: ['Mário Sérgio', 'Perotti', 'Giovanni Augusto', 'Marcinho', 'Thomás', 'Ítalo'],
      crb: ['Anselmo Ramon', 'Léo Pereira', 'Gegê', 'Labandeira', 'Mike', 'Getúlio'],
      cri: ['Yannick Bolasie', 'Arthur Caíke', 'Felipe Vizeu', 'Fellipe Mateus', 'Allano', 'Marquinhos Gabriel'],
      cui: ['Isidro Pitta', 'Clayson', 'Derik Lacerda', 'Max', 'Eliel', 'Jonathan Cafú'],
      fer: ['Carlão', 'Quirino', 'Juninho', 'Vitor Barreto', 'Vitor Prado', 'Thayllon'],
      goi: ['Paulo Baya', 'Thiago Galhardo', 'Welliton', 'Edu', 'Régis', 'Rildo'],
      inl: ['Rafael Silva', 'Albano', 'Quirino', 'Rhuan', 'Gustavo Bochecha', 'Kauê'],
      int: ['Rafael Borré', 'Enner Valencia', 'Alan Patrick', 'Wesley', 'Bruno Tabata', 'Ricardo Mathias'],
      mar: ['Moraes', 'Marlyson', 'Negueba', 'Robertinho', 'Rodrigo', 'Léo Ceará'],
      nau: ['Paulo Sérgio', 'Bruno Mezenga', 'Patrick Allan', 'Gustavo Maia', 'Thalissinho', 'Leandro Barcia'],
      ope: ['Daniel Lima', 'Ronaldo', 'Maxwell', 'Boschilia', 'Rodrigo Rodrigues', 'Vinícius Diniz'],
      rem: ['Ytalo', 'Ribamar', 'Pedro Vitor', 'Jaderson', 'Kelvin', 'Marco Antônio'],
      sta: ['Gilvan', 'Thiaguinho', 'Pedro Henrique', 'João Diogo', 'Matheus Melo', 'Lucas Siqueira'],
      sbe: ['Kayke', 'Silvinho', 'Lucas Tocantins', 'João Carlos', 'Vitinho', 'Arthur Henrique'],
      spt: ['Gustavo Coutinho', 'Zé Roberto', 'Lucas Lima', 'Chrystian Barletta', 'Fabricio Domínguez', 'Tití Ortiz']
    }),
    []
  );

  const encerrarAbertura = () => {
    setMostrarAbertura(false);
  };

  useEffect(() => {
    try {
      const payload = {
        competidores,
        competidorAtivoId,
        partidas,
        palpitesPartidas,
        apostasSurpresas,
        regras,
        gabaritoOficial
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {
      console.error('Erro ao salvar no localStorage:', e);
    }
  }, [competidores, competidorAtivoId, partidas, palpitesPartidas, apostasSurpresas, regras, gabaritoOficial]);

  const mostrarToast = (mensagem, tipo = 'sucesso') => {
    setToast({ mensagem, tipo });
    setTimeout(() => {
      setToast((prev) => (prev?.mensagem === mensagem ? null : prev));
    }, 3200);
  };

  const clubesAtuais = divisao === 'A' ? CLUBES_SERIE_A : CLUBES_SERIE_B;
  const mapaClubes = useMemo(() => {
    const map = {};
    [...CLUBES_SERIE_A, ...CLUBES_SERIE_B].forEach((c) => {
      map[c.id] = c;
    });
    return map;
  }, []);

  const competidorAtivo = useMemo(
    () => competidores.find((c) => c.id === competidorAtivoId) || competidores[0],
    [competidores, competidorAtivoId]
  );

  // ============================================================================
  // MANIPULAÇÃO DE PALPITES DE PARTIDAS (RASCUNHO, GRAVAR E LIMPAR)
  // ============================================================================
  const atualizarPalpitePlacar = (partidaId, lado, valor, isDirectInput = false) => {
    if (!competidorAtivo) return;
    setDraftPalpitesPartidas((prev) => {
      const compAtual = prev[competidorAtivo.id] || {};
      const jogoAtual = compAtual[partidaId] || { mandante: '', visitante: '' };

      let novoValor;
      if (isDirectInput) {
        novoValor = valor === '' ? '' : Math.max(0, Math.min(20, parseInt(valor, 10) || 0));
      } else {
        const atualNum = jogoAtual[lado] === '' || jogoAtual[lado] === undefined ? 0 : Number(jogoAtual[lado]);
        novoValor = Math.max(0, Math.min(20, atualNum + valor));
      }

      return {
        ...prev,
        [competidorAtivo.id]: {
          ...compAtual,
          [partidaId]: {
            ...jogoAtual,
            [lado]: novoValor
          }
        }
      };
    });
    setHasUnsavedPartidas(true);
  };

  const handleGravarPalpitesPartidas = () => {
    setPalpitesPartidas(draftPalpitesPartidas);
    setHasUnsavedPartidas(false);
    mostrarToast(`Palpites de ${competidorAtivo?.apelido} gravados com sucesso!`);
  };

  const handleLimparApostasRodada = () => {
    if (!competidorAtivo) return;
    const idsVisiveis = new Set(partidasFiltradas.map((p) => p.id));
    setDraftPalpitesPartidas((prev) => {
      const compAtual = { ...(prev[competidorAtivo.id] || {}) };
      idsVisiveis.forEach((id) => {
        delete compAtual[id];
      });
      return {
        ...prev,
        [competidorAtivo.id]: compAtual
      };
    });
    setHasUnsavedPartidas(true);
    mostrarToast('Placares da rodada limpos! Clique em Gravar Palpite para confirmar.');
  };

  // ============================================================================
  // MANIPULAÇÃO DE APOSTAS SURPRESAS (RASCUNHO E GRAVAR)
  // ============================================================================
  const apostaSurpresaAtual = useMemo(() => {
    return (
      draftApostasSurpresas?.[competidorAtivo?.id]?.[divisao] || {
        primeiro: '',
        segundo: '',
        terceiro: '',
        quarto: '',
        rebaixados: ['', '', '', ''],
        artilheiroNome: '',
        artilheiroClube: ''
      }
    );
  }, [draftApostasSurpresas, competidorAtivo, divisao]);

  const clubesSelecionadosSurpresa = useMemo(() => {
    const lista = [
      apostaSurpresaAtual.primeiro,
      apostaSurpresaAtual.segundo,
      apostaSurpresaAtual.terceiro,
      apostaSurpresaAtual.quarto,
      ...(apostaSurpresaAtual.rebaixados || [])
    ].filter(Boolean);

    const vistos = new Set();
    const duplicados = new Set();
    lista.forEach((id) => {
      if (vistos.has(id)) duplicados.add(id);
      vistos.add(id);
    });

    return {
      todos: vistos,
      duplicados: Array.from(duplicados)
    };
  }, [apostaSurpresaAtual]);

  const atualizarApostaSurpresa = (campo, valor, indiceRebaixado = null) => {
    if (!competidorAtivo) return;
    setDraftApostasSurpresas((prev) => {
      const compAtual = prev[competidorAtivo.id] || {};
      const divAtual = compAtual[divisao] || {
        primeiro: '',
        segundo: '',
        terceiro: '',
        quarto: '',
        rebaixados: ['', '', '', ''],
        artilheiroNome: '',
        artilheiroClube: ''
      };

      let novaDiv = { ...divAtual };
      if (campo === 'rebaixados' && indiceRebaixado !== null) {
        const novosReb = [...(divAtual.rebaixados || ['', '', '', ''])];
        novosReb[indiceRebaixado] = valor;
        novaDiv.rebaixados = novosReb;
      } else {
        novaDiv[campo] = valor;
      }

      return {
        ...prev,
        [competidorAtivo.id]: {
          ...compAtual,
          [divisao]: novaDiv
        }
      };
    });
    setHasUnsavedSurpresas(true);
  };

  const handleGravarApostasSurpresas = () => {
    setApostasSurpresas(draftApostasSurpresas);
    setHasUnsavedSurpresas(false);
    mostrarToast(`Apostas Surpresas de ${competidorAtivo?.apelido} gravadas!`);
  };

  // ============================================================================
  // MANIPULAÇÃO ADMINISTRATIVA DE PARTIDAS (PLACARES REAIS, EXTRA E NOVOS JOGOS)
  // ============================================================================
  const alternarJogoDificil = (div, partidaId) => {
    setPartidas((prev) => ({
      ...prev,
      [div]: (prev[div] || []).map((p) =>
        p.id === partidaId ? { ...p, ehJogoDificil: !p.ehJogoDificil } : p
      )
    }));
  };

  const atualizarPlacarReal = (div, partidaId, campo, valorStr) => {
    const val = valorStr === '' ? null : Math.max(0, parseInt(valorStr, 10) || 0);
    setPartidas((prev) => ({
      ...prev,
      [div]: (prev[div] || []).map((p) => {
        if (p.id !== partidaId) return p;
        const atualizado = { ...p, [campo]: val };
        atualizado.finalizado =
          atualizado.golsMandanteReal !== null && atualizado.golsVisitanteReal !== null;
        return atualizado;
      })
    }));
  };

  const atualizarBonusPartida = (div, partidaId, valorStr) => {
    const val = Math.max(1, parseInt(valorStr, 10) || 3);
    setPartidas((prev) => ({
      ...prev,
      [div]: (prev[div] || []).map((p) =>
        p.id === partidaId ? { ...p, bonusExtra: val } : p
      )
    }));
  };

  const handleAdicionarPartida = (e) => {
    e.preventDefault();
    if (novaPartidaForm.mandante === novaPartidaForm.visitante) {
      mostrarToast('Mandante e visitante devem ser clubes diferentes!', 'erro');
      return;
    }
    const [ano, mes, dia] = novaPartidaForm.dataIso.split('-');
    const novaPartida = {
      id: `custom_${Date.now()}`,
      rodada: Number(novaPartidaForm.rodada) || 1,
      dataIso: novaPartidaForm.dataIso,
      mandante: novaPartidaForm.mandante,
      visitante: novaPartidaForm.visitante,
      data: `${dia}/${mes}/${ano} • ${novaPartidaForm.hora}`,
      estadio: novaPartidaForm.estadio || 'Estádio Oficial',
      ehJogoDificil: Boolean(novaPartidaForm.ehJogoDificil),
      bonusExtra: Number(novaPartidaForm.bonusExtra) || 3,
      golsMandanteReal: null,
      golsVisitanteReal: null,
      finalizado: false
    };

    setPartidas((prev) => ({
      ...prev,
      [divisao]: [...(prev[divisao] || []), novaPartida]
    }));
    setModalNovaPartida(false);
    mostrarToast('Jogo incluído com sucesso na tabela!');
  };

  // ============================================================================
  // CÁLCULO CONSOLIDADO DO RANKING GERAL COM CRITÉRIOS OFICIAIS DE DESEMPATE
  // ============================================================================
  const rankingCalculado = useMemo(() => {
    const listaPartidas = partidas[divisao] || [];
    const jogos19Turno = listaPartidas.filter((p) => Number(p.rodada) === 19);
    const turnoAutomaticoEncerrado =
      jogos19Turno.length > 0 && jogos19Turno.every((p) => p.finalizado);
    const turnoEncerrado = Boolean(
      regras.surpresas[divisao]?.turnoEncerrado || turnoAutomaticoEncerrado
    );

    const ordenados = competidores
      .map((comp) => {
        let ptsJogosBase = 0;
        let ptsBonusDificeis = 0;
        let acertosExatos = 0;
        let acertosCasadinha = 0;
        let acertosPlacarCerto = 0;
        let acertosGolCerto = 0;

        const palpitesComp = palpitesPartidas[comp.id] || {};

        listaPartidas.forEach((p) => {
          const res = calcularPontosPartida(p, palpitesComp[p.id], regras.partidas);
          ptsJogosBase += res.pontosBase;
          ptsBonusDificeis += res.pontosBonus;
          if (res.tipoAcerto === 'Placar Exato') acertosExatos += 1;
          else if (res.tipoAcerto === 'Casadinha') acertosCasadinha += 1;
          else if (res.tipoAcerto === 'Placar Certo') acertosPlacarCerto += 1;
          else if (res.tipoAcerto === 'Gol Certo') acertosGolCerto += 1;
        });

        const surpComp = apostasSurpresas?.[comp.id]?.[divisao];
        const resSurp = calcularPontosSurpresas(
          surpComp,
          gabaritoOficial[divisao],
          regras.surpresas[divisao],
          turnoEncerrado
        );
        const ptsSurpresas = resSurp.total;
        const totalGeral = ptsJogosBase + ptsBonusDificeis + ptsSurpresas;

        return {
          ...comp,
          ptsJogosBase,
          ptsBonusDificeis,
          ptsSurpresas,
          ptsSurpresasPrevia: resSurp.totalBruto,
          aguardandoTurnoSurpresas: resSurp.aguardandoTurno,
          detalhesSurpresas: resSurp.detalhes,
          acertosExatos,
          acertosCasadinha,
          acertosPlacarCerto,
          acertosGolCerto,
          totalGeral
        };
      })
      .sort((a, b) => {
        if (b.totalGeral !== a.totalGeral) return b.totalGeral - a.totalGeral;
        if (b.acertosExatos !== a.acertosExatos) return b.acertosExatos - a.acertosExatos;
        if (b.acertosCasadinha !== a.acertosCasadinha) return b.acertosCasadinha - a.acertosCasadinha;
        if (b.acertosPlacarCerto !== a.acertosPlacarCerto) return b.acertosPlacarCerto - a.acertosPlacarCerto;
        if (b.acertosGolCerto !== a.acertosGolCerto) return b.acertosGolCerto - a.acertosGolCerto;
        return b.ptsSurpresas - a.ptsSurpresas;
      });

    return ordenados.map((comp) => {
      const empatadosComEle = ordenados.filter(
        (outro) =>
          outro.totalGeral === comp.totalGeral &&
          outro.acertosExatos === comp.acertosExatos &&
          outro.acertosCasadinha === comp.acertosCasadinha &&
          outro.acertosPlacarCerto === comp.acertosPlacarCerto &&
          outro.acertosGolCerto === comp.acertosGolCerto &&
          outro.ptsSurpresas === comp.ptsSurpresas
      );

      const primeiraPosicaoGrupo = ordenados.findIndex(
        (outro) =>
          outro.totalGeral === comp.totalGeral &&
          outro.acertosExatos === comp.acertosExatos &&
          outro.acertosCasadinha === comp.acertosCasadinha &&
          outro.acertosPlacarCerto === comp.acertosPlacarCerto &&
          outro.acertosGolCerto === comp.acertosGolCerto &&
          outro.ptsSurpresas === comp.ptsSurpresas
      );

      return {
        ...comp,
        posicaoOficial: primeiraPosicaoGrupo + 1,
        empatadoTotal: empatadosComEle.length > 1,
        qtdEmpatados: empatadosComEle.length
      };
    });
  }, [competidores, partidas, palpitesPartidas, apostasSurpresas, regras, gabaritoOficial, divisao]);

  // Cálculo de Evolução ao longo do campeonato (acumulado por rodada) e na rodada
  const evolucaoCompetidores = useMemo(() => {
    const listaPartidas = partidas[divisao] || [];
    const rodadasUnicas = Array.from(new Set(listaPartidas.map((p) => Number(p.rodada) || 1))).sort(
      (a, b) => a - b
    );
    const rodadasEixo = rodadasUnicas.length > 0 ? rodadasUnicas : [1];

    const seriesPorCompetidor = competidores.map((comp) => {
      const palpitesComp = palpitesPartidas[comp.id] || {};
      let acumulado = 0;

      const historicoRodadas = rodadasEixo.map((rod) => {
        const jogosRodada = listaPartidas.filter((p) => (Number(p.rodada) || 1) === rod);
        let pontosRodada = 0;
        jogosRodada.forEach((p) => {
          const res = calcularPontosPartida(p, palpitesComp[p.id], regras.partidas);
          pontosRodada += res.total;
        });
        acumulado += pontosRodada;
        return {
          rodada: rod,
          pontosRodada,
          acumulado
        };
      });

      const jogos19 = listaPartidas.filter((p) => Number(p.rodada) === 19);
      const turnoEnc = Boolean(
        regras.surpresas[divisao]?.turnoEncerrado ||
          (jogos19.length > 0 && jogos19.every((p) => p.finalizado))
      );
      const surpComp = apostasSurpresas?.[comp.id]?.[divisao];
      const ptsSurp = calcularPontosSurpresas(
        surpComp,
        gabaritoOficial[divisao],
        regras.surpresas[divisao],
        turnoEnc
      ).total;

      if (historicoRodadas.length > 0) {
        historicoRodadas[historicoRodadas.length - 1].acumulado += ptsSurp;
      }

      const primeiroAcum = historicoRodadas[0]?.acumulado || 0;
      const ultimoAcum = historicoRodadas[historicoRodadas.length - 1]?.acumulado || 0;
      const ganhoCampeonato =
        historicoRodadas.length > 1 ? ultimoAcum - primeiroAcum : ultimoAcum;

      const rodadaRef =
        filtroRodadaPartidas !== 'TODAS'
          ? Number(filtroRodadaPartidas)
          : rodadasEixo[rodadasEixo.length - 1];
      const dadoRodadaRef =
        historicoRodadas.find((h) => h.rodada === rodadaRef) ||
        historicoRodadas[historicoRodadas.length - 1];

      return {
        competidor: comp,
        historicoRodadas,
        ganhoCampeonato,
        pontosNaRodada: dadoRodadaRef?.pontosRodada || 0,
        rodadaReferencia: dadoRodadaRef?.rodada || 1,
        totalFinal: ultimoAcum
      };
    });

    const maiorEvolucaoCamp = [...seriesPorCompetidor].sort(
      (a, b) => b.ganhoCampeonato - a.ganhoCampeonato || b.totalFinal - a.totalFinal
    )[0];

    const destaqueRodada = [...seriesPorCompetidor].sort(
      (a, b) => b.pontosNaRodada - a.pontosNaRodada || b.totalFinal - a.totalFinal
    )[0];

    const maxAcumulado = Math.max(
      10,
      ...seriesPorCompetidor.flatMap((s) => s.historicoRodadas.map((h) => h.acumulado))
    );
    const maxRodada = Math.max(10, ...seriesPorCompetidor.map((s) => s.pontosNaRodada));

    return {
      rodadasEixo,
      seriesPorCompetidor,
      maiorEvolucaoCamp,
      destaqueRodada,
      maxAcumulado,
      maxRodada
    };
  }, [
    competidores,
    partidas,
    divisao,
    palpitesPartidas,
    regras,
    apostasSurpresas,
    gabaritoOficial,
    filtroRodadaPartidas
  ]);

  const handleResetarTudo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setCompetidores(COMPETIDORES_INICIAIS);
    setCompetidorAtivoId(COMPETIDORES_INICIAIS[0].id);
    setPartidas(PARTIDAS_INICIAIS);
    setPalpitesPartidas(PALPITES_PARTIDAS_INICIAIS);
    setDraftPalpitesPartidas(PALPITES_PARTIDAS_INICIAIS);
    setApostasSurpresas(SURPRESAS_INICIAIS);
    setDraftApostasSurpresas(SURPRESAS_INICIAIS);
    setHasUnsavedPartidas(false);
    setHasUnsavedSurpresas(false);
    setRegras(REGRAS_INICIAIS);
    setGabaritoOficial(GABARITO_OFICIAL_INICIAL);
    setFiltroRodadaPartidas(1);
    setFiltroDataPartidas('');
    mostrarToast('Dados 2027 restaurados com placares vazios!');
  };

  const tabelaClassificacao = useMemo(() => {
    const palpitesDoComp = draftPalpitesPartidas?.[competidorAtivo?.id] || {};
    return calcularTabelaClassificacao(
      clubesAtuais,
      partidas[divisao] || [],
      modoClassificacao,
      palpitesDoComp
    );
  }, [clubesAtuais, partidas, divisao, modoClassificacao, draftPalpitesPartidas, competidorAtivo]);

  const partidasFiltradas = useMemo(() => {
    const lista = partidas[divisao] || [];
    return lista.filter((p) => {
      if (filtroDataPartidas && p.dataIso !== filtroDataPartidas) return false;
      if (filtroRodadaPartidas !== 'TODAS' && Number(p.rodada) !== Number(filtroRodadaPartidas)) {
        return false;
      }
      return true;
    });
  }, [partidas, divisao, filtroRodadaPartidas, filtroDataPartidas]);

  const rodadasDisponiveis = useMemo(() => {
    const lista = partidas[divisao] || [];
    const maxRodadaPartidas = lista.reduce((acc, p) => Math.max(acc, Number(p.rodada) || 1), 1);
    const totalRodadas = Math.max(38, maxRodadaPartidas);
    const fim = Math.min(totalRodadas, blocoRodadasInicio + 7);
    const arr = [];
    for (let r = blocoRodadasInicio; r <= fim; r++) {
      arr.push(r);
    }
    return arr;
  }, [partidas, divisao, blocoRodadasInicio]);

  useEffect(() => {
    const lista = partidas[divisao] || [];
    const fimBlocoAtual = blocoRodadasInicio + 7;
    const jogosFimBloco = lista.filter((p) => Number(p.rodada) === fimBlocoAtual);
    if (
      jogosFimBloco.length > 0 &&
      jogosFimBloco.every((p) => p.finalizado) &&
      fimBlocoAtual < 38
    ) {
      const proximoInicio = fimBlocoAtual + 1;
      setBlocoRodadasInicio(proximoInicio);
      setFiltroRodadaPartidas(proximoInicio);
    }
  }, [partidas, divisao, blocoRodadasInicio]);

  const formatarCelular = (valor) => {
    const nums = valor.replace(/\D/g, '').slice(0, 11);
    if (nums.length <= 2) return nums;
    if (nums.length <= 7) return `(${nums.slice(0, 2)}) ${nums.slice(2)}`;
    return `(${nums.slice(0, 2)}) ${nums.slice(2, 7)}-${nums.slice(7)}`;
  };

  const handleSelecionarFotoCompetidor = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      mostrarToast('Selecione um arquivo de imagem válido.', 'erro');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxDim = 200;
        const scale = Math.min(maxDim / img.width, maxDim / img.height, 1);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        setNovaFoto(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleCriarCompetidor = (e) => {
    e.preventDefault();
    const nomeLimpo = novoNome.trim();
    if (!nomeLimpo) return;
    const novoComp = {
      id: `comp_${Date.now()}`,
      nome: nomeLimpo,
      apelido: novoApelido.trim() || nomeLimpo.split(' ')[0],
      celular: novoCelular.trim(),
      fotoUrl: novaFoto,
      corAvatar: novaCor
    };
    setCompetidores((prev) => [...prev, novoComp]);
    setCompetidorAtivoId(novoComp.id);
    setNovoNome('');
    setNovoApelido('');
    setNovoCelular('');
    setNovaFoto('');
    setModalNovoCompetidor(false);
    mostrarToast(`Competidor ${novoComp.nome} cadastrado!`);
  };

  const handleSelecionarClubeArtilheiro = (clubeId) => {
    atualizarApostaSurpresa('artilheiroClube', clubeId);
    const elencoNovoClube = ELENCOS_ARTILHEIROS_POR_CLUBE[clubeId] || [];
    if (
      apostaSurpresaAtual.artilheiroNome &&
      !elencoNovoClube.includes(apostaSurpresaAtual.artilheiroNome)
    ) {
      atualizarApostaSurpresa('artilheiroNome', '');
    }
  };

  // ============================================================================
  // RENDERIZAÇÃO
  // ============================================================================
  return (
    <div className="min-h-screen bg-[#060911] text-slate-100 flex flex-col font-sans pb-28 selection:bg-emerald-500 selection:text-slate-950 relative overflow-x-hidden">
      {/* LUZES AMBIENTAIS MODERNAS & PAPEL DE PAREDE FIXO */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[680px] h-[340px] rounded-full bg-emerald-500/[0.08] blur-[130px]" />
        <div className="absolute bottom-20 right-[-120px] w-[420px] h-[420px] rounded-full bg-amber-500/[0.06] blur-[130px]" />
        <div className="w-full h-full flex items-center justify-center opacity-[0.065] scale-110 sm:scale-125">
          <BrasaoOficial10Anos className="w-[340px] h-[340px] sm:w-[560px] sm:h-[560px]" rounded="rounded-3xl" />
        </div>
      </div>

      {/* TELA DE ENTRADA MODERNA COM O BRASÃO OFICIAL (Bolão dos Amigos 2027_3.jpeg) */}
      {mostrarAbertura && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030509] px-5 overflow-y-auto">
          {/* Brilhos sutis de estádio atrás do brasão */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="w-80 h-80 sm:w-[440px] sm:h-[440px] rounded-full bg-gradient-to-tr from-emerald-500/20 via-amber-400/15 to-transparent blur-3xl" />
          </div>

          <div className="relative z-10 w-full max-w-md flex flex-col items-center text-center py-6 space-y-6">
            {/* Emblema Superior */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-amber-400/30 backdrop-blur-md shadow-lg">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] font-black uppercase tracking-[0.2em] text-amber-300">
                Temporada Oficial • 2017 — 2027
              </span>
            </div>
            {/* Brasão Oficial com Efeito 3D e Brilho Metálico */}
            <div className="relative py-2">
              <BrasaoOficial10Anos
                className="w-64 h-64 sm:w-76 sm:h-76"
                rounded="rounded-[1.75rem]"
                comEfeito3D={true}
              />
            </div>

            {/* Bloco de Boas-Vindas & Mensagem de Amizade */}
            <div className="w-full rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl p-5 space-y-3 shadow-2xl">
              <div className="flex items-center justify-center gap-2.5 text-xs sm:text-sm font-black tracking-wider text-amber-300">
                <span>SÉRIE A</span>
                <span className="text-slate-600">•</span>
                <span>SÉRIE B</span>
                <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 text-[11px] font-black shadow-sm">
                  2027
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                Há 10 anos transformando cada rodada em resenha, risadas e parceria. Aqui o placar é só um detalhe: o maior troféu é a nossa amizade em campo!
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={encerrarAbertura}
                  className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-500 hover:from-emerald-300 hover:to-teal-400 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-[0.15em] shadow-[0_10px_30px_rgba(16,185,129,0.35)] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Entrar em Campo</span>
                  <ChevronRight className="w-4 h-4 stroke-[3]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TOAST DE FEEDBACK */}
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-bounce">
          <div
            className={`px-4 py-2.5 rounded-2xl shadow-2xl border flex items-center gap-2 text-xs sm:text-sm font-bold backdrop-blur-xl ${
              toast.tipo === 'erro'
                ? 'bg-red-950/90 border-red-500/60 text-red-200'
                : 'bg-emerald-950/90 border-emerald-400/50 text-emerald-200'
            }`}
          >
            {toast.tipo === 'erro' ? <AlertCircle className="w-4 h-4 text-red-400" /> : <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
            <span>{toast.mensagem}</span>
          </div>
        </div>
      )}

      {/* CABEÇALHO SUPERIOR GLASSMORPHISM */}
      <header className="sticky top-0 z-30 bg-[#090d16]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMostrarAbertura(true)}
                title="Ver tela inicial"
                className="w-11 h-11 rounded-2xl bg-black flex items-center justify-center shadow-lg border border-amber-400/40 ring-2 ring-amber-400/10 overflow-hidden transition active:scale-95 shrink-0"
              >
                <BrasaoOficial10Anos className="w-10 h-10" rounded="rounded-xl" />
              </button>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-black text-base sm:text-lg tracking-tight text-white">
                    BOLÃO <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">BRASILEIRÃO</span>
                  </h1>
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/30">
                    10 ANOS
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-medium">Arena Oficial • Série A & B 2027</p>
              </div>
            </div>

            <div className="flex bg-black/50 p-1 rounded-2xl border border-white/10 backdrop-blur-md">
              <button
                onClick={() => {
                  setDivisao('A');
                  setBlocoRodadasInicio(1);
                  setFiltroRodadaPartidas(1);
                  setFiltroDataPartidas('');
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-black tracking-wide transition-all ${
                  divisao === 'A'
                    ? 'bg-gradient-to-r from-emerald-400 to-emerald-500 text-slate-950 shadow-md shadow-emerald-500/25'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Série A
              </button>
              <button
                onClick={() => {
                  setDivisao('B');
                  setBlocoRodadasInicio(1);
                  setFiltroRodadaPartidas(1);
                  setFiltroDataPartidas('');
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-black tracking-wide transition-all ${
                  divisao === 'B'
                    ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 shadow-md shadow-amber-500/25'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Série B
              </button>
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-white/[0.06] flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 shrink-0">
                Competidor:
              </span>
              <div className="flex items-center gap-1.5">
                {competidores.map((comp) => {
                  const ativo = comp.id === competidorAtivo?.id;
                  return (
                    <button
                      key={comp.id}
                      onClick={() => setCompetidorAtivoId(comp.id)}
                      className={`flex items-center gap-1.5 pl-1.5 pr-3 py-1 rounded-full text-xs font-bold transition-all shrink-0 border ${
                        ativo
                          ? 'bg-emerald-500/15 border-emerald-400/70 text-white shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                          : 'bg-white/[0.03] border-white/[0.07] text-slate-400 hover:border-white/20 hover:text-slate-200'
                      }`}
                    >
                      {comp.fotoUrl ? (
                        <img
                          src={comp.fotoUrl}
                          alt={comp.nome}
                          className="w-5 h-5 rounded-full object-cover border border-white/25 shrink-0"
                        />
                      ) : (
                        <span
                          className={`w-5 h-5 rounded-full bg-gradient-to-br ${comp.corAvatar} flex items-center justify-center text-[10px] font-black text-white shrink-0`}
                        >
                          {comp.nome.charAt(0).toUpperCase()}
                        </span>
                      )}
                      <span>{comp.apelido}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => setModalNovoCompetidor(true)}
                className="shrink-0 flex items-center gap-1.5 text-xs font-bold bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-400/35 px-3 py-1.5 rounded-full transition"
                title="Adicionar novo competidor"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Novo</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="relative z-10 flex-1 max-w-4xl w-full mx-auto px-4 pt-5">
        {/* ABA 1: PARTIDAS & JOGOS EXTRAS */}
        {abaAtiva === 'partidas' && (
          <div className="space-y-4">
            <div className="bg-slate-900/75 backdrop-blur-xl border border-white/10 rounded-3xl p-3.5 flex flex-wrap items-center justify-between gap-2 shadow-xl">
              <div className="flex flex-wrap items-center gap-1.5">
                <div className="w-7 h-7 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center mr-0.5">
                  <Filter className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                </div>

                {blocoRodadasInicio > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      const anteriorInicio = Math.max(1, blocoRodadasInicio - 8);
                      setBlocoRodadasInicio(anteriorInicio);
                      setFiltroRodadaPartidas(anteriorInicio);
                      setFiltroDataPartidas('');
                    }}
                    title="8 rodadas anteriores"
                    className="p-1.5 rounded-xl bg-black/50 text-slate-300 hover:text-white border border-white/10 shrink-0 transition"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                )}

                {rodadasDisponiveis.map((rod) => (
                  <button
                    key={rod}
                    type="button"
                    onClick={() => {
                      setFiltroRodadaPartidas(rod);
                      setFiltroDataPartidas('');
                      const fimBloco = blocoRodadasInicio + 7;
                      if (rod === fimBloco && rod < 38) {
                        const jogosRodada = (partidas[divisao] || []).filter(
                          (p) => Number(p.rodada) === rod
                        );
                        if (jogosRodada.length > 0 && jogosRodada.every((p) => p.finalizado)) {
                          const prox = rod + 1;
                          setBlocoRodadasInicio(prox);
                          setFiltroRodadaPartidas(prox);
                        }
                      }
                    }}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-extrabold transition-all shrink-0 ${
                      filtroRodadaPartidas === rod && !filtroDataPartidas
                        ? 'bg-gradient-to-r from-emerald-400 to-emerald-500 text-slate-950 shadow-md shadow-emerald-500/25'
                        : 'bg-black/40 text-slate-400 hover:text-white border border-white/[0.07]'
                    }`}
                  >
                    {rod}ª Rodada
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 ml-auto">
                {filtroDataPartidas && (
                  <button
                    type="button"
                    onClick={() => setFiltroDataPartidas('')}
                    className="px-2.5 py-1.5 rounded-xl bg-sky-500/20 border border-sky-500/40 text-sky-300 text-[11px] font-bold"
                  >
                    Data: {filtroDataPartidas.split('-').reverse().join('/')} ✕
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleLimparApostasRodada}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/35 text-red-300 text-xs font-bold transition"
                  title="Limpa os placares desta rodada para o competidor ativo"
                >
                  <Eraser className="w-3.5 h-3.5" />
                  <span>Limpar Apostas</span>
                </button>
              </div>
            </div>

            {partidasFiltradas.length === 0 ? (
              <div className="bg-slate-900/75 backdrop-blur-xl border border-white/10 rounded-3xl p-8 text-center space-y-2">
                <p className="text-sm font-bold text-slate-300">
                  Nenhuma partida encontrada para este filtro na Série {divisao} 2027.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFiltroRodadaPartidas('TODAS');
                    setFiltroDataPartidas('');
                  }}
                  className="text-xs font-bold text-emerald-400 hover:underline"
                >
                  Mostrar todas as partidas
                </button>
              </div>
            ) : (
              <div className="space-y-3.5">
                {partidasFiltradas.map((partida) => {
                  const mandante = mapaClubes[partida.mandante];
                  const visitante = mapaClubes[partida.visitante];

                  const palpiteDraft = draftPalpitesPartidas?.[competidorAtivo?.id]?.[partida.id] || {
                    mandante: '',
                    visitante: ''
                  };
                  const palpiteGravado = palpitesPartidas?.[competidorAtivo?.id]?.[partida.id];

                  const resultadoPts = calcularPontosPartida(
                    partida,
                    palpiteGravado,
                    regras.partidas
                  );

                  return (
                    <div
                      key={partida.id}
                      className={`rounded-3xl border backdrop-blur-xl transition-all overflow-hidden ${
                        partida.ehJogoDificil
                          ? 'bg-gradient-to-br from-slate-900/90 via-slate-900/85 to-amber-950/35 border-amber-400/50 shadow-[0_12px_35px_rgba(245,158,11,0.12)]'
                          : 'bg-slate-900/75 border-white/[0.09] hover:border-white/20 shadow-xl'
                      }`}
                    >
                      <div className="px-4 py-2.5 bg-black/35 border-b border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <div className="flex items-center gap-2 text-slate-400">
                          <span className="font-black text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
                            {partida.rodada}ª Rod
                          </span>
                          <span className="flex items-center gap-1 font-medium">
                            <Calendar className="w-3 h-3 text-slate-500" />
                            {partida.data}
                          </span>
                          <span className="hidden sm:inline text-slate-600">•</span>
                          <span className="hidden sm:inline text-slate-400">{partida.estadio}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => alternarJogoDificil(divisao, partida.id)}
                          title="Clique para marcar/desmarcar como Jogo Extra"
                          className={`flex items-center gap-1 px-3 py-1 rounded-full font-black uppercase tracking-wider text-[10px] transition ${
                            partida.ehJogoDificil
                              ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 shadow-md shadow-amber-500/25'
                              : 'bg-white/[0.05] text-slate-400 hover:text-amber-300 border border-white/10'
                          }`}
                        >
                          <Flame className="w-3 h-3" />
                          <span>
                            {partida.ehJogoDificil
                              ? `Jogo Extra • +${partida.bonusExtra ?? regras.partidas.pontuacaoExtra ?? 3} pts`
                              : 'Jogo Normal'}
                          </span>
                        </button>
                      </div>

                      <div className="p-4 sm:p-5 flex items-center justify-between gap-2 sm:gap-4">
                        <div className="flex-1 flex justify-center">
                          <EscudoComNome
                            club={mandante}
                            size="lg"
                            textClass="text-xs sm:text-sm font-black text-white"
                          />
                        </div>

                        <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0 bg-black/35 px-3 py-2.5 rounded-2xl border border-white/[0.07]">
                          <div className="flex flex-col items-center gap-1">
                            <button
                              type="button"
                              onClick={() => atualizarPalpitePlacar(partida.id, 'mandante', 1)}
                              className="w-8 h-6 rounded-lg bg-white/[0.07] hover:bg-emerald-500/25 hover:text-emerald-300 flex items-center justify-center text-slate-300 active:scale-95 transition"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                            <input
                              type="number"
                              min="0"
                              max="20"
                              placeholder="-"
                              value={palpiteDraft.mandante ?? ''}
                              onChange={(e) =>
                                atualizarPalpitePlacar(partida.id, 'mandante', e.target.value, true)
                              }
                              className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#070b14] border-2 border-slate-700/90 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20 text-center text-lg sm:text-xl font-black text-white placeholder:text-slate-600 outline-none transition"
                            />
                            <button
                              type="button"
                              onClick={() => atualizarPalpitePlacar(partida.id, 'mandante', -1)}
                              className="w-8 h-6 rounded-lg bg-white/[0.07] hover:bg-red-500/25 hover:text-red-300 flex items-center justify-center text-slate-300 active:scale-95 transition"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="text-slate-500 font-black text-xs px-0.5">VS</span>

                          <div className="flex flex-col items-center gap-1">
                            <button
                              type="button"
                              onClick={() => atualizarPalpitePlacar(partida.id, 'visitante', 1)}
                              className="w-8 h-6 rounded-lg bg-white/[0.07] hover:bg-emerald-500/25 hover:text-emerald-300 flex items-center justify-center text-slate-300 active:scale-95 transition"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                            <input
                              type="number"
                              min="0"
                              max="20"
                              placeholder="-"
                              value={palpiteDraft.visitante ?? ''}
                              onChange={(e) =>
                                atualizarPalpitePlacar(partida.id, 'visitante', e.target.value, true)
                              }
                              className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#070b14] border-2 border-slate-700/90 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20 text-center text-lg sm:text-xl font-black text-white placeholder:text-slate-600 outline-none transition"
                            />
                            <button
                              type="button"
                              onClick={() => atualizarPalpitePlacar(partida.id, 'visitante', -1)}
                              className="w-8 h-6 rounded-lg bg-white/[0.07] hover:bg-red-500/25 hover:text-red-300 flex items-center justify-center text-slate-300 active:scale-95 transition"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="flex-1 flex justify-center">
                          <EscudoComNome
                            club={visitante}
                            size="lg"
                            textClass="text-xs sm:text-sm font-black text-white"
                          />
                        </div>
                      </div>

                      <div className="px-4 py-2.5 bg-black/45 border-t border-white/[0.06] flex items-center justify-between text-xs">
                        {partida.finalizado ? (
                          <>
                            <div className="flex items-center gap-2">
                              <span className="text-slate-400 font-medium">Oficial:</span>
                              <span className="font-black text-white bg-white/10 px-2.5 py-0.5 rounded-lg">
                                {partida.golsMandanteReal} x {partida.golsVisitanteReal}
                              </span>
                              <span
                                className={`font-bold ${
                                  resultadoPts.total > 0 ? 'text-emerald-400' : 'text-slate-500'
                                }`}
                              >
                                ({resultadoPts.tipoAcerto})
                              </span>
                            </div>

                            <div className="flex items-center gap-1.5">
                              {resultadoPts.pontosBonus > 0 && (
                                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-extrabold text-[11px]">
                                  +{resultadoPts.pontosBonus} 🔥
                                </span>
                              )}
                              <span
                                className={`font-black px-3 py-0.5 rounded-full ${
                                  resultadoPts.total > 0
                                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/35'
                                    : 'bg-white/[0.06] text-slate-400'
                                }`}
                              >
                                {resultadoPts.total} pts
                              </span>
                            </div>
                          </>
                        ) : (
                          <>
                            <span className="text-slate-400 flex items-center gap-1.5 font-medium">
                              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                              Aguardando realização em 2027
                            </span>
                            <span className="text-slate-400 font-semibold">
                              Vale até{' '}
                              <strong className="text-amber-300">
                                {(regras.partidas.placarExato ?? 11) +
                                  (partida.ehJogoDificil
                                    ? Number(partida.bonusExtra ?? regras.partidas.pontuacaoExtra ?? 3)
                                    : 0)}{' '}
                                pts
                              </strong>
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="sticky bottom-20 z-20 pt-2">
              <div className="bg-[#0b101d]/95 backdrop-blur-xl border border-white/15 rounded-2xl p-3.5 shadow-[0_15px_40px_rgba(0,0,0,0.75)] flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs">
                  {hasUnsavedPartidas ? (
                    <span className="flex items-center gap-2 font-bold text-amber-300">
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                      Alterações pendentes nos placares de {competidorAtivo?.apelido}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 font-semibold text-slate-400">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      Todos os palpites de partidas estão gravados
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  disabled={!hasUnsavedPartidas}
                  onClick={handleGravarPalpitesPartidas}
                  className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-black text-xs sm:text-sm transition-all ${
                    hasUnsavedPartidas
                      ? 'bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400 text-slate-950 shadow-lg shadow-emerald-500/30 active:scale-95 cursor-pointer'
                      : 'bg-white/[0.06] text-slate-500 border border-white/10 cursor-not-allowed opacity-75'
                  }`}
                >
                  <Save className="w-4 h-4" />
                  <span>{hasUnsavedPartidas ? 'Gravar Palpite' : 'Palpite Gravado'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ABA 2: CLASSIFICAÇÃO */}
        {abaAtiva === 'classificacao' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/80 border border-slate-800 rounded-xl px-3.5 py-2.5 text-[11px] text-slate-300">
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex items-center gap-1.5 font-semibold">
                  <span className="w-3 h-3 rounded-sm bg-amber-400" /> 1º ao 3º: Pódio
                </span>
                <span className="flex items-center gap-1.5 font-semibold">
                  <span className="w-3 h-3 rounded-sm bg-emerald-400" /> 4º: G4 ({divisao === 'A' ? 'Libertadores' : 'Acesso Série A'})
                </span>
                <span className="flex items-center gap-1.5 font-semibold">
                  <span className="w-3 h-3 rounded-sm bg-red-500" /> 17º ao 20º: Rebaixamento (Z4)
                </span>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-950/90 border-b border-slate-800 text-[11px] uppercase text-slate-400">
                      <th className="py-3 px-2.5 text-center w-10">#</th>
                      <th className="py-3 px-3">Clube</th>
                      <th className="py-3 px-2 text-center font-black text-white">P</th>
                      <th className="py-3 px-2 text-center">J</th>
                      <th className="py-3 px-2 text-center">V</th>
                      <th className="py-3 px-2 text-center">E</th>
                      <th className="py-3 px-2 text-center">D</th>
                      <th className="py-3 px-2 text-center hidden sm:table-cell">GP</th>
                      <th className="py-3 px-2 text-center hidden sm:table-cell">GC</th>
                      <th className="py-3 px-2 text-center">SG</th>
                      <th className="py-3 px-2.5 text-right">%</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70 text-xs sm:text-sm">
                    {tabelaClassificacao.map((row, idx) => {
                      const pos = idx + 1;
                      const ehPodio = pos <= 3;
                      const ehQuarto = pos === 4;
                      const ehZ4 = pos >= 17;

                      let faixaClass = 'border-l-4 border-l-transparent';
                      let posBadgeClass = 'text-slate-400';

                      if (ehPodio) {
                        faixaClass = 'border-l-4 border-l-amber-400 bg-amber-500/[0.04]';
                        posBadgeClass = 'text-amber-400 font-black';
                      } else if (ehQuarto) {
                        faixaClass = 'border-l-4 border-l-emerald-400 bg-emerald-500/[0.04]';
                        posBadgeClass = 'text-emerald-400 font-black';
                      } else if (ehZ4) {
                        faixaClass = 'border-l-4 border-l-red-500 bg-red-500/[0.05]';
                        posBadgeClass = 'text-red-400 font-black';
                      }

                      return (
                        <tr key={row.clube.id} className={`hover:bg-slate-800/50 transition ${faixaClass}`}>
                          <td className={`py-2.5 px-2.5 text-center font-bold ${posBadgeClass}`}>
                            {pos}º
                          </td>
                          <td className="py-2.5 px-3">
                            <div className="flex items-center gap-2.5">
                              <ClubCrest club={row.clube} size="sm" />
                              <div className="min-w-0">
                                <div className="font-bold text-white truncate">{row.clube.nome}</div>
                                <div className="text-[10px] text-slate-500 font-semibold">
                                  {row.clube.sigla}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="py-2.5 px-2 text-center font-black text-white bg-slate-950/40">
                            {row.pontos}
                          </td>
                          <td className="py-2.5 px-2 text-center text-slate-300">{row.jogos}</td>
                          <td className="py-2.5 px-2 text-center text-slate-300">{row.vitorias}</td>
                          <td className="py-2.5 px-2 text-center text-slate-400">{row.empates}</td>
                          <td className="py-2.5 px-2 text-center text-slate-400">{row.derrotas}</td>
                          <td className="py-2.5 px-2 text-center text-slate-400 hidden sm:table-cell">
                            {row.golsPro}
                          </td>
                          <td className="py-2.5 px-2 text-center text-slate-400 hidden sm:table-cell">
                            {row.golsContra}
                          </td>
                          <td
                            className={`py-2.5 px-2 text-center font-bold ${
                              row.saldoGols > 0
                                ? 'text-emerald-400'
                                : row.saldoGols < 0
                                ? 'text-red-400'
                                : 'text-slate-400'
                            }`}
                          >
                            {row.saldoGols > 0 ? `+${row.saldoGols}` : row.saldoGols}
                          </td>
                          <td className="py-2.5 px-2.5 text-right text-slate-400 font-semibold">
                            {row.aproveitamento}%
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="pt-1 pb-3">
              <button
                type="button"
                onClick={() => {
                  setNovaPartidaForm({
                    mandante: clubesAtuais[0].id,
                    visitante: clubesAtuais[1].id,
                    rodada: 1,
                    dataIso: divisao === 'A' ? '2027-02-17' : '2027-04-07',
                    hora: '21:30',
                    estadio: 'Jogo Adiado • Estádio Oficial',
                    ehJogoDificil: false,
                    bonusExtra: 3
                  });
                  setModalNovaPartida(true);
                }}
                className="w-full py-3.5 px-5 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-emerald-500/40 text-emerald-400 font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition active:scale-95"
              >
                <Plus className="w-4 h-4 text-emerald-400" />
                <span>Incluir Jogo Adiado (Série {divisao} 2027)</span>
              </button>
            </div>
          </div>
        )}

        {/* ABA 3: CALENDÁRIO 2027 */}
        {abaAtiva === 'calendario' && (
          <div className="space-y-5">
            <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-sky-950/40 border border-sky-500/30 rounded-2xl p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <CalendarDays className="w-4 h-4 text-sky-400" />
                    <span className="text-xs font-black uppercase tracking-wider text-sky-400">
                      Calendário Oficial CBF • Temporada 2027
                    </span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-black text-white mt-1">
                    Cronograma Brasileirão Série A & B 2027
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Clique em qualquer dia de 2027 para ver os jogos agendados, marcos da temporada ou incluir confrontos.
                  </p>
                </div>

                <div className="flex flex-col gap-1 text-[11px] bg-slate-950/80 border border-slate-800 px-3 py-2 rounded-xl">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="text-slate-300">
                      <strong>Série A:</strong> 27/01 a 01/12/2027 (38 rod.)
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    <span className="text-slate-300">
                      <strong>Série B:</strong> 20/03 a 27/11/2027 (38 rod.)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setMesCalendario2027((m) => (m === 0 ? 11 : m - 1))}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 transition"
                  title="Mês anterior"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="text-center">
                  <h3 className="text-base sm:text-lg font-black text-white">
                    {MESES_2027[mesCalendario2027].nome} de 2027
                  </h3>
                  <div className="flex items-center justify-center gap-1 mt-1 flex-wrap">
                    {MESES_2027.map((m) => (
                      <button
                        key={m.indice}
                        onClick={() => setMesCalendario2027(m.indice)}
                        className={`px-1.5 py-0.5 rounded text-[10px] font-bold transition ${
                          mesCalendario2027 === m.indice
                            ? 'bg-emerald-500 text-slate-950'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {m.nome.slice(0, 3)}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setMesCalendario2027((m) => (m === 11 ? 0 : m + 1))}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 transition"
                  title="Próximo mês"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-slate-400 pt-2 border-t border-slate-800">
                {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((d) => (
                  <div key={d} className="py-1">
                    {d}
                  </div>
                ))}
              </div>

              {(() => {
                const mesObj = MESES_2027[mesCalendario2027];
                const celulas = [];
                for (let i = 0; i < mesObj.inicioSemana; i++) {
                  celulas.push(null);
                }
                for (let d = 1; d <= mesObj.dias; d++) {
                  celulas.push(d);
                }

                return (
                  <div className="grid grid-cols-7 gap-1.5">
                    {celulas.map((dia, idx) => {
                      if (!dia) {
                        return <div key={`empty-${idx}`} className="h-12 sm:h-14 rounded-xl bg-slate-950/30" />;
                      }
                      const mesStr = String(mesObj.indice + 1).padStart(2, '0');
                      const diaStr = String(dia).padStart(2, '0');
                      const iso = `2027-${mesStr}-${diaStr}`;

                      const jogosA = (partidas.A || []).filter((p) => p.dataIso === iso);
                      const jogosB = (partidas.B || []).filter((p) => p.dataIso === iso);
                      const marco = MARCOS_CALENDARIO_2027.find((m) => m.iso === iso);
                      const selecionado = dataSelecionadaCalendario === iso;

                      return (
                        <button
                          key={iso}
                          onClick={() => setDataSelecionadaCalendario(iso)}
                          className={`h-12 sm:h-14 rounded-xl border p-1.5 flex flex-col items-center justify-between transition relative ${
                            selecionado
                              ? 'bg-emerald-500/20 border-emerald-400 ring-1 ring-emerald-400'
                              : marco
                              ? 'bg-slate-800/90 border-sky-500/50 hover:border-sky-400'
                              : jogosA.length > 0 || jogosB.length > 0
                              ? 'bg-slate-950 border-slate-700 hover:border-emerald-500/50'
                              : 'bg-slate-950/70 border-slate-800/80 hover:border-slate-700'
                          }`}
                        >
                          <span
                            className={`text-xs font-black ${
                              selecionado ? 'text-emerald-300' : 'text-slate-200'
                            }`}
                          >
                            {dia}
                          </span>

                          <div className="flex items-center gap-1">
                            {jogosA.length > 0 && (
                              <span
                                className="w-2 h-2 rounded-full bg-emerald-400"
                                title={`${jogosA.length} jogo(s) Série A`}
                              />
                            )}
                            {jogosB.length > 0 && (
                              <span
                                className="w-2 h-2 rounded-full bg-amber-400"
                                title={`${jogosB.length} jogo(s) Série B`}
                              />
                            )}
                            {marco && (
                              <span
                                className={`w-2 h-2 rounded-full ${
                                  marco.tipo === 'fifa'
                                    ? 'bg-purple-400'
                                    : marco.tipo === 'trava'
                                    ? 'bg-red-400'
                                    : 'bg-sky-400'
                                }`}
                                title={marco.titulo}
                              />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                );
              })()}

              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-800 text-[11px] text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" /> Jogos Série A
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> Jogos Série B
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400" /> Abertura / Final
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400" /> Trava Apostas Surpresas
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-400" /> Data FIFA
                </span>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3">
              <h3 className="font-extrabold text-sm sm:text-base text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>Datas-Chave da Temporada 2027 (Série A & B)</span>
              </h3>

              <div className="space-y-2.5">
                {MARCOS_CALENDARIO_2027.map((marco) => {
                  const mesIdx = Number(marco.iso.split('-')[1]) - 1;
                  return (
                    <button
                      key={marco.iso + marco.titulo}
                      onClick={() => {
                        setMesCalendario2027(mesIdx);
                        setDataSelecionadaCalendario(marco.iso);
                      }}
                      className="w-full text-left p-3 rounded-xl bg-slate-950/90 hover:bg-slate-800/80 border border-slate-800 transition flex items-start justify-between gap-3"
                    >
                      <div className="space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-200 text-[11px] font-black">
                            {marco.dataFormatada}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                              marco.divisao === 'A'
                                ? 'bg-emerald-500/20 text-emerald-300'
                                : marco.divisao === 'B'
                                ? 'bg-amber-500/20 text-amber-300'
                                : 'bg-purple-500/20 text-purple-300'
                            }`}
                          >
                            {marco.divisao === 'AMBAS' ? 'Série A & B' : `Série ${marco.divisao}`}
                          </span>
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-white pt-1">
                          {marco.titulo}
                        </div>
                        <p className="text-[11px] text-slate-400">{marco.descricao}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500 shrink-0 mt-1" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ABA 4: APOSTAS SURPRESAS */}
        {abaAtiva === 'surpresas' && (
          <div className="space-y-5">
            <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-purple-950/40 border border-purple-500/30 rounded-2xl p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
                      Apostas Surpresas • Série {divisao} 2027
                    </span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-black text-white mt-1">
                    Projeção Final de {competidorAtivo?.nome}
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Pesos especiais definidos pelo administrador. Os pontos são somados após o término do turno.
                  </p>
                </div>

                {regras.surpresas[divisao]?.bloqueado && (
                  <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-500/20 border border-red-500/40 text-red-300 text-xs font-bold">
                    <Lock className="w-3.5 h-3.5" />
                    Travado
                  </span>
                )}
              </div>

              {clubesSelecionadosSurpresa.duplicados.length > 0 && (
                <div className="mt-3 p-3 rounded-xl bg-red-950/60 border border-red-500/50 flex items-center gap-2 text-xs text-red-200">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                  <span>
                    Atenção: Você selecionou o mesmo clube mais de uma vez entre o G4 e o Z4 (
                    {clubesSelecionadosSurpresa.duplicados.map((id) => mapaClubes[id]?.nome).join(', ')}).
                  </span>
                </div>
              )}
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-sm sm:text-base text-white flex items-center gap-2">
                  <Crown className="w-5 h-5 text-amber-400" />
                  <span>Top 4 (Pódio + 4º Colocado)</span>
                </h3>
                <span className="text-[11px] text-slate-400">
                  {divisao === 'A' ? 'Libertadores / Título 2027' : 'Acesso à Série A 2028'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-gradient-to-b from-amber-500/20 to-slate-950 border border-amber-500/50 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-black text-amber-400 uppercase">
                      <Trophy className="w-4 h-4" /> 1º Campeão
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[11px] font-extrabold">
                      +{regras.surpresas[divisao]?.acertoAlvo ?? 10} pts alvo
                    </span>
                  </div>

                  <div className="flex flex-col items-center gap-2.5">
                    <EscudoComNome
                      club={mapaClubes[apostaSurpresaAtual.primeiro]}
                      size="md"
                      textClass="text-xs font-extrabold text-amber-200"
                    />
                    <select
                      disabled={regras.surpresas[divisao]?.bloqueado}
                      value={apostaSurpresaAtual.primeiro}
                      onChange={(e) => atualizarApostaSurpresa('primeiro', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 focus:border-amber-400 rounded-lg px-2.5 py-2 text-xs font-bold text-white outline-none"
                    >
                      <option value="">Selecione o Campeão...</option>
                      {clubesAtuais.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.nome}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-gradient-to-b from-slate-400/15 to-slate-950 border border-slate-500/40 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-black text-slate-300 uppercase">
                      <Medal className="w-4 h-4 text-slate-300" /> 2º Vice
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-slate-700/60 text-slate-200 text-[11px] font-extrabold">
                      +{regras.surpresas[divisao]?.acertoAlvo ?? 10} pts alvo
                    </span>
                  </div>

                  <div className="flex flex-col items-center gap-2.5">
                    <EscudoComNome
                      club={mapaClubes[apostaSurpresaAtual.segundo]}
                      size="md"
                      textClass="text-xs font-extrabold text-slate-200"
                    />
                    <select
                      disabled={regras.surpresas[divisao]?.bloqueado}
                      value={apostaSurpresaAtual.segundo}
                      onChange={(e) => atualizarApostaSurpresa('segundo', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 focus:border-slate-300 rounded-lg px-2.5 py-2 text-xs font-bold text-white outline-none"
                    >
                      <option value="">Selecione o 2º...</option>
                      {clubesAtuais.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.nome}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-gradient-to-b from-orange-700/20 to-slate-950 border border-orange-600/40 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-black text-orange-400 uppercase">
                      <Medal className="w-4 h-4 text-orange-400" /> 3º Lugar
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-300 text-[11px] font-extrabold">
                      +{regras.surpresas[divisao]?.acertoAlvo ?? 10} pts alvo
                    </span>
                  </div>

                  <div className="flex flex-col items-center gap-2.5">
                    <EscudoComNome
                      club={mapaClubes[apostaSurpresaAtual.terceiro]}
                      size="md"
                      textClass="text-xs font-extrabold text-orange-200"
                    />
                    <select
                      disabled={regras.surpresas[divisao]?.bloqueado}
                      value={apostaSurpresaAtual.terceiro}
                      onChange={(e) => atualizarApostaSurpresa('terceiro', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 focus:border-orange-400 rounded-lg px-2.5 py-2 text-xs font-bold text-white outline-none"
                    >
                      <option value="">Selecione o 3º...</option>
                      {clubesAtuais.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.nome}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center font-black text-emerald-400 text-xs shrink-0">
                    4º
                  </div>
                  <EscudoComNome
                    club={mapaClubes[apostaSurpresaAtual.quarto]}
                    size="sm"
                    textClass="text-[11px] font-bold text-emerald-300"
                  />
                  <div>
                    <div className="text-xs font-extrabold text-white">4º Colocado (Fecha o G4)</div>
                    <div className="text-[11px] text-slate-400">
                      <strong className="text-emerald-400">+{regras.surpresas[divisao]?.acertoAlvo ?? 10} pts</strong> no alvo ou{' '}
                      <strong className="text-sky-400">+{regras.surpresas[divisao]?.acertoAleatorio ?? 5} pts</strong> aleatório no G4
                    </div>
                  </div>
                </div>

                <div className="sm:w-64">
                  <select
                    disabled={regras.surpresas[divisao]?.bloqueado}
                    value={apostaSurpresaAtual.quarto}
                    onChange={(e) => atualizarApostaSurpresa('quarto', e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-lg px-3 py-2 text-xs font-bold text-white outline-none"
                  >
                    <option value="">Selecione o 4º colocado...</option>
                    {clubesAtuais.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.nome}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-extrabold text-sm sm:text-base text-white flex items-center gap-2">
                  <TrendingDown className="w-5 h-5 text-red-400" />
                  <span>
                    4 Rebaixados (Z4 • {divisao === 'A' ? 'Caem p/ Série B 2028' : 'Caem p/ Série C 2028'})
                  </span>
                </h3>
                <div className="flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-full bg-red-500/15 border border-red-500/30 text-red-300 text-[11px] font-bold">
                    +{regras.surpresas[divisao]?.acertoAlvo ?? 10} pts no alvo
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[11px] font-bold">
                    +{regras.surpresas[divisao]?.acertoAleatorio ?? 5} pts aleatório
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[0, 1, 2, 3].map((idx) => {
                  const clubeId = apostaSurpresaAtual.rebaixados?.[idx] || '';
                  return (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-slate-950/80 border border-red-900/40 flex items-center gap-3"
                    >
                      <span className="w-7 h-7 rounded-lg bg-red-500/15 text-red-400 font-black text-xs flex items-center justify-center shrink-0">
                        {17 + idx}º
                      </span>
                      <EscudoComNome
                        club={mapaClubes[clubeId]}
                        size="sm"
                        textClass="text-[11px] font-bold text-red-200"
                      />
                      <select
                        disabled={regras.surpresas[divisao]?.bloqueado}
                        value={clubeId}
                        onChange={(e) => atualizarApostaSurpresa('rebaixados', e.target.value, idx)}
                        className="w-full bg-slate-900 border border-slate-700 focus:border-red-400 rounded-lg px-2.5 py-2 text-xs font-bold text-white outline-none"
                      >
                        <option value="">Rebaixado #{idx + 1}...</option>
                        {clubesAtuais.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.nome}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-sm sm:text-base text-white flex items-center gap-2">
                  <Target className="w-5 h-5 text-emerald-400" />
                  <span>Artilheiro da Série {divisao} 2027</span>
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-extrabold">
                  +{regras.surpresas[divisao]?.artilheiro ?? 10} pts
                </span>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-300">
                  1º Passo: Escolha o Clube do Artilheiro
                </label>
                <div className="flex items-center gap-3">
                  <EscudoComNome
                    club={mapaClubes[apostaSurpresaAtual.artilheiroClube]}
                    size="sm"
                    textClass="text-[10px] font-bold text-emerald-300"
                  />
                  <select
                    disabled={regras.surpresas[divisao]?.bloqueado}
                    value={apostaSurpresaAtual.artilheiroClube || ''}
                    onChange={(e) => handleSelecionarClubeArtilheiro(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl px-3.5 py-2.5 text-sm font-bold text-white outline-none"
                  >
                    <option value="">Selecione o clube para abrir a relação de jogadores...</option>
                    {clubesAtuais.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.nome}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {apostaSurpresaAtual.artilheiroClube ? (
                <div className="p-3.5 rounded-xl bg-slate-950/90 border border-emerald-500/30 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-emerald-400">
                      2º Passo: Marque o jogador do {mapaClubes[apostaSurpresaAtual.artilheiroClube]?.nome}
                    </span>
                    {apostaSurpresaAtual.artilheiroNome && (
                      <span className="text-[11px] font-bold text-white bg-emerald-500/20 border border-emerald-500/40 px-2.5 py-0.5 rounded-full">
                        Selecionado: {apostaSurpresaAtual.artilheiroNome} ({mapaClubes[apostaSurpresaAtual.artilheiroClube]?.nome})
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {(ELENCOS_ARTILHEIROS_POR_CLUBE[apostaSurpresaAtual.artilheiroClube] || []).map(
                      (jogador) => {
                        const marcado = apostaSurpresaAtual.artilheiroNome === jogador;
                        return (
                          <button
                            key={jogador}
                            type="button"
                            disabled={regras.surpresas[divisao]?.bloqueado}
                            onClick={() => atualizarApostaSurpresa('artilheiroNome', jogador)}
                            className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-left text-xs font-bold transition ${
                              marcado
                                ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-md shadow-emerald-950/60'
                                : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-700/80'
                            }`}
                          >
                            <span
                              className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 border ${
                                marcado
                                  ? 'border-slate-950 bg-slate-950 text-emerald-400'
                                  : 'border-slate-500 bg-slate-950'
                              }`}
                            >
                              {marcado && <span className="w-2 h-2 rounded-full bg-emerald-400" />}
                            </span>
                            <span className="truncate">{jogador}</span>
                          </button>
                        );
                      }
                    )}
                  </div>

                  <div className="pt-2 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center gap-2">
                    <span className="text-[11px] text-slate-400 shrink-0">
                      Outro jogador do clube:
                    </span>
                    <input
                      type="text"
                      disabled={regras.surpresas[divisao]?.bloqueado}
                      placeholder="Digite caso não esteja na lista..."
                      value={apostaSurpresaAtual.artilheiroNome || ''}
                      onChange={(e) => atualizarApostaSurpresa('artilheiroNome', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 focus:border-emerald-500 rounded-lg px-3 py-1.5 text-xs font-bold text-white outline-none"
                    />
                  </div>
                </div>
              ) : (
                <div className="p-3 rounded-xl bg-slate-950/60 border border-dashed border-slate-800 text-center text-xs text-slate-400">
                  Selecione acima um clube da Série {divisao} para exibir a relação de jogadores disponíveis.
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs">
                  {hasUnsavedSurpresas ? (
                    <span className="flex items-center gap-1.5 font-bold text-amber-300">
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                      Alterações pendentes nas Apostas Surpresas
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 font-semibold text-slate-400">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      Apostas Surpresas gravadas no perfil de {competidorAtivo?.apelido}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  disabled={!hasUnsavedSurpresas}
                  onClick={handleGravarApostasSurpresas}
                  className={`w-full sm:w-auto flex items-center justify-center gap-2 font-black text-sm px-6 py-3 rounded-xl transition ${
                    hasUnsavedSurpresas
                      ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-950/60 active:scale-95 cursor-pointer'
                      : 'bg-slate-800 text-slate-500 border border-slate-700/80 cursor-not-allowed opacity-75'
                  }`}
                >
                  <Save className="w-4 h-4 stroke-[2.5]" />
                  <span>{hasUnsavedSurpresas ? 'Gravar Palpite' : 'Palpite Gravado'}</span>
                </button>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3">
              <h3 className="font-extrabold text-sm sm:text-base text-white flex items-center gap-2">
                <Eye className="w-4 h-4 text-sky-400" />
                <span>Palpites Gravados da Galera (Série {divisao} 2027)</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {competidores.map((comp) => {
                  const dados = apostasSurpresas?.[comp.id]?.[divisao];
                  return (
                    <div
                      key={comp.id}
                      className="p-3.5 rounded-xl bg-slate-950/90 border border-slate-800 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {comp.fotoUrl ? (
                            <img
                              src={comp.fotoUrl}
                              alt={comp.nome}
                              className="w-6 h-6 rounded-full object-cover border border-white/20 shrink-0"
                            />
                          ) : (
                            <span
                              className={`w-6 h-6 rounded-full bg-gradient-to-br ${comp.corAvatar} flex items-center justify-center text-[11px] font-black text-white`}
                            >
                              {comp.nome.charAt(0)}
                            </span>
                          )}
                          <span className="font-bold text-sm text-white">{comp.nome}</span>
                        </div>
                        <span className="text-[11px] text-slate-400">
                          Artilheiro:{' '}
                          <strong className="text-emerald-400">
                            {dados?.artilheiroNome
                              ? `${dados.artilheiroNome}${
                                  dados.artilheiroClube && mapaClubes[dados.artilheiroClube]
                                    ? ` (${mapaClubes[dados.artilheiroClube].nome})`
                                    : ''
                                }`
                              : '—'}
                          </strong>
                        </span>
                      </div>

                      <div className="grid grid-cols-4 gap-1.5 text-center">
                        {[
                          { pos: '1º', id: dados?.primeiro, cor: 'text-amber-400' },
                          { pos: '2º', id: dados?.segundo, cor: 'text-slate-300' },
                          { pos: '3º', id: dados?.terceiro, cor: 'text-orange-400' },
                          { pos: '4º', id: dados?.quarto, cor: 'text-emerald-400' }
                        ].map((item) => (
                          <div
                            key={item.pos}
                            className="bg-slate-900 border border-slate-800 rounded-lg py-2 px-1 flex flex-col items-center gap-1"
                          >
                            <span className={`text-[10px] font-black ${item.cor}`}>{item.pos}</span>
                            <EscudoComNome
                              club={mapaClubes[item.id]}
                              size="sm"
                              textClass="text-[10px] font-bold text-slate-200"
                            />
                          </div>
                        ))}
                      </div>

                      <div className="pt-2 border-t border-slate-800/80 space-y-1.5">
                        <span className="block text-[10px] font-bold uppercase text-red-400">
                          Rebaixados (Z4):
                        </span>
                        <div className="grid grid-cols-4 gap-1.5">
                          {(dados?.rebaixados || []).map((rebId, i) => (
                            <div
                              key={i}
                              className="bg-red-950/30 border border-red-900/40 rounded-lg py-1.5 px-1 flex flex-col items-center"
                            >
                              <EscudoComNome
                                club={mapaClubes[rebId]}
                                size="sm"
                                textClass="text-[9px] font-bold text-red-200"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ABA 5: RANKING CONSOLIDADO DOS COMPETIDORES */}
        {abaAtiva === 'ranking' && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-amber-950/30 border border-amber-500/30 rounded-2xl p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-400" />
                  <span className="text-xs font-black uppercase tracking-wider text-amber-400">
                    Classificação Geral do Bolão • Série {divisao} 2027
                  </span>
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${
                    regras.surpresas[divisao]?.turnoEncerrado
                      ? 'bg-purple-500/20 border-purple-500/40 text-purple-300'
                      : 'bg-slate-800 border-slate-700 text-slate-300'
                  }`}
                >
                  {regras.surpresas[divisao]?.turnoEncerrado
                    ? '✓ Apostas Surpresa Somadas'
                    : '⏳ Surpresas somam após o Turno'}
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-black text-white mt-1">
                Ranking Oficial dos Competidores
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Desempate: 1º Placar Exato • 2º Casadinhas • 3º Placar Certo • 4º Gol Certo. Empate total divide o prêmio!
              </p>
            </div>

            <div className="space-y-3">
              {rankingCalculado.map((comp) => {
                const pos = comp.posicaoOficial;
                return (
                  <div
                    key={comp.id}
                    className={`rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition ${
                      pos === 1
                        ? 'bg-gradient-to-r from-amber-500/15 via-slate-900 to-slate-900 border-amber-500/50'
                        : 'bg-slate-900 border-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm shrink-0 ${
                          pos === 1
                            ? 'bg-amber-400 text-slate-950'
                            : pos === 2
                            ? 'bg-slate-300 text-slate-950'
                            : pos === 3
                            ? 'bg-orange-500 text-slate-950'
                            : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        {pos}º
                      </div>
                      {comp.fotoUrl ? (
                        <img
                          src={comp.fotoUrl}
                          alt={comp.nome}
                          className="w-10 h-10 rounded-full object-cover border-2 border-slate-700 shrink-0"
                        />
                      ) : (
                        <span
                          className={`w-10 h-10 rounded-full bg-gradient-to-br ${comp.corAvatar} flex items-center justify-center font-black text-sm text-white shrink-0`}
                        >
                          {comp.nome.charAt(0).toUpperCase()}
                        </span>
                      )}
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-black text-sm sm:text-base text-white">{comp.nome}</span>
                          {comp.empatadoTotal && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[10px] font-black uppercase">
                              Empate • Prêmio Dividido ({comp.qtdEmpatados}x)
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                          <span>
                            Exatos: <strong className="text-emerald-400">{comp.acertosExatos}</strong>
                          </span>
                          <span>•</span>
                          <span>
                            Casadinhas: <strong className="text-sky-400">{comp.acertosCasadinha}</strong>
                          </span>
                          <span>•</span>
                          <span>
                            Placar Certo: <strong className="text-slate-200">{comp.acertosPlacarCerto}</strong>
                          </span>
                          <span>•</span>
                          <span>
                            Gols: <strong className="text-slate-300">{comp.acertosGolCerto}</strong>
                          </span>
                          <span>•</span>
                          <span>
                            Extra: <strong className="text-amber-400">+{comp.ptsBonusDificeis}</strong>
                          </span>
                          <span>•</span>
                          <span>
                            Surpresas:{' '}
                            <strong className="text-purple-400">
                              {comp.aguardandoTurnoSurpresas
                                ? 'Após Turno'
                                : `+${comp.ptsSurpresas}`}
                            </strong>
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800">
                      <button
                        type="button"
                        onClick={() => setCompetidorInspecionado(comp)}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 transition"
                      >
                        <Eye className="w-3.5 h-3.5 text-sky-400" />
                        <span>Ver Ficha</span>
                      </button>
                      <div className="text-right">
                        <div className="text-xl font-black text-emerald-400">{comp.totalGeral}</div>
                        <div className="text-[10px] font-bold uppercase text-slate-500">Pontos</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* GRÁFICOS DE EVOLUÇÃO: CAMPEONATO E RODADA */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-5 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-sky-400" />
                    <span className="text-xs font-black uppercase tracking-wider text-sky-400">
                      Desempenho & Crescimento • Série {divisao} 2027
                    </span>
                  </div>
                  <h3 className="text-base font-black text-white mt-0.5">
                    Evolução ao Longo do Campeonato e na Rodada
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-gradient-to-br from-sky-950/50 to-slate-950 border border-sky-500/40 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-black uppercase text-sky-400">
                      🚀 Maior Evolução no Campeonato
                    </span>
                    <div className="text-sm font-black text-white mt-0.5">
                      {evolucaoCompetidores.maiorEvolucaoCamp?.competidor?.nome || '—'}
                    </div>
                    <p className="text-[11px] text-slate-400">
                      Crescimento acumulado na temporada
                    </p>
                  </div>
                  <div className="px-3 py-1.5 rounded-xl bg-sky-500/20 border border-sky-500/40 text-sky-300 font-black text-sm">
                    +{evolucaoCompetidores.maiorEvolucaoCamp?.ganhoCampeonato || 0} pts
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-gradient-to-br from-emerald-950/50 to-slate-950 border border-emerald-500/40 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-black uppercase text-emerald-400">
                      ⚡ Destaque da {evolucaoCompetidores.destaqueRodada?.rodadaReferencia || 1}ª Rodada
                    </span>
                    <div className="text-sm font-black text-white mt-0.5">
                      {evolucaoCompetidores.destaqueRodada?.competidor?.nome || '—'}
                    </div>
                    <p className="text-[11px] text-slate-400">
                      Maior pontuador na rodada analisada
                    </p>
                  </div>
                  <div className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-black text-sm">
                    +{evolucaoCompetidores.destaqueRodada?.pontosNaRodada || 0} pts
                  </div>
                </div>
              </div>

              <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-white flex items-center gap-1.5">
                    <BarChart3 className="w-4 h-4 text-sky-400" />
                    Evolução Acumulada por Rodada (Campeonato)
                  </span>
                  <span className="text-[10px] text-slate-400">Pts acumulados</span>
                </div>

                {(() => {
                  const coresLinhas = ['#10b981', '#f59e0b', '#a855f7', '#38bdf8', '#f43f5e', '#84cc16'];
                  const rodadas = evolucaoCompetidores.rodadasEixo;
                  const maxVal = evolucaoCompetidores.maxAcumulado;
                  const width = 520;
                  const height = 180;
                  const padX = 36;
                  const padY = 22;
                  const usableW = width - padX * 2;
                  const usableH = height - padY * 2;

                  return (
                    <div className="space-y-3">
                      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-44 overflow-visible">
                        {[0, 0.5, 1].map((f, idx) => {
                          const y = padY + usableH * (1 - f);
                          const valLabel = Math.round(maxVal * f);
                          return (
                            <g key={idx}>
                              <line
                                x1={padX}
                                y1={y}
                                x2={width - padX}
                                y2={y}
                                stroke="#1e293b"
                                strokeDasharray="4 4"
                              />
                              <text
                                x={padX - 8}
                                y={y + 3}
                                textAnchor="end"
                                className="fill-slate-500 text-[10px] font-bold"
                              >
                                {valLabel}
                              </text>
                            </g>
                          );
                        })}

                        {rodadas.map((r, idx) => {
                          const x =
                            rodadas.length === 1
                              ? padX + usableW / 2
                              : padX + (idx / (rodadas.length - 1)) * usableW;
                          return (
                            <text
                              key={r}
                              x={x}
                              y={height - 3}
                              textAnchor="middle"
                              className="fill-slate-400 text-[10px] font-bold"
                            >
                              {r}ª Rod
                            </text>
                          );
                        })}

                        {evolucaoCompetidores.seriesPorCompetidor.map((serie, sIdx) => {
                          const cor = coresLinhas[sIdx % coresLinhas.length];
                          const pontos = serie.historicoRodadas.map((h, idx) => {
                            const x =
                              rodadas.length === 1
                                ? padX + usableW / 2
                                : padX + (idx / (rodadas.length - 1)) * usableW;
                            const y = padY + usableH * (1 - h.acumulado / maxVal);
                            return { x, y, val: h.acumulado };
                          });

                          const pathD = pontos
                            .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`)
                            .join(' ');

                          return (
                            <g key={serie.competidor.id}>
                              {pontos.length > 1 && (
                                <path
                                  d={pathD}
                                  fill="none"
                                  stroke={cor}
                                  strokeWidth="3"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              )}
                              {pontos.map((pt, i) => (
                                <circle
                                  key={i}
                                  cx={pt.x}
                                  cy={pt.y}
                                  r="4.5"
                                  fill={cor}
                                  stroke="#020617"
                                  strokeWidth="1.5"
                                />
                              ))}
                            </g>
                          );
                        })}
                      </svg>

                      <div className="flex flex-wrap items-center gap-3 pt-1 border-t border-slate-800/80">
                        {evolucaoCompetidores.seriesPorCompetidor.map((serie, sIdx) => {
                          const cor = coresLinhas[sIdx % coresLinhas.length];
                          return (
                            <div key={serie.competidor.id} className="flex items-center gap-1.5 text-xs">
                              <span
                                className="w-2.5 h-2.5 rounded-full shrink-0"
                                style={{ backgroundColor: cor }}
                              />
                              <span className="font-bold text-slate-200">{serie.competidor.apelido}</span>
                              <span className="text-[11px] text-slate-400">({serie.totalFinal} pts)</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })()}
              </div>

              <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-white">
                    Pontuação Conquistada na {evolucaoCompetidores.destaqueRodada?.rodadaReferencia || 1}ª Rodada
                  </span>
                  <span className="text-[10px] text-slate-400">Comparativo da rodada</span>
                </div>

                <div className="space-y-2.5">
                  {[...evolucaoCompetidores.seriesPorCompetidor]
                    .sort((a, b) => b.pontosNaRodada - a.pontosNaRodada)
                    .map((serie) => {
                      const pct = Math.min(
                        100,
                        Math.round((serie.pontosNaRodada / evolucaoCompetidores.maxRodada) * 100)
                      );
                      return (
                        <div key={serie.competidor.id} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-slate-200">{serie.competidor.nome}</span>
                            <span className="font-black text-emerald-400">
                              +{serie.pontosNaRodada} pts
                            </span>
                          </div>
                          <div className="w-full h-2.5 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-sky-400 transition-all duration-500"
                              style={{ width: `${Math.max(pct, serie.pontosNaRodada > 0 ? 8 : 2)}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ABA 6: PONTUAÇÃO */}
        {abaAtiva === 'pontuacao' && (
          <div className="space-y-5">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                  <Hash className="w-5 h-5 text-emerald-400" />
                  <span>Pontuação & Resultados Oficiais (Série {divisao} 2027)</span>
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Configure os valores de pontos das partidas, bônus extras, apostas surpresa e lance os placares.
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetarTudo}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-950/70 hover:bg-red-900/70 border border-red-500/40 text-red-200 text-xs font-bold transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restaurar Padrão 2027</span>
              </button>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3">
              <h3 className="font-extrabold text-sm text-white">
                Pontuação das Partidas (Valores Numéricos)
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {[
                  { key: 'placarExato', label: 'Placar Exato' },
                  { key: 'casadinha', label: 'Casadinha' },
                  { key: 'placarCerto', label: 'Placar Certo' },
                  { key: 'golCerto', label: 'Gol Certo' },
                  { key: 'pontuacaoExtra', label: 'Pontuação Extra' }
                ].map((item) => (
                  <div key={item.key} className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                      {item.label}
                    </label>
                    <input
                      type="number"
                      value={regras.partidas?.[item.key] ?? 0}
                      onChange={(e) => {
                        const val = parseInt(e.target.value, 10) || 0;
                        setRegras((prev) => ({
                          ...prev,
                          partidas: {
                            ...prev.partidas,
                            [item.key]: val
                          }
                        }));
                      }}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm font-black text-emerald-400 outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-extrabold text-sm text-white">
                  Pesos das Apostas Surpresa (Série {divisao})
                </h3>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setRegras((prev) => ({
                        ...prev,
                        surpresas: {
                          ...prev.surpresas,
                          [divisao]: {
                            ...prev.surpresas[divisao],
                            turnoEncerrado: !prev.surpresas[divisao].turnoEncerrado
                          }
                        }
                      }))
                    }
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                      regras.surpresas[divisao]?.turnoEncerrado
                        ? 'bg-purple-500/20 border-purple-500/40 text-purple-300'
                        : 'bg-slate-800 border-slate-700 text-slate-300'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>
                      {regras.surpresas[divisao]?.turnoEncerrado
                        ? 'Turno Encerrado (Somando no Ranking)'
                        : 'Liberar Soma Pós-Turno'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setRegras((prev) => ({
                        ...prev,
                        surpresas: {
                          ...prev.surpresas,
                          [divisao]: {
                            ...prev.surpresas[divisao],
                            bloqueado: !prev.surpresas[divisao].bloqueado
                          }
                        }
                      }))
                    }
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                      regras.surpresas[divisao]?.bloqueado
                        ? 'bg-red-500/20 border-red-500/40 text-red-300'
                        : 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                    }`}
                  >
                    {regras.surpresas[divisao]?.bloqueado ? (
                      <>
                        <Lock className="w-3.5 h-3.5" /> Destravar Apostas
                      </>
                    ) : (
                      <>
                        <Unlock className="w-3.5 h-3.5" /> Apostas Abertas
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { key: 'acertoAlvo', label: 'Cada Acerto no Alvo (G4 / Z4)' },
                  { key: 'acertoAleatorio', label: 'Cada Acerto Aleatório (G4 / Z4)' },
                  { key: 'artilheiro', label: 'Artilheiro (No Alvo)' }
                ].map((campo) => (
                  <div key={campo.key} className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                      {campo.label}
                    </label>
                    <input
                      type="number"
                      value={regras.surpresas[divisao]?.[campo.key] ?? 0}
                      onChange={(e) => {
                        const val = parseInt(e.target.value, 10) || 0;
                        setRegras((prev) => ({
                          ...prev,
                          surpresas: {
                            ...prev.surpresas,
                            [divisao]: {
                              ...prev.surpresas[divisao],
                              [campo.key]: val
                            }
                          }
                        }));
                      }}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm font-black text-amber-400 outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3">
              <h3 className="font-extrabold text-sm text-white">
                Placares Oficiais & Jogos com Pontuação Extra (5 por rodada • Série {divisao})
              </h3>
              <div className="space-y-2.5">
                {(partidas[divisao] || []).map((p) => {
                  const mandante = mapaClubes[p.mandante];
                  const visitante = mapaClubes[p.visitante];
                  return (
                    <div
                      key={p.id}
                      className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2 text-xs font-bold text-white">
                        <span>{mandante?.nome}</span>
                        <input
                          type="number"
                          min="0"
                          placeholder="-"
                          value={p.golsMandanteReal ?? ''}
                          onChange={(e) =>
                            atualizarPlacarReal(divisao, p.id, 'golsMandanteReal', e.target.value)
                          }
                          className="w-10 h-8 bg-slate-900 border border-slate-700 rounded text-center font-black text-white"
                        />
                        <span className="text-slate-500">x</span>
                        <input
                          type="number"
                          min="0"
                          placeholder="-"
                          value={p.golsVisitanteReal ?? ''}
                          onChange={(e) =>
                            atualizarPlacarReal(divisao, p.id, 'golsVisitanteReal', e.target.value)
                          }
                          className="w-10 h-8 bg-slate-900 border border-slate-700 rounded text-center font-black text-white"
                        />
                        <span>{visitante?.nome}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <label className="flex items-center gap-1.5 text-xs text-amber-300 font-bold cursor-pointer">
                          <input
                            type="checkbox"
                            checked={p.ehJogoDificil}
                            onChange={() => alternarJogoDificil(divisao, p.id)}
                            className="accent-amber-500"
                          />
                          <span>Extra +</span>
                        </label>
                        <input
                          type="number"
                          min="1"
                          value={p.bonusExtra ?? 3}
                          onChange={(e) => atualizarBonusPartida(divisao, p.id, e.target.value)}
                          className="w-14 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs font-black text-amber-400 text-center"
                        />
                        <span className="text-xs text-slate-400">pts</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3">
              <h3 className="font-extrabold text-sm text-white">
                Gabarito Oficial Final • Apostas Surpresa (Série {divisao})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {[
                  { key: 'primeiro', label: '1º Campeão Oficial' },
                  { key: 'segundo', label: '2º Vice Oficial' },
                  { key: 'terceiro', label: '3º Lugar Oficial' },
                  { key: 'quarto', label: '4º Lugar Oficial' }
                ].map((pos) => (
                  <div key={pos.key}>
                    <label className="block text-slate-400 mb-1">{pos.label}</label>
                    <select
                      value={gabaritoOficial[divisao]?.[pos.key] || ''}
                      onChange={(e) =>
                        setGabaritoOficial((prev) => ({
                          ...prev,
                          [divisao]: {
                            ...prev[divisao],
                            [pos.key]: e.target.value
                          }
                        }))
                      }
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 font-bold text-white"
                    >
                      <option value="">Em aberto...</option>
                      {clubesAtuais.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.nome}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                {[0, 1, 2, 3].map((idx) => (
                  <div key={idx}>
                    <label className="block text-[11px] text-red-400 mb-1">
                      {17 + idx}º Rebaixado Oficial
                    </label>
                    <select
                      value={gabaritoOficial[divisao]?.rebaixados?.[idx] || ''}
                      onChange={(e) => {
                        const novos = [...(gabaritoOficial[divisao]?.rebaixados || ['', '', '', ''])];
                        novos[idx] = e.target.value;
                        setGabaritoOficial((prev) => ({
                          ...prev,
                          [divisao]: {
                            ...prev[divisao],
                            rebaixados: novos
                          }
                        }));
                      }}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-2 text-xs font-bold text-white"
                    >
                      <option value="">Em aberto...</option>
                      {clubesAtuais.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.nome}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <label className="block text-xs text-slate-400 mb-1">
                  Artilheiro Oficial (Série {divisao})
                </label>
                <input
                  type="text"
                  placeholder="Nome oficial do artilheiro..."
                  value={gabaritoOficial[divisao]?.artilheiroNome || ''}
                  onChange={(e) =>
                    setGabaritoOficial((prev) => ({
                      ...prev,
                      [divisao]: {
                        ...prev[divisao],
                        artilheiroNome: e.target.value
                      }
                    }))
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-bold text-white"
                />
              </div>
            </div>
          </div>
        )}

        {/* ABA 7: REGRAS DO BOLÃO (REGULAMENTO OFICIAL COM ENGRENAGEM) */}
        {abaAtiva === 'regras' && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950/30 border border-emerald-500/30 rounded-2xl p-4 sm:p-5">
              <div className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-emerald-400" />
                <span className="text-xs font-black uppercase tracking-wider text-emerald-400">
                  Regulamento Oficial • Bolão do Brasileirão 2027
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-black text-white mt-1">
                Regras do Bolão
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Confira todos os critérios de pontuação, exemplos práticos, apostas surpresa e critérios de desempate.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3.5 text-xs sm:text-sm text-slate-200">
              <h3 className="font-black text-base text-amber-400 uppercase tracking-wide flex items-center gap-2">
                <Hash className="w-4 h-4" />
                <span>• PONTUAÇÃO</span>
              </h3>

              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-800 flex items-center justify-between">
                  <span className="font-extrabold text-white">* Placar exato</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-black text-xs">
                    11 pontos
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-800 flex items-center justify-between">
                  <span className="font-extrabold text-white">* Placar certo</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-200 font-black text-xs">
                    6 pontos
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/90 border border-sky-500/30 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-white">
                      * Casadinha (placar certo + gol certo)
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 border border-sky-500/40 text-sky-300 font-black text-xs">
                      7 pontos
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    <strong className="text-slate-200">Exemplo:</strong> S.Paulo 1x0 Fla (sua aposta). O jogo terminou 2x0 (acertou o resultado + o &quot;0&quot; do Flamengo).
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/90 border border-slate-800 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-white">* Gol certo</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-emerald-300 font-black text-xs">
                      1 ponto
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    <strong className="text-slate-200">Exemplo:</strong> Santos 2x2 Vasco (sua aposta). O jogo terminou 2x0, os gols do Santos valem 1 ponto (independente se foi 2x1, 3x2, 2x0).
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/90 border border-amber-500/30 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-amber-300">* Pontuação extra</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 font-black text-xs">
                      3 pontos
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Essa pontuação acontecerá quando o administrador do app escolher os jogos para que tenha essa pontuação. Dos 10 jogos, 5 serão escolhidos.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3 text-xs sm:text-sm text-slate-200">
              <h3 className="font-black text-base text-purple-400 uppercase tracking-wide flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span>• APOSTAS SURPRESA</span>
              </h3>

              <div className="p-3.5 rounded-xl bg-slate-950/90 border border-purple-500/30 space-y-2.5">
                <p className="text-xs sm:text-sm text-slate-200 font-semibold">
                  Cada apostador escolhe os 4 primeiros e os 4 rebaixados + o artilheiro.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <span className="font-bold text-white">Cada acerto no alvo</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-black text-xs">
                      10 pontos
                    </span>
                  </div>

                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
                    <span className="font-bold text-white">Se acertar aleatório</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-sky-300 font-black text-xs">
                      5 pontos
                    </span>
                  </div>
                </div>

                <p className="text-xs text-amber-300 font-semibold pt-1">
                  * Os pontos das Apostas Surpresa só serão somados após o término do turno.
                </p>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3 text-xs sm:text-sm text-slate-200">
              <h3 className="font-black text-base text-emerald-400 uppercase tracking-wide flex items-center gap-2">
                <Trophy className="w-4 h-4" />
                <span>• CRITÉRIOS DE DESEMPATE</span>
              </h3>

              <div className="p-3.5 rounded-xl bg-slate-950/90 border border-emerald-500/30 space-y-2 text-xs leading-relaxed text-slate-300">
                <p>
                  Se houver empate na pontuação final, o desempate segue esta ordem:
                </p>
                <ol className="list-decimal list-inside space-y-1 font-bold text-white">
                  <li>Quantidade de Placar Exato (11 pts)</li>
                  <li>Quantidade de Casadinhas (7 pts)</li>
                  <li>Quantidade de Placar Certo (6 pts)</li>
                  <li>Quantidade de Gol Certo (1 pt)</li>
                  <li>Pontos nas Apostas Surpresa (somados após o turno)</li>
                </ol>
                <div className="mt-2 p-2.5 rounded-lg bg-amber-950/40 border border-amber-500/30 text-amber-200">
                  <strong>Persistindo o empate em tudo:</strong> os valores da premiação serão somados e divididos igualmente entre os empatados (Ex.: 1º João 789 / 2º Paulo 789).
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* BARRA DE NAVEGAÇÃO INFERIOR FLUTUANTE MODERNA (7 BOTÕES MANTIDOS) */}
      <nav className="fixed bottom-3 inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-full sm:max-w-4xl z-30 bg-[#0c1220]/90 backdrop-blur-2xl border border-white/15 rounded-3xl shadow-[0_18px_45px_rgba(0,0,0,0.85)]">
        <div className="grid grid-cols-7 h-16 px-1">
          {[
            { id: 'partidas', label: 'Partidas', icon: Shield, badge: hasUnsavedPartidas },
            { id: 'classificacao', label: 'Tabela', icon: ListOrdered },
            { id: 'calendario', label: 'Cal. 2027', icon: CalendarDays },
            { id: 'surpresas', label: 'Surpresas', icon: Sparkles, badge: hasUnsavedSurpresas },
            { id: 'ranking', label: 'Ranking', icon: Trophy },
            { id: 'pontuacao', label: 'Pontuação', icon: Hash },
            { id: 'regras', label: 'Regras', icon: Settings }
          ].map((tab) => {
            const Icon = tab.icon;
            const ativa = abaAtiva === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setAbaAtiva(tab.id)}
                className={`flex flex-col items-center justify-center gap-1 rounded-2xl my-1 transition-all relative ${
                  ativa
                    ? 'bg-emerald-500/15 text-emerald-300 shadow-inner'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {ativa && (
                  <span className="absolute top-0.5 w-6 h-1 rounded-full bg-gradient-to-r from-emerald-400 to-teal-300" />
                )}
                <div className="relative">
                  <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${ativa ? 'stroke-[2.5] text-emerald-400' : ''}`} />
                  {tab.badge && (
                    <span className="absolute -top-1 -right-1.5 w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                  )}
                </div>
                <span className="text-[9px] sm:text-[11px] font-extrabold truncate max-w-full px-0.5">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* MODAL: NOVO COMPETIDOR */}
      {modalNovoCompetidor && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-black text-base text-white flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-emerald-400" />
                <span>Cadastrar Competidor</span>
              </h3>
              <button
                onClick={() => setModalNovoCompetidor(false)}
                className="text-slate-400 hover:text-white text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCriarCompetidor} className="space-y-3.5">
              <div className="flex items-center gap-3.5 p-3 rounded-xl bg-slate-950/90 border border-slate-800">
                <div className="relative shrink-0">
                  {novaFoto ? (
                    <img
                      src={novaFoto}
                      alt="Prévia do competidor"
                      className="w-16 h-16 rounded-full object-cover border-2 border-emerald-500"
                    />
                  ) : (
                    <div
                      className={`w-16 h-16 rounded-full bg-gradient-to-br ${novaCor} flex items-center justify-center text-xl font-black text-white border-2 border-slate-700`}
                    >
                      {novoNome ? novoNome.trim().charAt(0).toUpperCase() : <Camera className="w-6 h-6 opacity-80" />}
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="text-xs font-bold text-white">Foto do Perfil</div>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-emerald-400 cursor-pointer transition">
                      <Camera className="w-3.5 h-3.5" />
                      <span>{novaFoto ? 'Trocar Foto' : 'Escolher Foto'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleSelecionarFotoCompetidor}
                        className="hidden"
                      />
                    </label>
                    {novaFoto && (
                      <button
                        type="button"
                        onClick={() => setNovaFoto('')}
                        className="text-[11px] font-bold text-red-400 hover:underline"
                      >
                        Remover
                      </button>
                    )}
                  </div>
                  <p className="text-[10px] text-slate-500">JPG, PNG ou foto da câmera</p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">
                  Nome Completo *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Rafael Silva"
                  value={novoNome}
                  onChange={(e) => setNovoNome(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    Apelido (exibido na barra)
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Rafa"
                    value={novoApelido}
                    onChange={(e) => setNovoApelido(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    Número do Celular
                  </label>
                  <div className="relative">
                    <Phone className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      placeholder="(81) 99999-9999"
                      value={novoCelular}
                      onChange={(e) => setNovoCelular(formatarCelular(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl pl-8 pr-3 py-2.5 text-sm text-white outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                  Cor do Avatar (se não usar foto)
                </label>
                <div className="flex gap-2">
                  {[
                    'from-emerald-500 to-teal-700',
                    'from-amber-500 to-orange-700',
                    'from-purple-500 to-indigo-700',
                    'from-sky-500 to-blue-700',
                    'from-rose-500 to-red-700'
                  ].map((grad) => (
                    <button
                      type="button"
                      key={grad}
                      onClick={() => setNovaCor(grad)}
                      className={`w-8 h-8 rounded-full bg-gradient-to-br ${grad} ${
                        novaCor === grad ? 'ring-2 ring-white scale-110' : 'opacity-70'
                      } transition`}
                    />
                  ))}
                </div>
              </div>

              <div className="pt-2 flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => setModalNovoCompetidor(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black"
                >
                  Salvar Competidor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: NOVA PARTIDA NA TABELA 2027 */}
      {modalNovaPartida && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-black text-base text-white">
                Incluir Partida • Série {divisao} 2027
              </h3>
              <button
                onClick={() => setModalNovaPartida(false)}
                className="text-slate-400 hover:text-white text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAdicionarPartida} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Mandante</label>
                  <select
                    value={novaPartidaForm.mandante}
                    onChange={(e) =>
                      setNovaPartidaForm((p) => ({ ...p, mandante: e.target.value }))
                    }
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-2 text-xs font-bold text-white"
                  >
                    {clubesAtuais.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.nome}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">Visitante</label>
                  <select
                    value={novaPartidaForm.visitante}
                    onChange={(e) =>
                      setNovaPartidaForm((p) => ({ ...p, visitante: e.target.value }))
                    }
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-2 text-xs font-bold text-white"
                  >
                    {clubesAtuais.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.nome}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Rodada</label>
                  <input
                    type="number"
                    min="1"
                    max="38"
                    value={novaPartidaForm.rodada}
                    onChange={(e) => setNovaPartidaForm((p) => ({ ...p, rodada: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-bold text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Data (2027)</label>
                  <input
                    type="date"
                    min="2027-01-01"
                    max="2027-12-31"
                    value={novaPartidaForm.dataIso}
                    onChange={(e) => setNovaPartidaForm((p) => ({ ...p, dataIso: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Horário</label>
                  <input
                    type="time"
                    value={novaPartidaForm.hora}
                    onChange={(e) => setNovaPartidaForm((p) => ({ ...p, hora: e.target.value }))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-2.5 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Estádio</label>
                <input
                  type="text"
                  value={novaPartidaForm.estadio}
                  onChange={(e) =>
                    setNovaPartidaForm((p) => ({ ...p, estadio: e.target.value }))
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/40 flex items-center justify-between gap-2">
                <label className="flex items-center gap-2 text-xs font-bold text-amber-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={novaPartidaForm.ehJogoDificil}
                    onChange={(e) =>
                      setNovaPartidaForm((p) => ({ ...p, ehJogoDificil: e.target.checked }))
                    }
                    className="accent-amber-500 w-4 h-4"
                  />
                  <span>🔥 Marcar como Jogo Extra</span>
                </label>

                {novaPartidaForm.ehJogoDificil && (
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-amber-200">+</span>
                    <input
                      type="number"
                      min="1"
                      value={novaPartidaForm.bonusExtra}
                      onChange={(e) =>
                        setNovaPartidaForm((p) => ({ ...p, bonusExtra: e.target.value }))
                      }
                      className="w-14 bg-slate-950 border border-amber-500/50 rounded-lg px-2 py-1 text-xs font-black text-amber-300 text-center"
                    />
                    <span className="text-xs text-amber-200">pts</span>
                  </div>
                )}
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModalNovaPartida(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-xs font-bold text-slate-300"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black"
                >
                  Adicionar Partida
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: INSPECIONAR APOSTAS SURPRESAS DE UM COMPETIDOR */}
      {competidorInspecionado && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {competidorInspecionado.fotoUrl ? (
                  <img
                    src={competidorInspecionado.fotoUrl}
                    alt={competidorInspecionado.nome}
                    className="w-10 h-10 rounded-full object-cover border-2 border-emerald-500 shrink-0"
                  />
                ) : (
                  <span
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${competidorInspecionado.corAvatar} flex items-center justify-center font-black text-sm text-white shrink-0`}
                  >
                    {competidorInspecionado.nome.charAt(0)}
                  </span>
                )}
                <div>
                  <h3 className="font-black text-base text-white">
                    Ficha de {competidorInspecionado.nome}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Série {divisao} 2027 {competidorInspecionado.celular ? `• ${competidorInspecionado.celular}` : ''}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setCompetidorInspecionado(null)}
                className="text-slate-400 hover:text-white text-sm font-bold"
              >
                ✕
              </button>
            </div>

            {(() => {
              const dados = apostasSurpresas?.[competidorInspecionado.id]?.[divisao];
              return (
                <div className="space-y-3 text-xs">
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2">
                    <div className="font-bold text-amber-400 uppercase">Pódio & G4</div>
                    <div className="grid grid-cols-4 gap-2 pt-1">
                      {[
                        { pos: '1º', id: dados?.primeiro },
                        { pos: '2º', id: dados?.segundo },
                        { pos: '3º', id: dados?.terceiro },
                        { pos: '4º', id: dados?.quarto }
                      ].map((item) => (
                        <div key={item.pos} className="flex flex-col items-center gap-1 bg-slate-900 p-2 rounded-lg">
                          <span className="text-[10px] font-black text-amber-400">{item.pos}</span>
                          <EscudoComNome
                            club={mapaClubes[item.id]}
                            size="sm"
                            textClass="text-[10px] font-bold text-white"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2">
                    <div className="font-bold text-red-400 uppercase">4 Rebaixados (Z4)</div>
                    <div className="grid grid-cols-4 gap-2">
                      {(dados?.rebaixados || []).map((id, idx) => (
                        <div
                          key={idx}
                          className="flex flex-col items-center bg-red-950/40 border border-red-800/40 p-2 rounded-lg"
                        >
                          <EscudoComNome
                            club={mapaClubes[id]}
                            size="sm"
                            textClass="text-[10px] font-bold text-red-200"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-center justify-between">
                    <span className="font-bold text-emerald-400 uppercase">Artilheiro:</span>
                    <div className="flex items-center gap-2">
                      <span className="font-black text-white text-sm">
                        {dados?.artilheiroNome
                          ? `${dados.artilheiroNome}${
                              dados.artilheiroClube && mapaClubes[dados.artilheiroClube]
                                ? ` (${mapaClubes[dados.artilheiroClube].nome})`
                                : ''
                            }`
                          : '—'}
                      </span>
                      {dados?.artilheiroClube && (
                        <ClubCrest club={mapaClubes[dados.artilheiroClube]} size="sm" />
                      )}
                    </div>
                  </div>

                  {competidorInspecionado.detalhesSurpresas?.length > 0 && (
                    <div className="bg-purple-950/30 p-3 rounded-xl border border-purple-500/30 space-y-1">
                      <div className="font-bold text-purple-300">Pontos Surpresas Já Conquistados:</div>
                      {competidorInspecionado.detalhesSurpresas.map((d, i) => (
                        <div key={i} className="flex justify-between text-purple-200">
                          <span>✓ {d.label}</span>
                          <span className="font-bold">+{d.pts} pts</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })()}

            <button
              onClick={() => setCompetidorInspecionado(null)}
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}