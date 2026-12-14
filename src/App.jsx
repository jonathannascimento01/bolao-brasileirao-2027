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
  Volume2,
  VolumeX
} from 'lucide-react';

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
  { indice: 0, nome: 'Janeiro', dias: 31, inicioSemana: 5 },    // 01/01/2027 = Sexta (5)
  { indice: 1, nome: 'Fevereiro', dias: 28, inicioSemana: 1 },  // 01/02/2027 = Segunda (1)
  { indice: 2, nome: 'Março', dias: 31, inicioSemana: 1 },      // 01/03/2027 = Segunda (1)
  { indice: 3, nome: 'Abril', dias: 30, inicioSemana: 4 },      // 01/04/2027 = Quinta (4)
  { indice: 4, nome: 'Maio', dias: 31, inicioSemana: 6 },       // 01/05/2027 = Sábado (6)
  { indice: 5, nome: 'Junho', dias: 30, inicioSemana: 2 },      // 01/06/2027 = Terça (2)
  { indice: 6, nome: 'Julho', dias: 31, inicioSemana: 4 },      // 01/07/2027 = Quinta (4)
  { indice: 7, nome: 'Agosto', dias: 31, inicioSemana: 0 },     // 01/08/2027 = Domingo (0)
  { indice: 8, nome: 'Setembro', dias: 30, inicioSemana: 3 },   // 01/09/2027 = Quarta (3)
  { indice: 9, nome: 'Outubro', dias: 31, inicioSemana: 5 },    // 01/10/2027 = Sexta (5)
  { indice: 10, nome: 'Novembro', dias: 30, inicioSemana: 1 },  // 01/11/2027 = Segunda (1)
  { indice: 11, nome: 'Dezembro', dias: 31, inicioSemana: 3 }   // 01/12/2027 = Quarta (3)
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
      bonusExtra: 8,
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
      bonusExtra: 7,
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
      bonusExtra: 9,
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
      bonusExtra: 8,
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
      bonusExtra: 5,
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
      bonusExtra: 6,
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
      bonusExtra: 10,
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
      bonusExtra: 8,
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
      bonusExtra: 7,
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
      bonusExtra: 5,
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
    placarExato: 10,
    vencedorSaldo: 7,
    vencedorSimples: 5
  },
  surpresas: {
    A: {
      campeao: 50,
      vice: 35,
      terceiro: 25,
      quarto: 20,
      rebaixadoCada: 15,
      bonusZ4Cheio: 30,
      artilheiro: 40,
      bloqueado: false
    },
    B: {
      campeao: 45,
      vice: 30,
      terceiro: 20,
      quarto: 15,
      rebaixadoCada: 12,
      bonusZ4Cheio: 25,
      artilheiro: 35,
      bloqueado: false
    }
  }
};

// Todos os placares iniciam VAZIOS por padrão conforme solicitado
const PALPITES_PARTIDAS_INICIAIS = {};

const SURPRESAS_INICIAIS = {
  comp_1: {
    A: {
      primeiro: 'fla',
      segundo: 'pal',
      terceiro: 'cru',
      quarto: 'bah',
      rebaixados: ['nov', 'vil', 'mir', 'juv'],
      artilheiroNome: 'Pedro',
      artilheiroClube: 'fla'
    },
    B: {
      primeiro: 'int',
      segundo: 'bot',
      terceiro: 'spt',
      quarto: 'cea',
      rebaixados: ['ath', 'inl', 'sbe', 'mar'],
      artilheiroNome: 'Borré',
      artilheiroClube: 'int'
    }
  },
  comp_2: {
    A: {
      primeiro: 'pal',
      segundo: 'fla',
      terceiro: 'cor',
      quarto: 'for',
      rebaixados: ['vil', 'juv', 'cfc', 'nov'],
      artilheiroNome: 'Vitor Roque',
      artilheiroClube: 'pal'
    },
    B: {
      primeiro: 'bot',
      segundo: 'int',
      terceiro: 'goi',
      quarto: 'spt',
      rebaixados: ['sbe', 'inl', 'fer', 'ath'],
      artilheiroNome: 'Igor Jesus',
      artilheiroClube: 'bot'
    }
  },
  comp_3: {
    A: {
      primeiro: 'cru',
      segundo: 'fla',
      terceiro: 'pal',
      quarto: 'sao',
      rebaixados: ['mir', 'vil', 'nov', 'vit'],
      artilheiroNome: 'Kaio Jorge',
      artilheiroClube: 'cru'
    },
    B: {
      primeiro: 'spt',
      segundo: 'cea',
      terceiro: 'int',
      quarto: 'cui',
      rebaixados: ['mar', 'ath', 'inl', 'ope'],
      artilheiroNome: 'Gustavo Coutinho',
      artilheiroClube: 'spt'
    }
  },
  comp_4: {
    A: {
      primeiro: 'fla',
      segundo: 'gre',
      terceiro: 'pal',
      quarto: 'cap',
      rebaixados: ['juv', 'vil', 'nov', 'mir'],
      artilheiroNome: 'Arrascaeta',
      artilheiroClube: 'fla'
    },
    B: {
      primeiro: 'cea',
      segundo: 'int',
      terceiro: 'bot',
      quarto: 'sta',
      rebaixados: ['ath', 'sbe', 'fer', 'inl'],
      artilheiroNome: 'Aylon',
      artilheiroClube: 'cea'
    }
  }
};

const GABARITO_OFICIAL_INICIAL = {
  A: {
    primeiro: 'fla',
    segundo: 'pal',
    terceiro: '',
    quarto: '',
    rebaixados: ['nov', 'vil', '', ''],
    artilheiroNome: 'Pedro'
  },
  B: {
    primeiro: 'int',
    segundo: '',
    terceiro: '',
    quarto: '',
    rebaixados: ['', '', '', ''],
    artilheiroNome: ''
  }
};

const STORAGE_KEY = 'brasileirao_2027_bolao_pro_v3';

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

  // Renderiza o padrão interno fiel ao escudo de cada clube
  const renderPadraoInterno = () => {
    switch (club.id) {
      case 'fla': // Flamengo: Listras horizontais rubro-negras + canto superior esquerdo vermelho com monograma CRF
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
      case 'pal': // Palmeiras: Verde com círculo interno e listras/estrela
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#006437" />
            <circle cx="50" cy="50" r="32" fill="#FFFFFF" />
            <circle cx="50" cy="50" r="26" fill="#006437" />
            <path d="M38 62 V38 H54 C60 38 60 50 54 50 H38" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <polygon points="50,12 52,17 57,17 53,20 54,25 50,22 46,25 47,20 43,17 48,17" fill="#FFD100" />
          </>
        );
      case 'cor': // Corinthians: Fundo branco/preto com âncora e remos estilizados
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#111111" />
            <circle cx="50" cy="50" r="34" fill="#FFFFFF" stroke="#E4002B" strokeWidth="4" />
            <line x1="28" y1="28" x2="72" y2="72" stroke="#E4002B" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="72" y1="28" x2="28" y2="72" stroke="#E4002B" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M50 30 V68 M38 58 C38 68 62 68 62 58 M42 40 H58" fill="none" stroke="#111111" strokeWidth="4.5" strokeLinecap="round" />
          </>
        );
      case 'sao': // São Paulo: Escudo clássico com faixa vermelha, branca e preta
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
      case 'san': // Santos: Listra vertical preta/branca, bola e coroa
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
      case 'vas': // Vasco: Escudo negro com faixa diagonal branca e Cruz de Malta vermelha
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#111111" />
            <polygon points="0,78 78,0 100,0 100,22 22,100 0,100" fill="#FFFFFF" />
            <path d="M50 32 L56 44 L68 50 L56 56 L50 68 L44 56 L32 50 L44 44 Z" fill="#E4002B" />
          </>
        );
      case 'cru': // Cruzeiro: Azul celeste com o Cruzeiro do Sul (5 estrelas brancas)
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
      case 'cam': // Atlético-MG: Listras verticais alvinegras + triângulo superior preto com estrela dourada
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
      case 'gre': // Grêmio: Tricolor azul celeste, preto e branco com bola/faixa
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
      case 'flu': // Fluminense: Listras verticais grená, branco e verde
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#7F1734" />
            <rect x="25" y="0" width="10" height="100" fill="#FFFFFF" />
            <rect x="35" y="0" width="30" height="100" fill="#006633" />
            <rect x="65" y="0" width="10" height="100" fill="#FFFFFF" />
            <circle cx="50" cy="48" r="18" fill="none" stroke="#FFFFFF" strokeWidth="3" />
          </>
        );
      case 'bah': // Bahia: Azul, vermelho e branco com bandeira interna
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#0057B8" />
            <circle cx="50" cy="52" r="33" fill="#FFFFFF" stroke="#E4002B" strokeWidth="5" />
            <rect x="24" y="34" width="26" height="20" fill="#0057B8" />
            <rect x="24" y="56" width="52" height="12" fill="#E4002B" />
            <polygon points="50,8 53,14 60,14 54,18 56,24 50,20 44,24 46,18 40,14 47,14" fill="#FFD100" />
          </>
        );
      case 'for': // Fortaleza: Tricolor azul, vermelho e branco clássico
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#FFFFFF" />
            <rect x="0" y="0" width="100" height="32" fill="#1D4ED8" />
            <polygon points="10,36 47,36 47,88" fill="#DC2626" />
            <polygon points="53,36 90,36 53,88" fill="#1D4ED8" />
            <polygon points="50,6 53,13 60,13 54,17 56,24 50,20 44,24 46,17 40,13 47,13" fill="#FFD100" />
          </>
        );
      case 'cap': // Athletico-PR: Furacão rubro-negro com 4 listras diagonais dinâmicas
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#111111" />
            <polygon points="15,85 45,15 58,15 28,85" fill="#CE181E" />
            <polygon points="36,85 66,15 79,15 49,85" fill="#CE181E" />
            <polygon points="57,85 87,15 98,15 68,85" fill="#CE181E" />
          </>
        );
      case 'cfc': // Coritiba: Globo verde e branco com faixa horizontal
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#006341" />
            <circle cx="50" cy="52" r="34" fill="#FFFFFF" stroke="#006341" strokeWidth="4" />
            <rect x="16" y="42" width="68" height="20" fill="#006341" />
            <polygon points="50,6 53,12 60,12 54,16 56,22 50,18 44,22 46,16 40,12 47,12" fill="#FFD100" />
          </>
        );
      case 'rbb': // RB Bragantino: Escudo branco/vermelho com touros estilizados
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#FFFFFF" />
            <rect x="0" y="0" width="100" height="28" fill="#D4002A" />
            <circle cx="50" cy="58" r="14" fill="#FFD100" />
            <polygon points="22,58 46,48 44,64" fill="#D4002A" />
            <polygon points="78,58 54,48 56,64" fill="#D4002A" />
          </>
        );
      case 'bot': // Botafogo: Escudo preto com estrela solitária branca no centro
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#111111" />
            <polygon
              points="50,24 57,43 77,43 61,55 67,74 50,62 33,74 39,55 23,43 43,43"
              fill="#FFFFFF"
            />
          </>
        );
      case 'int': // Internacional: Vermelho vivo com círculo branco e monograma SCI entrelaçado
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#E4002B" />
            <circle cx="50" cy="50" r="34" fill="#FFFFFF" />
            <circle cx="50" cy="50" r="28" fill="#E4002B" />
            <path d="M50 26 V74 M38 36 C38 28 62 28 62 38 C62 48 38 50 38 60 C38 70 62 70 62 62" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
          </>
        );
      case 'spt': // Sport: Listras horizontais rubro-negras com leão dourado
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
      case 'sta': // Santa Cruz: Listras horizontais vermelho, branco e preto
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#111111" />
            <rect x="0" y="0" width="100" height="32" fill="#D4002A" />
            <rect x="0" y="32" width="100" height="12" fill="#FFFFFF" />
            <rect x="0" y="64" width="100" height="12" fill="#FFFFFF" />
            <rect x="0" y="76" width="100" height="24" fill="#D4002A" />
          </>
        );
      case 'nau': // Náutico: Listras verticais vermelhas e brancas com timbu/remo
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#FFFFFF" />
            <rect x="10" y="0" width="16" height="100" fill="#D4002A" />
            <rect x="42" y="0" width="16" height="100" fill="#D4002A" />
            <rect x="74" y="0" width="16" height="100" fill="#D4002A" />
            <circle cx="50" cy="48" r="20" fill="#FFFFFF" stroke="#D4002A" strokeWidth="4" />
          </>
        );
      case 'cea': // Ceará: Listras verticais alvinegras com estrelas
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#111111" />
            <rect x="20" y="28" width="14" height="72" fill="#FFFFFF" />
            <rect x="43" y="28" width="14" height="72" fill="#FFFFFF" />
            <rect x="66" y="28" width="14" height="72" fill="#FFFFFF" />
            <polygon points="50,6 53,13 60,13 54,17 56,24 50,20 44,24 46,17 40,13 47,13" fill="#FFD100" />
          </>
        );
      case 'goi': // Goiás: Verde esmeralda com círculo branco e monograma G
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#006633" />
            <circle cx="50" cy="50" r="32" fill="#FFFFFF" />
            <circle cx="50" cy="50" r="26" fill="#006633" />
            <path d="M60 40 C52 34 38 38 38 50 C38 62 52 66 60 60 V50 H50" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
          </>
        );
      case 'vil': // Vila Nova: Vermelho vivo com círculo branco e V estilizado
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#E4002B" />
            <circle cx="50" cy="50" r="32" fill="#FFFFFF" />
            <polyline points="36,38 50,66 64,38" fill="none" stroke="#E4002B" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </>
        );
      case 'juv': // Juventude: Listras verticais verde e branco com globo central
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#FFFFFF" />
            <rect x="12" y="0" width="16" height="100" fill="#00843D" />
            <rect x="42" y="0" width="16" height="100" fill="#00843D" />
            <rect x="72" y="0" width="16" height="100" fill="#00843D" />
            <circle cx="50" cy="50" r="22" fill="#FFFFFF" stroke="#00843D" strokeWidth="4" />
          </>
        );
      case 'mir': // Mirassol: Amarelo ouro com faixa e detalhes em verde
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#FFD100" />
            <rect x="0" y="38" width="100" height="24" fill="#007A33" />
            <circle cx="50" cy="50" r="18" fill="#FFD100" stroke="#007A33" strokeWidth="4" />
          </>
        );
      case 'nov': // Novorizontino: Listras horizontais amarelo e preto (Tigre)
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#FFD100" />
            <rect x="0" y="18" width="100" height="16" fill="#111111" />
            <rect x="0" y="50" width="100" height="16" fill="#111111" />
            <rect x="0" y="80" width="100" height="20" fill="#111111" />
          </>
        );
      case 'vit': // Vitória: Listras horizontais vermelho e preto com detalhe dourado
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#111111" />
            <rect x="0" y="0" width="100" height="22" fill="#E4002B" />
            <rect x="0" y="42" width="100" height="20" fill="#E4002B" />
            <rect x="0" y="80" width="100" height="20" fill="#E4002B" />
          </>
        );
      case 'cri': // Criciúma: Tricolor amarelo, preto e branco
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#FFD100" />
            <rect x="0" y="36" width="100" height="14" fill="#FFFFFF" />
            <rect x="0" y="50" width="100" height="50" fill="#111111" />
          </>
        );
      case 'cui': // Cuiabá: Verde e amarelo com faixa diagonal
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#007A33" />
            <polygon points="0,75 75,0 100,0 100,25 25,100 0,100" fill="#FFD100" />
          </>
        );
      case 'cha': // Chapecoense: Verde com círculo branco e monograma ACF
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#007A33" />
            <circle cx="50" cy="52" r="30" fill="#FFFFFF" />
            <circle cx="50" cy="52" r="24" fill="#007A33" />
            <polygon points="50,8 53,14 60,14 54,18 56,24 50,20 44,24 46,18 40,14 47,14" fill="#FFFFFF" />
          </>
        );
      case 'rem': // Remo: Azul marinho intenso com âncora/remo branco
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#00205B" />
            <circle cx="50" cy="50" r="30" fill="none" stroke="#FFFFFF" strokeWidth="4" />
            <line x1="34" y1="34" x2="66" y2="66" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
            <line x1="66" y1="34" x2="34" y2="66" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          </>
        );
      case 'ope': // Operário-PR: Preto com faixa horizontal branca (Fantasma)
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#111111" />
            <rect x="0" y="38" width="100" height="24" fill="#FFFFFF" />
            <circle cx="50" cy="50" r="15" fill="#111111" />
          </>
        );
      case 'fer': // Ferroviária: Grená tradicional com faixa branca
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#7F1D1D" />
            <polygon points="0,78 78,0 100,0 100,22 22,100 0,100" fill="#FFFFFF" />
          </>
        );
      case 'crb': // CRB: Vermelho com faixa diagonal branca
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#D4002A" />
            <polygon points="0,22 22,0 100,78 100,100 78,100 0,22" fill="#FFFFFF" />
          </>
        );
      case 'acg': // Atlético-GO: Listras horizontais rubro-negras com detalhe branco
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#111111" />
            <rect x="0" y="16" width="100" height="16" fill="#D4002A" />
            <rect x="0" y="48" width="100" height="16" fill="#D4002A" />
            <rect x="0" y="80" width="100" height="20" fill="#D4002A" />
            <circle cx="50" cy="50" r="18" fill="#FFFFFF" />
          </>
        );
      case 'bfp': // Botafogo-SP: Tricolor preto, branco e vermelho
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#FFFFFF" />
            <rect x="0" y="0" width="100" height="32" fill="#D4002A" />
            <polygon points="10,36 47,36 47,88" fill="#111111" />
            <polygon points="53,36 90,36 53,88" fill="#D4002A" />
          </>
        );
      case 'mar': // Maringá: Verde, preto e branco
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#007A33" />
            <rect x="30" y="0" width="40" height="100" fill="#111111" />
            <rect x="36" y="0" width="28" height="100" fill="#FFFFFF" />
          </>
        );
      case 'sbe': // São Bernardo: Amarelo e preto moderno
        return (
          <>
            <rect x="0" y="0" width="100" height="100" fill="#FFD100" />
            <polygon points="50,15 85,50 50,85 15,50" fill="#111111" />
            <circle cx="50" cy="50" r="14" fill="#FFD100" />
          </>
        );
      default: // Athletic, Inter de Limeira e demais alvinegros verticais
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

        {/* Interior recortado no formato oficial do escudo */}
        <g clipPath={`url(#${clipId})`}>{renderPadraoInterno()}</g>

        {/* Contorno metálico/branco do escudo */}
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

// Componente combinado: Escudo em cima + Nome do Clube centralizado abaixo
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
// BRASÃO OFICIAL "BOLÃO DO BRASILEIRÃO • EDIÇÃO ESPECIAL 10 ANOS" (2017–2027)
// Preserva 100% da imagem original em alta resolução e elimina o fundo preto
// ============================================================================
const BrasaoOficial10Anos = () => {
  const [indiceFonte, setIndiceFonte] = useState(0);
  const fontesImagem = [
    '/brasao-bolao-2027.jpeg',
    '/Bolão dos Amigos 2027.jpeg',
    '/bolao-dos-amigos-2027.jpeg'
  ];

  const imagemDisponivel = indiceFonte < fontesImagem.length;

  return (
    <div className="relative w-56 h-56 sm:w-72 sm:h-72 flex items-center justify-center select-none">
      {/* Brilho dourado e esmeralda pulsante atrás do brasão recortado */}
      <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-emerald-500/35 via-amber-400/30 to-emerald-400/35 blur-2xl animate-pulse pointer-events-none" />

      {/* Camada principal com física de bandeira tremulando ao vento */}
      <div
        style={{ animation: 'bandeiraTremulando 2.6s ease-in-out infinite' }}
        className="relative w-full h-full flex items-center justify-center drop-shadow-[0_18px_28px_rgba(0,0,0,0.9)]"
      >
        {imagemDisponivel ? (
          <img
            src={fontesImagem[indiceFonte]}
            alt="Bolão do Brasileirão - Edição Especial 10 Anos"
            onError={() => setIndiceFonte((prev) => prev + 1)}
            style={{
              WebkitMaskImage:
                'radial-gradient(circle at 50% 50%, #000 66%, rgba(0,0,0,0.88) 76%, transparent 96%)',
              maskImage:
                'radial-gradient(circle at 50% 50%, #000 66%, rgba(0,0,0,0.88) 76%, transparent 96%)'
            }}
            className="w-full h-full object-contain mix-blend-screen contrast-125 brightness-105"
          />
        ) : (
          /* Fallback vetorial caso o arquivo ainda não tenha sido colocado na pasta public/ */
          <svg viewBox="0 0 400 400" className="w-full h-full overflow-visible">
            <defs>
              <linearGradient id="goldRim" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF3B0" />
                <stop offset="30%" stopColor="#F59E0B" />
                <stop offset="65%" stopColor="#D97706" />
                <stop offset="100%" stopColor="#FDE68A" />
              </linearGradient>
              <linearGradient id="greenGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#16A34A" />
                <stop offset="50%" stopColor="#047857" />
                <stop offset="100%" stopColor="#022C22" />
              </linearGradient>
              <linearGradient id="yellowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="50%" stopColor="#FACC15" />
                <stop offset="100%" stopColor="#CA8A04" />
              </linearGradient>
              <linearGradient id="silverPlayer" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="50%" stopColor="#CBD5E1" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>
              <linearGradient id="darkPlate" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1E293B" />
                <stop offset="100%" stopColor="#020617" />
              </linearGradient>
              <clipPath id="innerCircleBall">
                <circle cx="200" cy="162" r="112" />
              </clipPath>
            </defs>

            <circle cx="200" cy="162" r="144" fill="url(#goldRim)" />
            <circle cx="200" cy="162" r="138" fill="url(#greenGrad)" stroke="#064E3B" strokeWidth="2" />
            <circle cx="200" cy="162" r="117" fill="url(#goldRim)" />

            {[
              { x: 92, y: 120, r: -48 },
              { x: 109, y: 88, r: -36 },
              { x: 135, y: 63, r: -24 },
              { x: 166, y: 47, r: -12 },
              { x: 200, y: 42, r: 0 },
              { x: 234, y: 47, r: 12 },
              { x: 265, y: 63, r: 24 },
              { x: 291, y: 88, r: 36 },
              { x: 308, y: 120, r: 48 },
              { x: 200, y: 26, r: 0 }
            ].map((st, idx) => (
              <polygon
                key={idx}
                points="0,-9 2.6,-3 9,-3 3.8,1 5.8,7.5 0,3.8 -5.8,7.5 -3.8,1 -9,-3 -2.6,-3"
                fill="url(#goldRim)"
                stroke="#78350F"
                strokeWidth="0.8"
                transform={`translate(${st.x}, ${st.y}) rotate(${st.r}) scale(${idx === 9 ? 0.85 : 1.05})`}
              />
            ))}

            <g clipPath="url(#innerCircleBall)">
              <rect x="85" y="45" width="115" height="235" fill="url(#greenGrad)" />
              <rect x="200" y="45" width="115" height="235" fill="url(#yellowGrad)" />
              <path
                d="M120 90 L150 115 L140 155 L105 160 M280 90 L250 115 L260 155 L295 160 M135 205 L165 185 M265 205 L235 185"
                fill="none"
                stroke="rgba(0,0,0,0.22)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>

            <rect
              x="138"
              y="84"
              width="124"
              height="154"
              rx="18"
              fill="url(#goldRim)"
              stroke="#0F172A"
              strokeWidth="2"
            />
            <rect x="143" y="89" width="114" height="144" rx="14" fill="url(#darkPlate)" />

            <path d="M148 102 Q148 94 156 94 L200 94 L200 172 L148 172 Z" fill="url(#yellowGrad)" />
            <path d="M200 94 L244 94 Q252 94 252 102 L252 172 L200 172 Z" fill="url(#greenGrad)" />

            <g fill="url(#silverPlayer)" stroke="#0F172A" strokeWidth="1.5">
              <circle cx="195" cy="107" r="7.5" />
              <path d="M192 116 C184 118 174 126 166 135 L171 140 C178 133 184 129 189 128 L187 146 L173 169 L180 172 L195 153 L206 164 L214 156 L202 144 L204 127 C214 127 226 124 236 120 L234 114 C223 117 211 118 201 116 Z" />
            </g>

            <circle cx="163" cy="164" r="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.8" />
            <polygon points="163,159 167,162 165,167 161,167 159,162" fill="#0F172A" />

            <text x="200" y="191" textAnchor="middle" fill="#FFFFFF" fontSize="14.5" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.5">
              BOLÃO DO
            </text>
            <text x="200" y="208" textAnchor="middle" fill="#E2E8F0" fontSize="14.5" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.4">
              BRASILEIRÃO
            </text>
            <text x="200" y="224" textAnchor="middle" fill="#FACC15" fontSize="10" fontWeight="800" fontFamily="sans-serif" letterSpacing="1.2">
              DESDE 2017
            </text>

            <path
              d="M52 226 Q200 202 348 226 L362 296 Q200 342 38 296 Z"
              fill="url(#goldRim)"
              stroke="#020617"
              strokeWidth="2.5"
            />
            <path d="M59 232 Q200 210 341 232 L353 291 Q200 333 47 291 Z" fill="url(#greenGrad)" />

            <text x="200" y="246" textAnchor="middle" fill="#FFFFFF" fontSize="24" fontWeight="900" fontFamily="sans-serif" letterSpacing="1" stroke="#022C22" strokeWidth="1">
              BOLÃO DO
            </text>
            <text x="200" y="289" textAnchor="middle" fill="url(#silverPlayer)" fontSize="38" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.8" stroke="#020617" strokeWidth="1.5">
              BRASILEIRÃO
            </text>

            <path d="M72 304 Q200 288 328 304 L336 332 Q200 316 64 332 Z" fill="url(#goldRim)" stroke="#78350F" strokeWidth="1.8" />
            <text x="200" y="319" textAnchor="middle" fill="#0F172A" fontSize="14.5" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.8">
              — EDIÇÃO ESPECIAL 10 ANOS —
            </text>

            <circle cx="200" cy="354" r="28" fill="url(#goldRim)" />
            <circle cx="200" cy="354" r="24" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
            <polygon points="200,341 211,349 207,362 193,362 189,349" fill="#0F172A" />
            <polygon points="200,330 207,335 200,339 193,335" fill="#0F172A" />
            <polygon points="222,347 219,356 213,352 215,344" fill="#0F172A" />
            <polygon points="178,347 185,344 187,352 181,356" fill="#0F172A" />
            <polygon points="187,374 185,365 193,364 195,372" fill="#0F172A" />
            <polygon points="213,374 205,372 207,364 215,365" fill="#0F172A" />
          </svg>
        )}

        {/* Onda de Luz / Tecido passando sobre o brasão (efeito vento na bandeira) */}
        <div
          style={{ animation: 'brilhoBandeiraVento 2.6s ease-in-out infinite' }}
          className="absolute inset-0 rounded-full pointer-events-none bg-gradient-to-r from-transparent via-white/20 to-transparent mix-blend-overlay"
        />
      </div>
    </div>
  );
};

// ============================================================================
// FUNÇÃO AUXILIAR: VERIFICA SE UM PLACAR ESTÁ COMPLETAMENTE PREENCHIDO
// ============================================================================
function ehPlacarPreenchido(palpite) {
  if (!palpite) return false;
  const m = palpite.mandante;
  const v = palpite.visitante;
  return (
    m !== '' &&
    m !== null &&
    m !== undefined &&
    !Number.isNaN(Number(m)) &&
    v !== '' &&
    v !== null &&
    v !== undefined &&
    !Number.isNaN(Number(v))
  );
}

// ============================================================================
// FUNÇÃO DE CÁLCULO DA TABELA DE CLASSIFICAÇÃO (CRITÉRIOS OFICIAIS CBF)
// ============================================================================
function calcularTabelaClassificacao(clubes, listaPartidas, modo = 'REAL', palpitesComp = {}) {
  const stats = {};
  clubes.forEach((clube) => {
    stats[clube.id] = {
      clube,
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

    if (modo === 'REAL') {
      if (p.finalizado && p.golsMandanteReal !== null && p.golsVisitanteReal !== null) {
        gm = Number(p.golsMandanteReal);
        gv = Number(p.golsVisitanteReal);
      }
    } else {
      const palpite = palpitesComp?.[p.id];
      if (ehPlacarPreenchido(palpite)) {
        gm = Number(palpite.mandante);
        gv = Number(palpite.visitante);
      }
    }

    if (gm === null || gv === null || Number.isNaN(gm) || Number.isNaN(gv)) {
      return;
    }

    const mandanteStat = stats[p.mandante];
    const visitanteStat = stats[p.visitante];
    if (!mandanteStat || !visitanteStat) return;

    mandanteStat.jogos += 1;
    visitanteStat.jogos += 1;

    mandanteStat.golsPro += gm;
    mandanteStat.golsContra += gv;

    visitanteStat.golsPro += gv;
    visitanteStat.golsContra += gm;

    if (gm > gv) {
      mandanteStat.pontos += 3;
      mandanteStat.vitorias += 1;
      visitanteStat.derrotas += 1;
    } else if (gv > gm) {
      visitanteStat.pontos += 3;
      visitanteStat.vitorias += 1;
      mandanteStat.derrotas += 1;
    } else {
      mandanteStat.pontos += 1;
      visitanteStat.pontos += 1;
      mandanteStat.empates += 1;
      visitanteStat.empates += 1;
    }
  });

  return Object.values(stats)
    .map((item) => {
      const saldoGols = item.golsPro - item.golsContra;
      const aproveitamento =
        item.jogos > 0 ? Math.round((item.pontos / (item.jogos * 3)) * 1000) / 10 : 0;
      return {
        ...item,
        saldoGols,
        aproveitamento
      };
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
// FUNÇÃO DE CÁLCULO DE PONTOS DE UMA PARTIDA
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

  let pontosBase = 0;
  let tipoAcerto = 'Errou';

  if (pm === rm && pv === rv) {
    pontosBase = Number(regrasPartidas.placarExato) || 0;
    tipoAcerto = 'Placar Exato';
  } else if (resultadoPalpite === resultadoReal && saldoPalpite === saldoReal) {
    pontosBase = Number(regrasPartidas.vencedorSaldo) || 0;
    tipoAcerto = 'Vencedor + Saldo';
  } else if (resultadoPalpite === resultadoReal) {
    pontosBase = Number(regrasPartidas.vencedorSimples) || 0;
    tipoAcerto = 'Resultado';
  }

  // Se acertou pelo menos o resultado e é um Jogo Difícil, aplica o bônus extra manual!
  const pontosBonus = pontosBase > 0 && partida.ehJogoDificil ? Number(partida.bonusExtra || 0) : 0;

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
function calcularPontosSurpresas(apostaComp, gabaritoDivisao, pesosDivisao) {
  if (!apostaComp || !gabaritoDivisao || !pesosDivisao) {
    return { total: 0, detalhes: [] };
  }

  let total = 0;
  const detalhes = [];

  if (gabaritoDivisao.primeiro && apostaComp.primeiro === gabaritoDivisao.primeiro) {
    const pts = Number(pesosDivisao.campeao) || 0;
    total += pts;
    detalhes.push({ label: 'Campeão (1º)', pts });
  }
  if (gabaritoDivisao.segundo && apostaComp.segundo === gabaritoDivisao.segundo) {
    const pts = Number(pesosDivisao.vice) || 0;
    total += pts;
    detalhes.push({ label: 'Vice (2º)', pts });
  }
  if (gabaritoDivisao.terceiro && apostaComp.terceiro === gabaritoDivisao.terceiro) {
    const pts = Number(pesosDivisao.terceiro) || 0;
    total += pts;
    detalhes.push({ label: '3º Lugar', pts });
  }
  if (gabaritoDivisao.quarto && apostaComp.quarto === gabaritoDivisao.quarto) {
    const pts = Number(pesosDivisao.quarto) || 0;
    total += pts;
    detalhes.push({ label: '4º Lugar (G4)', pts });
  }

  // Rebaixados (ordem independente dentro do Z4)
  const rebaixadosReaisValidos = (gabaritoDivisao.rebaixados || []).filter(Boolean);
  const rebaixadosApostados = (apostaComp.rebaixados || []).filter(Boolean);
  let acertosZ4 = 0;

  rebaixadosApostados.forEach((clubeId) => {
    if (rebaixadosReaisValidos.includes(clubeId)) {
      acertosZ4 += 1;
    }
  });

  if (acertosZ4 > 0) {
    const ptsZ4 = acertosZ4 * (Number(pesosDivisao.rebaixadoCada) || 0);
    total += ptsZ4;
    detalhes.push({ label: `${acertosZ4}x Rebaixado(s) Z4`, pts: ptsZ4 });

    if (acertosZ4 === 4 && rebaixadosReaisValidos.length === 4) {
      const bonusCheio = Number(pesosDivisao.bonusZ4Cheio) || 0;
      total += bonusCheio;
      detalhes.push({ label: 'Bônus Z4 Cravado', pts: bonusCheio });
    }
  }

  // Artilheiro (comparação case-insensitive)
  const artilheiroReal = (gabaritoDivisao.artilheiroNome || '').trim().toLowerCase();
  const artilheiroAposta = (apostaComp.artilheiroNome || '').trim().toLowerCase();
  if (artilheiroReal && artilheiroAposta && artilheiroReal === artilheiroAposta) {
    const ptsArt = Number(pesosDivisao.artilheiro) || 0;
    total += ptsArt;
    detalhes.push({ label: 'Artilheiro', pts: ptsArt });
  }

  return { total, detalhes };
}

// ============================================================================
// APLICAÇÃO PRINCIPAL
// ============================================================================
export default function App() {
  // Carregamento inicial do LocalStorage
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

  const [divisao, setDivisao] = useState('A'); // 'A' ou 'B'
  const [abaAtiva, setAbaAtiva] = useState('partidas'); // 'partidas' | 'classificacao' | 'calendario' | 'surpresas' | 'ranking' | 'admin'
  const [competidores, setCompetidores] = useState(savedData?.competidores || COMPETIDORES_INICIAIS);
  const [competidorAtivoId, setCompetidorAtivoId] = useState(
    savedData?.competidorAtivoId || COMPETIDORES_INICIAIS[0].id
  );
  const [partidas, setPartidas] = useState(savedData?.partidas || PARTIDAS_INICIAIS);

  // Estado GRAVADO (persistido no localStorage e usado no Ranking oficial)
  const [palpitesPartidas, setPalpitesPartidas] = useState(
    savedData?.palpitesPartidas || PALPITES_PARTIDAS_INICIAIS
  );
  const [apostasSurpresas, setApostasSurpresas] = useState(
    savedData?.apostasSurpresas || SURPRESAS_INICIAIS
  );

  // Estado RASCUNHO (draft em edição antes de clicar em "Gravar Palpite")
  const [draftPalpitesPartidas, setDraftPalpitesPartidas] = useState(
    savedData?.palpitesPartidas || PALPITES_PARTIDAS_INICIAIS
  );
  const [draftApostasSurpresas, setDraftApostasSurpresas] = useState(
    savedData?.apostasSurpresas || SURPRESAS_INICIAIS
  );

  // Flags explícitas de alterações não gravadas ("dirty state")
  const [hasUnsavedPartidas, setHasUnsavedPartidas] = useState(false);
  const [hasUnsavedSurpresas, setHasUnsavedSurpresas] = useState(false);

  const [regras, setRegras] = useState(savedData?.regras || REGRAS_INICIAIS);
  const [gabaritoOficial, setGabaritoOficial] = useState(
    savedData?.gabaritoOficial || GABARITO_OFICIAL_INICIAL
  );

  // Estados de UI / Modais / Filtros de Calendário 2027 e Classificação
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
    bonusExtra: 6
  });

  const [competidorInspecionado, setCompetidorInspecionado] = useState(null);
  const [mesCalendario2027, setMesCalendario2027] = useState(0);
  const [dataSelecionadaCalendario, setDataSelecionadaCalendario] = useState('2027-01-27');
  const [filtroRodadaPartidas, setFiltroRodadaPartidas] = useState(1);
  const [blocoRodadasInicio, setBlocoRodadasInicio] = useState(1);
  const [filtroDataPartidas, setFiltroDataPartidas] = useState('');
  const [modoClassificacao, setModoClassificacao] = useState('SIMULADA');

  // Estado da animação de abertura (Splash Screen temática Futebol / Torcida / Brasileirão 2027)
  const [mostrarAbertura, setMostrarAbertura] = useState(true);
  const [saindoAbertura, setSaindoAbertura] = useState(false);
  const [somTorcidaAtivo, setSomTorcidaAtivo] = useState(true);
  const [audioBloqueado, setAudioBloqueado] = useState(false);
  const audioCtxRef = React.useRef(null);
  const audioIntervalRef = React.useRef(null);
  const audioHtmlRef = React.useRef(null);

  // Lista rápida de artilheiros sugeridos com vínculo automático ao clube
  const ARTILHEIROS_SUGERIDOS = useMemo(
    () => ({
      A: [
        { nome: 'Pedro', clube: 'fla' },
        { nome: 'Arrascaeta', clube: 'fla' },
        { nome: 'Vitor Roque', clube: 'pal' },
        { nome: 'Estêvão', clube: 'pal' },
        { nome: 'Kaio Jorge', clube: 'cru' },
        { nome: 'Hulk', clube: 'cam' },
        { nome: 'Yuri Alberto', clube: 'cor' },
        { nome: 'Memphis Depay', clube: 'cor' },
        { nome: 'Calleri', clube: 'sao' },
        { nome: 'Lucas Moura', clube: 'sao' },
        { nome: 'Neymar', clube: 'san' },
        { nome: 'Vegetti', clube: 'vas' },
        { nome: 'Cano', clube: 'flu' },
        { nome: 'Braithwaite', clube: 'gre' },
        { nome: 'Luciano Rodríguez', clube: 'bah' },
        { nome: 'Lucero', clube: 'for' }
      ],
      B: [
        { nome: 'Borré', clube: 'int' },
        { nome: 'Enner Valencia', clube: 'int' },
        { nome: 'Igor Jesus', clube: 'bot' },
        { nome: 'Savarino', clube: 'bot' },
        { nome: 'Gustavo Coutinho', clube: 'spt' },
        { nome: 'Lucas Lima', clube: 'spt' },
        { nome: 'Aylon', clube: 'cea' },
        { nome: 'Erick Pulga', clube: 'cea' },
        { nome: 'Paulo Baya', clube: 'goi' },
        { nome: 'Isidro Pitta', clube: 'cui' },
        { nome: 'Bolasie', clube: 'cri' },
        { nome: 'Anselmo Ramon', clube: 'crb' }
      ]
    }),
    []
  );

  const pararSomTorcida = () => {
    try {
      if (audioIntervalRef.current) {
        clearInterval(audioIntervalRef.current);
        audioIntervalRef.current = null;
      }
      if (audioHtmlRef.current) {
        audioHtmlRef.current.pause();
        audioHtmlRef.current.currentTime = 0;
        audioHtmlRef.current = null;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      if (audioCtxRef.current) {
        const ctx = audioCtxRef.current;
        audioCtxRef.current = null;
        if (ctx.state !== 'closed') {
          ctx.close().catch(() => {});
        }
      }
    } catch (e) {
      console.error('Erro ao encerrar áudio:', e);
    }
  };

  // Sintetizador musical de Canto de Torcida ("Pula, sai do chão, esse é o grupo do Bolão!") + Explosão de Aplausos (5 min)
  const iniciarSintetizadorEstadio = () => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();
    audioCtxRef.current = ctx;

    if (ctx.state === 'suspended') {
      ctx.resume()
        .then(() => setAudioBloqueado(false))
        .catch(() => setAudioBloqueado(true));
    }

    if (ctx.state === 'suspended') {
      setAudioBloqueado(true);
    } else {
      setAudioBloqueado(false);
    }

    const now = ctx.currentTime;
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.01, now);
    masterGain.gain.linearRampToValueAtTime(0.85, now + 0.6);
    masterGain.connect(ctx.destination);

    // 1. Camada contínua de vozes e palmas de estádio lotado
    const bufferSec = 6;
    const bufferSize = ctx.sampleRate * bufferSec;
    const crowdBuffer = ctx.createBuffer(2, bufferSize, ctx.sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const data = crowdBuffer.getChannelData(ch);
      for (let i = 0; i < bufferSize; i++) {
        const w1 = Math.random() * 2 - 1;
        const w2 = Math.random() * 2 - 1;
        data[i] = (w1 * 0.5 + w2 * 0.5) * 0.28;
      }
    }

    const crowdSource = ctx.createBufferSource();
    crowdSource.buffer = crowdBuffer;
    crowdSource.loop = true;

    // Filtro de vozes humanas + filtro agudo de aplausos
    const vocalAmbient = ctx.createBiquadFilter();
    vocalAmbient.type = 'bandpass';
    vocalAmbient.frequency.value = 980;
    vocalAmbient.Q.value = 2.0;

    const applauseFilter = ctx.createBiquadFilter();
    applauseFilter.type = 'bandpass';
    applauseFilter.frequency.value = 2500;
    applauseFilter.Q.value = 1.4;

    const vocalAmbientGain = ctx.createGain();
    vocalAmbientGain.gain.value = 0.25;

    const applauseGain = ctx.createGain();
    applauseGain.gain.value = 0.22;

    crowdSource.connect(vocalAmbient);
    crowdSource.connect(applauseFilter);
    vocalAmbient.connect(vocalAmbientGain);
    applauseFilter.connect(applauseGain);
    vocalAmbientGain.connect(masterGain);
    applauseGain.connect(masterGain);
    crowdSource.start(now);

    // Função que toca uma sílaba cantada em coro pela torcida (múltiplas vozes em harmonia + formante vocal)
    const cantarSilabaCoro = (freqHz, duracao, tempoInicio, vogalFreq = 920) => {
      if (!audioCtxRef.current || audioCtxRef.current.state !== 'running') return;
      const vozes = [freqHz * 0.992, freqHz, freqHz * 1.008, freqHz * 0.5]; // coro masculino + feminino + oitava grave

      const formante = audioCtxRef.current.createBiquadFilter();
      formante.type = 'bandpass';
      formante.frequency.setValueAtTime(vogalFreq, tempoInicio);
      formante.Q.value = 2.5;

      const env = audioCtxRef.current.createGain();
      env.gain.setValueAtTime(0.001, tempoInicio);
      env.gain.linearRampToValueAtTime(0.28, tempoInicio + 0.04);
      env.gain.setValueAtTime(0.24, tempoInicio + duracao * 0.72);
      env.gain.exponentialRampToValueAtTime(0.001, tempoInicio + duracao);

      formante.connect(env);
      env.connect(masterGain);

      vozes.forEach((f, idx) => {
        const osc = audioCtxRef.current.createOscillator();
        osc.type = idx % 2 === 0 ? 'sawtooth' : 'triangle';
        osc.frequency.setValueAtTime(f, tempoInicio);
        osc.connect(formante);
        osc.start(tempoInicio);
        osc.stop(tempoInicio + duracao + 0.02);
      });
    };

    // Função que dispara a explosão de torcida vibrando + chuva de aplausos após o canto
    const dispararExplosaoEAplausos = (tempoInicio) => {
      if (!audioCtxRef.current || audioCtxRef.current.state !== 'running') return;
      vocalAmbientGain.gain.cancelScheduledValues(tempoInicio);
      vocalAmbientGain.gain.setValueAtTime(0.3, tempoInicio);
      vocalAmbientGain.gain.linearRampToValueAtTime(0.95, tempoInicio + 0.35);
      vocalAmbientGain.gain.setValueAtTime(0.88, tempoInicio + 2.4);
      vocalAmbientGain.gain.linearRampToValueAtTime(0.25, tempoInicio + 3.6);

      applauseGain.gain.cancelScheduledValues(tempoInicio);
      applauseGain.gain.setValueAtTime(0.25, tempoInicio);
      applauseGain.gain.linearRampToValueAtTime(0.92, tempoInicio + 0.3);
      applauseGain.gain.setValueAtTime(0.85, tempoInicio + 2.5);
      applauseGain.gain.linearRampToValueAtTime(0.22, tempoInicio + 3.6);
    };

    // 2. Melodia & Ritmo da Música de Torcida (Ciclo de 24 tempos = ~5.0 segundos):
    // Tempos 0..4:   "PU - LA, SAI DO CHÃO!"
    // Tempos 6..12:  "ES - SE É O GRU - PO DO BO - LÃO!"
    // Tempos 13..23: TORCIDA FAZENDO BARULHO, GRITANDO E APLAUDINDO FORTE!
    const notasCanto = {
      0: { f: 392.0, d: 0.28, v: 850 },   // PU (Sol4)
      1: { f: 392.0, d: 0.28, v: 980 },   // LA (Sol4)
      2: { f: 440.0, d: 0.24, v: 920 },   // SAI (Lá4)
      3: { f: 392.0, d: 0.22, v: 820 },   // DO (Sol4)
      4: { f: 493.88, d: 0.52, v: 1050 }, // CHÃO! (Si4)

      6: { f: 392.0, d: 0.22, v: 900 },   // ES (Sol4)
      7: { f: 392.0, d: 0.22, v: 900 },   // SE (Sol4)
      8: { f: 440.0, d: 0.22, v: 950 },   // É O (Lá4)
      9: { f: 493.88, d: 0.26, v: 850 },  // GRU (Si4)
      10: { f: 493.88, d: 0.22, v: 850 }, // PO DO (Si4)
      11: { f: 523.25, d: 0.26, v: 820 }, // BO (Dó5)
      12: { f: 587.33, d: 0.65, v: 1120 } // LÃO!! (Ré5)
    };

    let step = 0;
    const executarPassoMusical = () => {
      if (!audioCtxRef.current || audioCtxRef.current.state !== 'running') return;
      const t = audioCtxRef.current.currentTime;
      const posCiclo = step % 24;

      // Bumbo da charanga + palmas marcando o ritmo da arquibancada
      const bumboAtivo =
        posCiclo <= 12
          ? [0, 2, 4, 6, 8, 10, 12].includes(posCiclo)
          : posCiclo % 2 === 0;

      if (bumboAtivo) {
        const kick = audioCtxRef.current.createOscillator();
        const kickGain = audioCtxRef.current.createGain();
        kick.type = 'sine';
        kick.frequency.setValueAtTime(125, t);
        kick.frequency.exponentialRampToValueAtTime(44, t + 0.15);
        kickGain.gain.setValueAtTime(0.32, t);
        kickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.17);
        kick.connect(kickGain);
        kickGain.connect(masterGain);
        kick.start(t);
        kick.stop(t + 0.18);
      }

      // Palmas ritmadas da torcida
      const clapBuf = audioCtxRef.current.createBuffer(
        1,
        audioCtxRef.current.sampleRate * 0.075,
        audioCtxRef.current.sampleRate
      );
      const clapData = clapBuf.getChannelData(0);
      for (let j = 0; j < clapData.length; j++) {
        clapData[j] = (Math.random() * 2 - 1) * Math.exp(-j / (clapData.length * 0.35));
      }
      const clapSrc = audioCtxRef.current.createBufferSource();
      clapSrc.buffer = clapBuf;
      const cFilter = audioCtxRef.current.createBiquadFilter();
      cFilter.type = 'bandpass';
      cFilter.frequency.value = 2100;
      const cGain = audioCtxRef.current.createGain();
      cGain.gain.setValueAtTime(posCiclo >= 13 ? 0.34 : 0.18, t);
      cGain.gain.exponentialRampToValueAtTime(0.001, t + 0.075);
      clapSrc.connect(cFilter);
      cFilter.connect(cGain);
      cGain.connect(masterGain);
      clapSrc.start(t);

      // Canta a nota correspondente da música da torcida
      if (notasCanto[posCiclo]) {
        const nota = notasCanto[posCiclo];
        cantarSilabaCoro(nota.f, nota.d, t, nota.v);
      }

      // No tempo 13, logo após cantar "...DO BOLÃO!", a torcida explode em gritos e aplausos!
      if (posCiclo === 13) {
        dispararExplosaoEAplausos(t);
      }

      step += 1;
    };

    executarPassoMusical();
    audioIntervalRef.current = setInterval(executarPassoMusical, 210);
  };

  // Inicia áudio da torcida (tenta primeiro arquivo local /torcida.mp3 em loop e usa o sintetizador de estádio como garantia)
  const iniciarSomTorcida = () => {
    if (!somTorcidaAtivo) return;
    try {
      pararSomTorcida();

      const audioEl = new Audio('/torcida.mp3');
      audioEl.loop = true;
      audioEl.volume = 0.85;
      audioHtmlRef.current = audioEl;

      audioEl
        .play()
        .then(() => {
          setAudioBloqueado(false);
        })
        .catch(() => {
          // Se não houver /torcida.mp3 na pasta public/ ou precisar de clique, ativa o sintetizador de estádio lotado
          audioHtmlRef.current = null;
          iniciarSintetizadorEstadio();
        });
    } catch (e) {
      iniciarSintetizadorEstadio();
    }
  };

  const encerrarAbertura = () => {
    pararSomTorcida();
    setSaindoAbertura(true);
    setTimeout(() => {
      setMostrarAbertura(false);
      setSaindoAbertura(false);
    }, 550);
  };

  useEffect(() => {
    if (!mostrarAbertura) {
      pararSomTorcida();
      return;
    }

    iniciarSomTorcida();

    const desbloquearComInteracao = () => {
      if (audioHtmlRef.current && audioHtmlRef.current.paused) {
        audioHtmlRef.current.play().then(() => setAudioBloqueado(false)).catch(() => {});
      }
      if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume().then(() => setAudioBloqueado(false)).catch(() => {});
      }
    };

    window.addEventListener('pointerdown', desbloquearComInteracao, { once: true });

    // Duração de 5 segundos (5.000 ms) de música de torcida e abertura até entrar automaticamente em campo
    const timer = setTimeout(() => {
      encerrarAbertura();
    }, 5000);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('pointerdown', desbloquearComInteracao);
      pararSomTorcida();
    };
  }, [mostrarAbertura]);

  // Persistência automática no LocalStorage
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

  // Clubes da divisão atual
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
  // MANIPULADORES DE PALPITES DE PARTIDAS (RASCUNHO + GRAVAR + LIMPAR RODADA)
  // ============================================================================
  const atualizarPalpitePlacar = (partidaId, lado, deltaOuValor, ehAbsoluto = false) => {
    if (!competidorAtivo) return;
    setDraftPalpitesPartidas((prev) => {
      const doComp = prev[competidorAtivo.id] || {};
      const atual = doComp[partidaId] || { mandante: '', visitante: '' };
      let novoValor;

      if (ehAbsoluto) {
        if (deltaOuValor === '' || deltaOuValor === null) {
          novoValor = '';
        } else {
          const parsed = parseInt(deltaOuValor, 10);
          novoValor = Number.isNaN(parsed) ? '' : Math.max(0, Math.min(20, parsed));
        }
      } else {
        // Se o placar estava vazio e clicou '+', inicia em 0; se clicou '-', inicia em 0
        if (atual[lado] === '' || atual[lado] === null || atual[lado] === undefined) {
          novoValor = 0;
        } else {
          const base = Number(atual[lado]) || 0;
          novoValor = Math.max(0, Math.min(20, base + deltaOuValor));
        }
      }

      return {
        ...prev,
        [competidorAtivo.id]: {
          ...doComp,
          [partidaId]: {
            ...atual,
            [lado]: novoValor
          }
        }
      };
    });
    // Qualquer alteração reativa automaticamente o botão "Gravar Palpite"
    setHasUnsavedPartidas(true);
  };

  // Botão "Limpar Apostas": limpa APENAS as apostas da rodada/filtro atual do competidor ativo
  const handleLimparApostasRodada = () => {
    if (!competidorAtivo) return;
    const idsDaRodadaAtual = new Set(partidasFiltradas.map((p) => p.id));

    if (idsDaRodadaAtual.size === 0) {
      mostrarToast('Não há partidas exibidas nesta rodada para limpar.', 'erro');
      return;
    }

    setDraftPalpitesPartidas((prev) => {
      const doComp = { ...(prev[competidorAtivo.id] || {}) };
      idsDaRodadaAtual.forEach((pid) => {
        doComp[pid] = { mandante: '', visitante: '' };
      });
      return {
        ...prev,
        [competidorAtivo.id]: doComp
      };
    });

    // Reativa o botão "Gravar Palpite" para que o usuário confirme a limpeza
    setHasUnsavedPartidas(true);
    const labelRodada =
      filtroDataPartidas
        ? `da data ${filtroDataPartidas.split('-').reverse().join('/')}`
        : filtroRodadaPartidas === 'TODAS'
        ? 'exibidas'
        : `da ${filtroRodadaPartidas}ª Rodada`;
    mostrarToast(`Placares ${labelRodada} limpos! Clique em "Gravar Palpite" para confirmar.`);
  };

  // Botão "Gravar Palpite" (Partidas)
  const handleGravarPalpitesPartidas = () => {
    setPalpitesPartidas(draftPalpitesPartidas);
    setHasUnsavedPartidas(false);
    mostrarToast(`Palpites de partidas gravados para ${competidorAtivo?.nome}!`);
  };

  // Alternar marcação manual de Jogo Difícil diretamente no card ou admin
  const alternarJogoDificil = (div, partidaId) => {
    setPartidas((prev) => ({
      ...prev,
      [div]: prev[div].map((p) =>
        p.id === partidaId ? { ...p, ehJogoDificil: !p.ehJogoDificil } : p
      )
    }));
    mostrarToast('Status de Jogo Difícil atualizado!');
  };

  const atualizarBonusPartida = (div, partidaId, novoBonus) => {
    const val = Math.max(1, parseInt(novoBonus, 10) || 0);
    setPartidas((prev) => ({
      ...prev,
      [div]: prev[div].map((p) =>
        p.id === partidaId ? { ...p, bonusExtra: val } : p
      )
    }));
  };

  const atualizarPlacarReal = (div, partidaId, lado, valor) => {
    setPartidas((prev) => ({
      ...prev,
      [div]: prev[div].map((p) => {
        if (p.id !== partidaId) return p;
        const parsed = valor === '' ? null : Math.max(0, parseInt(valor, 10) || 0);
        const updated = { ...p, [lado]: parsed };
        updated.finalizado = updated.golsMandanteReal !== null && updated.golsVisitanteReal !== null;
        return updated;
      })
    }));
  };

  const handleAdicionarPartida = (e) => {
    e.preventDefault();
    if (novaPartidaForm.mandante === novaPartidaForm.visitante) {
      mostrarToast('Escolha dois clubes diferentes para o confronto.', 'erro');
      return;
    }

    // Formata data ISO (YYYY-MM-DD) para exibição amigável em 2027
    const iso = novaPartidaForm.dataIso || '2027-01-27';
    const [ano, mes, dia] = iso.split('-');
    const dataObj = new Date(Number(ano), Number(mes) - 1, Number(dia));
    const diasSemana = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    const diaSemanaStr = diasSemana[dataObj.getDay()] || 'Qua';
    const dataFormatada = `${diaSemanaStr}, ${dia}/${mes}/${ano} • ${novaPartidaForm.hora || '21:30'}`;

    const nova = {
      id: `${divisao.toLowerCase()}_${Date.now()}`,
      rodada: Number(novaPartidaForm.rodada) || 1,
      dataIso: iso,
      mandante: novaPartidaForm.mandante,
      visitante: novaPartidaForm.visitante,
      data: dataFormatada,
      estadio: novaPartidaForm.estadio || 'Estádio Oficial',
      ehJogoDificil: novaPartidaForm.ehJogoDificil,
      bonusExtra: Number(novaPartidaForm.bonusExtra) || 5,
      golsMandanteReal: null,
      golsVisitanteReal: null,
      finalizado: false
    };
    setPartidas((prev) => ({
      ...prev,
      [divisao]: [...prev[divisao], nova]
    }));
    setModalNovaPartida(false);
    mostrarToast(`Partida agendada para ${dia}/${mes}/2027!`);
  };

  // ============================================================================
  // MANIPULADORES DE APOSTAS SURPRESAS (RASCUNHO + GRAVAR PALPITE)
  // ============================================================================
  const apostaSurpresaAtual = useMemo(() => {
    const base = {
      primeiro: '',
      segundo: '',
      terceiro: '',
      quarto: '',
      rebaixados: ['', '', '', ''],
      artilheiroNome: '',
      artilheiroClube: ''
    };
    return draftApostasSurpresas?.[competidorAtivo?.id]?.[divisao] || base;
  }, [draftApostasSurpresas, competidorAtivo, divisao]);

  const atualizarApostaSurpresa = (campo, valor, indexZ4 = null) => {
    if (!competidorAtivo) return;
    if (regras.surpresas[divisao]?.bloqueado) {
      mostrarToast('As Apostas Surpresas desta divisão estão travadas pelo Admin!', 'erro');
      return;
    }

    setDraftApostasSurpresas((prev) => {
      const compData = prev[competidorAtivo.id] || {};
      const divData = compData[divisao] || {
        primeiro: '',
        segundo: '',
        terceiro: '',
        quarto: '',
        rebaixados: ['', '', '', ''],
        artilheiroNome: '',
        artilheiroClube: ''
      };

      if (campo === 'rebaixados' && indexZ4 !== null) {
        const novosReb = [...(divData.rebaixados || ['', '', '', ''])];
        novosReb[indexZ4] = valor;
        return {
          ...prev,
          [competidorAtivo.id]: {
            ...compData,
            [divisao]: { ...divData, rebaixados: novosReb }
          }
        };
      }

      return {
        ...prev,
        [competidorAtivo.id]: {
          ...compData,
          [divisao]: { ...divData, [campo]: valor }
        }
      };
    });

    // Reativa automaticamente o botão "Gravar Palpite" nas Apostas Surpresas
    setHasUnsavedSurpresas(true);
  };

  const handleGravarApostasSurpresas = () => {
    setApostasSurpresas(draftApostasSurpresas);
    setHasUnsavedSurpresas(false);
    mostrarToast(
      `Apostas Surpresas 2027 (Série ${divisao}) gravadas para ${competidorAtivo?.nome}!`
    );
  };

  // Importar G4 e Z4 da Classificação Simulada para as Apostas Surpresas
  const handleImportarClassificacaoParaSurpresas = (tabelaSimulada) => {
    if (!competidorAtivo || tabelaSimulada.length < 20) return;
    if (regras.surpresas[divisao]?.bloqueado) {
      mostrarToast('As Apostas Surpresas desta divisão estão travadas pelo Admin!', 'erro');
      return;
    }

    setDraftApostasSurpresas((prev) => {
      const compData = prev[competidorAtivo.id] || {};
      const divData = compData[divisao] || {
        primeiro: '',
        segundo: '',
        terceiro: '',
        quarto: '',
        rebaixados: ['', '', '', ''],
        artilheiroNome: '',
        artilheiroClube: ''
      };

      return {
        ...prev,
        [competidorAtivo.id]: {
          ...compData,
          [divisao]: {
            ...divData,
            primeiro: tabelaSimulada[0].clube.id,
            segundo: tabelaSimulada[1].clube.id,
            terceiro: tabelaSimulada[2].clube.id,
            quarto: tabelaSimulada[3].clube.id,
            rebaixados: [
              tabelaSimulada[16].clube.id,
              tabelaSimulada[17].clube.id,
              tabelaSimulada[18].clube.id,
              tabelaSimulada[19].clube.id
            ]
          }
        }
      };
    });

    setHasUnsavedSurpresas(true);
    mostrarToast(
      `Apostas Surpresas 2027 (Série ${divisao}) gravadas para ${competidorAtivo?.nome}!`
    );
  };

  // Validação de clubes duplicados entre G4 e Z4
  const clubesSelecionadosSurpresa = useMemo(() => {
    const g4 = [
      apostaSurpresaAtual.primeiro,
      apostaSurpresaAtual.segundo,
      apostaSurpresaAtual.terceiro,
      apostaSurpresaAtual.quarto
    ].filter(Boolean);
    const z4 = (apostaSurpresaAtual.rebaixados || []).filter(Boolean);
    const todos = [...g4, ...z4];
    const duplicados = todos.filter((item, idx) => todos.indexOf(item) !== idx);
    return { g4, z4, duplicados: [...new Set(duplicados)] };
  }, [apostaSurpresaAtual]);

  // ============================================================================
  // CÁLCULO CONSOLIDADO DO RANKING GERAL (SÉRIE A + SÉRIE B OU POR DIVISÃO)
  // ============================================================================
  const rankingCalculado = useMemo(() => {
    return competidores
      .map((comp) => {
        let ptsJogosBase = 0;
        let ptsBonusDificeis = 0;
        let ptsSurpresas = 0;
        let acertosExatos = 0;

        // Soma pontos das partidas da divisão selecionada
        const listaPartidas = partidas[divisao] || [];
        const palpitesComp = palpitesPartidas[comp.id] || {};

        listaPartidas.forEach((p) => {
          const res = calcularPontosPartida(p, palpitesComp[p.id], regras.partidas);
          ptsJogosBase += res.pontosBase;
          ptsBonusDificeis += res.pontosBonus;
          if (res.tipoAcerto === 'Placar Exato') acertosExatos += 1;
        });

        // Soma pontos das Apostas Surpresas da divisão selecionada
        const surpComp = apostasSurpresas?.[comp.id]?.[divisao];
        const resSurp = calcularPontosSurpresas(
          surpComp,
          gabaritoOficial[divisao],
          regras.surpresas[divisao]
        );
        ptsSurpresas = resSurp.total;

        const totalGeral = ptsJogosBase + ptsBonusDificeis + ptsSurpresas;

        return {
          ...comp,
          ptsJogosBase,
          ptsBonusDificeis,
          ptsSurpresas,
          detalhesSurpresas: resSurp.detalhes,
          acertosExatos,
          totalGeral
        };
      })
      .sort((a, b) => b.totalGeral - a.totalGeral || b.acertosExatos - a.acertosExatos);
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

      // Na última rodada (ou rodada filtrada), acrescenta também as surpresas no total final para refletir o campeonato completo
      const surpComp = apostasSurpresas?.[comp.id]?.[divisao];
      const ptsSurp = calcularPontosSurpresas(
        surpComp,
        gabaritoOficial[divisao],
        regras.surpresas[divisao]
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

  // Tabela de Classificação dinâmica (Real vs Simulada com rascunho atual do competidor)
  const tabelaClassificacao = useMemo(() => {
    const palpitesDoComp = draftPalpitesPartidas?.[competidorAtivo?.id] || {};
    return calcularTabelaClassificacao(
      clubesAtuais,
      partidas[divisao] || [],
      modoClassificacao,
      palpitesDoComp
    );
  }, [clubesAtuais, partidas, divisao, modoClassificacao, draftPalpitesPartidas, competidorAtivo]);

  // Partidas filtradas por rodada/data na aba Partidas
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

  // Avança automaticamente para o próximo bloco de 8 rodadas quando todas as partidas até o fim do bloco atual estiverem finalizadas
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

  // Máscara simples para número de celular (BR)
  const formatarCelular = (valor) => {
    const nums = valor.replace(/\D/g, '').slice(0, 11);
    if (nums.length <= 2) return nums;
    if (nums.length <= 7) return `(${nums.slice(0, 2)}) ${nums.slice(2)}`;
    return `(${nums.slice(0, 2)}) ${nums.slice(2, 7)}-${nums.slice(7)}`;
  };

  // Upload/leitura da foto do competidor em base64 redimensionado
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

  // Cadastrar novo competidor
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

  // Selecionar artilheiro sugerido (ou digitar) marcando automaticamente o clube do jogador
  const handleSelecionarArtilheiro = (nomeJogador) => {
    atualizarApostaSurpresa('artilheiroNome', nomeJogador);
    const listaDiv = ARTILHEIROS_SUGERIDOS[divisao] || [];
    const encontrado = listaDiv.find(
      (jog) => jog.nome.toLowerCase() === nomeJogador.trim().toLowerCase()
    );
    if (encontrado) {
      atualizarApostaSurpresa('artilheiroClube', encontrado.clube);
    }
  };

  // ============================================================================
  // RENDERIZAÇÃO
  // ============================================================================
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans pb-24 selection:bg-emerald-500 selection:text-slate-950">
      {/* ================================================================== */}
      {/* ANIMAÇÃO DE ABERTURA (BRASÃO TREMULANDO, TORCIDA E EFEITO SONORO)  */}
      {/* ================================================================== */}
      {mostrarAbertura && (
        <div
          onClick={() => {
            if (audioBloqueado && somTorcidaAtivo) {
              iniciarSomTorcida();
            }
          }}
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-slate-950 transition-all duration-500 ${
            saindoAbertura ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
          }`}
        >
          <style>{`
            @keyframes estadioSpotlightLeft {
              0%, 100% { transform: rotate(-18deg) scaleY(1); opacity: 0.45; }
              50% { transform: rotate(14deg) scaleY(1.08); opacity: 0.78; }
            }
            @keyframes estadioSpotlightRight {
              0%, 100% { transform: rotate(18deg) scaleY(1); opacity: 0.45; }
              50% { transform: rotate(-14deg) scaleY(1.08); opacity: 0.78; }
            }
            @keyframes bandeiraTremulando {
              0% {
                transform: perspective(700px) rotateY(-8deg) rotateX(2deg) skewY(-1.8deg) scale(0.99);
              }
              25% {
                transform: perspective(700px) rotateY(7deg) rotateX(-2deg) skewY(1.6deg) scale(1.02) translateY(-4px);
              }
              50% {
                transform: perspective(700px) rotateY(-6deg) rotateX(1.5deg) skewY(-1.4deg) scale(1.03) translateY(-6px);
              }
              75% {
                transform: perspective(700px) rotateY(8deg) rotateX(-1.5deg) skewY(1.8deg) scale(1.01) translateY(-3px);
              }
              100% {
                transform: perspective(700px) rotateY(-8deg) rotateX(2deg) skewY(-1.8deg) scale(0.99);
              }
            }
            @keyframes brilhoBandeiraVento {
              0% { transform: translateX(-110%) skewX(-18deg); opacity: 0; }
              45% { opacity: 0.55; }
              100% { transform: translateX(110%) skewX(-18deg); opacity: 0; }
            }
            @keyframes papelPicadoFall {
              0% { transform: translateY(-15vh) rotate(0deg) translateX(0px); opacity: 0; }
              15% { opacity: 1; }
              50% { transform: translateY(45vh) rotate(180deg) translateX(18px); }
              85% { opacity: 1; }
              100% { transform: translateY(105vh) rotate(360deg) translateX(-14px); opacity: 0; }
            }
            @keyframes torcidaWave {
              0%, 100% { transform: translateY(0px) scaleY(1); }
              50% { transform: translateY(-10px) scaleY(1.06); }
            }
            @keyframes bolaEntradaSpin {
              0% { transform: translateX(-140px) translateY(30px) rotate(-540deg) scale(0.4); opacity: 0; }
              60% { transform: translateX(12px) translateY(-14px) rotate(40deg) scale(1.08); opacity: 1; }
              80% { transform: translateX(-4px) translateY(4px) rotate(-10deg) scale(0.97); }
              100% { transform: translateX(0px) translateY(0px) rotate(0deg) scale(1); opacity: 1; }
            }
            @keyframes tituloSlideUp {
              0% { opacity: 0; transform: translateY(22px) scale(0.95); }
              100% { opacity: 1; transform: translateY(0px) scale(1); }
            }
            @keyframes barraProgresso {
              0% { width: 0%; }
              100% { width: 100%; }
            }
          `}</style>

          {/* Botão Superior de Controle de Som da Torcida */}
          <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (somTorcidaAtivo && !audioBloqueado) {
                  setSomTorcidaAtivo(false);
                  pararSomTorcida();
                } else {
                  setSomTorcidaAtivo(true);
                  iniciarSomTorcida();
                }
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-emerald-500/40 text-xs font-bold text-emerald-300 shadow-lg backdrop-blur-md transition"
            >
              {somTorcidaAtivo && !audioBloqueado ? (
                <>
                  <Volume2 className="w-4 h-4 text-emerald-400 animate-pulse" />
                  <span>Torcida ON</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4 text-amber-400" />
                  <span>{audioBloqueado ? 'Toque p/ Som da Torcida' : 'Torcida OFF'}</span>
                </>
              )}
            </button>
          </div>

          {/* Fundo de Gramado Noturno + Holofotes do Estádio */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(16,185,129,0.22)_0%,_rgba(2,6,23,0.96)_70%,_#020617_100%)]" />

          {/* Feixes de Luz dos Refletores */}
          <div
            style={{ animation: 'estadioSpotlightLeft 3.4s ease-in-out infinite' }}
            className="absolute -top-20 left-6 sm:left-1/4 w-44 sm:w-64 h-[130vh] bg-gradient-to-b from-emerald-300/30 via-amber-200/10 to-transparent blur-2xl origin-top pointer-events-none"
          />
          <div
            style={{ animation: 'estadioSpotlightRight 3.4s ease-in-out infinite' }}
            className="absolute -top-20 right-6 sm:right-1/4 w-44 sm:w-64 h-[130vh] bg-gradient-to-b from-amber-300/30 via-emerald-200/10 to-transparent blur-2xl origin-top pointer-events-none"
          />

          {/* Papel Picado / Festa da Torcida (Verde, Amarelo, Azul e Branco) */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[
              { left: '6%', delay: '0s', dur: '2.8s', cor: 'bg-emerald-400', w: 'w-2.5 h-4' },
              { left: '14%', delay: '0.4s', dur: '3.2s', cor: 'bg-amber-400', w: 'w-3 h-2' },
              { left: '22%', delay: '0.2s', dur: '2.6s', cor: 'bg-sky-400', w: 'w-2 h-3.5' },
              { left: '31%', delay: '0.7s', dur: '3.1s', cor: 'bg-white', w: 'w-2.5 h-2.5' },
              { left: '40%', delay: '0.1s', dur: '2.9s', cor: 'bg-emerald-400', w: 'w-3 h-2' },
              { left: '49%', delay: '0.5s', dur: '3.3s', cor: 'bg-amber-300', w: 'w-2 h-4' },
              { left: '58%', delay: '0.3s', dur: '2.7s', cor: 'bg-sky-400', w: 'w-2.5 h-2.5' },
              { left: '67%', delay: '0.6s', dur: '3.0s', cor: 'bg-emerald-300', w: 'w-2 h-3.5' },
              { left: '76%', delay: '0.15s', dur: '2.8s', cor: 'bg-amber-400', w: 'w-3 h-2' },
              { left: '84%', delay: '0.45s', dur: '3.2s', cor: 'bg-white', w: 'w-2 h-3' },
              { left: '92%', delay: '0.25s', dur: '2.9s', cor: 'bg-emerald-400', w: 'w-2.5 h-3.5' }
            ].map((conf, idx) => (
              <span
                key={idx}
                style={{
                  left: conf.left,
                  animation: `papelPicadoFall ${conf.dur} linear ${conf.delay} infinite`
                }}
                className={`absolute top-0 rounded-sm ${conf.w} ${conf.cor} opacity-90 shadow-sm`}
              />
            ))}
          </div>

          {/* Conjunto Central: Brasão Oficial 10 Anos Tremulando + Bola */}
          <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-lg">
            <div className="relative flex items-center justify-center mb-3">
              {/* Brasão Oficial com Efeito de Bandeira ao Vento */}
              <BrasaoOficial10Anos />

              {/* Bola de Futebol entrando girando no canto inferior */}
              <div
                style={{ animation: 'bolaEntradaSpin 1.1s cubic-bezier(0.22, 1, 0.36, 1) forwards' }}
                className="absolute bottom-1 right-1 sm:right-2 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white shadow-2xl border-2 border-slate-900 flex items-center justify-center"
              >
                <svg viewBox="0 0 64 64" className="w-full h-full">
                  <circle cx="32" cy="32" r="30" fill="#FFFFFF" />
                  <polygon points="32,18 43,26 39,39 25,39 21,26" fill="#0f172a" />
                  <polygon points="32,2 40,9 32,14 24,9" fill="#0f172a" />
                  <polygon points="58,22 54,32 46,27 48,18" fill="#0f172a" />
                  <polygon points="6,22 16,18 18,27 10,32" fill="#0f172a" />
                  <polygon points="15,54 12,43 22,41 25,51" fill="#0f172a" />
                  <polygon points="49,54 39,51 42,41 52,43" fill="#0f172a" />
                  <line x1="32" y1="14" x2="32" y2="18" stroke="#0f172a" strokeWidth="2.5" />
                  <line x1="43" y1="26" x2="48" y2="25" stroke="#0f172a" strokeWidth="2.5" />
                  <line x1="21" y1="26" x2="16" y2="25" stroke="#0f172a" strokeWidth="2.5" />
                  <line x1="25" y1="39" x2="21" y2="43" stroke="#0f172a" strokeWidth="2.5" />
                  <line x1="39" y1="39" x2="43" y2="43" stroke="#0f172a" strokeWidth="2.5" />
                </svg>
              </div>
            </div>

            {/* Subtítulos e Badges da Temporada */}
            <div style={{ animation: 'tituloSlideUp 0.85s ease-out forwards' }} className="space-y-1.5">
              <div className="block">
                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-black uppercase tracking-widest">
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  <span>Desde 2017 • Edição Especial 10 Anos</span>
                </span>
              </div>

              <div className="flex items-center justify-center gap-2 text-sm sm:text-base font-extrabold text-amber-300 pt-0.5">
                <span>SÉRIE A</span>
                <span className="text-slate-500">•</span>
                <span>SÉRIE B</span>
                <span className="px-2 py-0.5 rounded bg-amber-400 text-slate-950 text-xs font-black">
                  2027
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                Prepare seus palpites, crave o Pódio, o Z4, o Artilheiro e vença os Jogos Difíceis!
              </p>
            </div>

            {/* Barra de Carregamento + Botão Entrar no Estádio */}
            <div className="w-full max-w-xs mt-4 space-y-2.5">
              <div className="w-full h-2 rounded-full bg-slate-800/90 overflow-hidden border border-slate-700/80">
                <div
                  style={{ animation: 'barraProgresso 5s linear forwards' }}
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-amber-400 to-emerald-400"
                />
              </div>

              <button
                type="button"
                onClick={encerrarAbertura}
                className="w-full py-2.5 px-5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-emerald-950/70 transition active:scale-95"
              >
                Entrar em Campo ⚽
              </button>
            </div>
          </div>

          {/* Silhueta Animada da Torcida Vibrando com Bandeirões na Base */}
          <div className="absolute bottom-0 inset-x-0 pointer-events-none select-none overflow-hidden">
            <svg
              viewBox="0 0 1200 140"
              preserveAspectRatio="none"
              className="w-full h-24 sm:h-32"
              style={{ animation: 'torcidaWave 1.4s ease-in-out infinite' }}
            >
              {/* Bandeirões da Torcida */}
              <polygon points="160,95 130,22 225,38" fill="#10b981" opacity="0.7" />
              <line x1="160" y1="115" x2="130" y2="22" stroke="#e2e8f0" strokeWidth="3" />

              <polygon points="560,90 540,15 645,32" fill="#f59e0b" opacity="0.75" />
              <line x1="560" y1="115" x2="540" y2="15" stroke="#e2e8f0" strokeWidth="3" />

              <polygon points="980,95 1015,20 915,38" fill="#38bdf8" opacity="0.7" />
              <line x1="980" y1="115" x2="1015" y2="20" stroke="#e2e8f0" strokeWidth="3" />

              {/* Onda da Arquibancada e Torcedores com Braços Levantados */}
              <path
                d="M0,140 L0,98 Q60,72 120,96 Q180,68 240,95 Q300,70 360,96 Q420,66 480,94 Q540,68 600,95 Q660,66 720,94 Q780,70 840,96 Q900,68 960,95 Q1020,70 1080,96 Q1140,72 1200,98 L1200,140 Z"
                fill="#064e3b"
                opacity="0.85"
              />
              <path
                d="M0,140 L0,110 Q75,88 150,110 Q225,86 300,110 Q375,88 450,110 Q525,85 600,110 Q675,88 750,110 Q825,86 900,110 Q975,88 1050,110 Q1125,88 1200,110 L1200,140 Z"
                fill="#022c22"
              />
            </svg>
          </div>
        </div>
      )}

      {/* TOAST DE FEEDBACK */}
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-bounce">
          <div
            className={`px-4 py-2.5 rounded-full shadow-2xl border flex items-center gap-2 text-sm font-semibold backdrop-blur-md ${
              toast.tipo === 'erro'
                ? 'bg-red-950/90 border-red-500/60 text-red-200'
                : 'bg-emerald-950/95 border-emerald-500/60 text-emerald-200'
            }`}
          >
            {toast.tipo === 'erro' ? <AlertCircle className="w-4 h-4 text-red-400" /> : <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
            <span>{toast.mensagem}</span>
          </div>
        </div>
      )}

      {/* CABEÇALHO SUPERIOR FIXO (ESTILO BOLÃO ENTRE AMIGOS) */}
      <header className="sticky top-0 z-30 bg-slate-900/95 backdrop-blur-md border-b border-slate-800/90 shadow-lg">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-2">
            {/* Marca do App */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMostrarAbertura(true)}
                title="Rever animação de abertura"
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 hover:from-emerald-400 hover:to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-950/50 border border-emerald-400/30 transition active:scale-95"
              >
                <Trophy className="w-5 h-5 text-slate-950 stroke-[2.5]" />
              </button>
              <div>
                <div className="flex items-center gap-1.5">
                  <h1 className="font-black text-base sm:text-lg tracking-tight text-white">
                    BOLÃO <span className="text-emerald-400">BRASILEIRÃO</span>
                  </h1>
                  <span className="text-[10px] font-black uppercase px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    2027
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">Simulador Oficial • Série A & B 2027</p>
              </div>
            </div>

            {/* Seletor Série A / Série B */}
            <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => {
                  setDivisao('A');
                  setBlocoRodadasInicio(1);
                  setFiltroRodadaPartidas(1);
                  setFiltroDataPartidas('');
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-all ${
                  divisao === 'A'
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-950/60'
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
                className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-all ${
                  divisao === 'B'
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-950/60'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Série B
              </button>
            </div>
          </div>

          {/* Barra de Seleção de Competidor Ativo */}
          <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 shrink-0">
                Palpitando como:
              </span>
              <div className="flex items-center gap-1.5">
                {competidores.map((comp) => {
                  const ativo = comp.id === competidorAtivo?.id;
                  return (
                    <button
                      key={comp.id}
                      onClick={() => setCompetidorAtivoId(comp.id)}
                      className={`flex items-center gap-1.5 pl-1.5 pr-2.5 py-1 rounded-full text-xs font-bold transition-all shrink-0 border ${
                        ativo
                          ? 'bg-slate-800 border-emerald-500 text-white shadow-sm shadow-emerald-950'
                          : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }`}
                    >
                      {comp.fotoUrl ? (
                        <img
                          src={comp.fotoUrl}
                          alt={comp.nome}
                          className="w-5 h-5 rounded-full object-cover border border-white/20 shrink-0"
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
                className="shrink-0 flex items-center gap-1 text-xs font-bold bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 border border-emerald-500/30 px-2.5 py-1.5 rounded-full transition"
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
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 pt-5">
        {/* ================================================================== */}
        {/* ABA 1: PARTIDAS & JOGOS DIFÍCEIS (2027)                            */}
        {/* ================================================================== */}
        {abaAtiva === 'partidas' && (
          <div className="space-y-4">
            {/* Barra de Filtro com 8 Botões de Rodadas (sem barra de rolagem) + Troca Automática ao Fim da 8ª */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1">
                <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0 mr-0.5" />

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
                    className="p-1.5 rounded-xl bg-slate-950 text-slate-300 hover:text-white border border-slate-800 shrink-0"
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
                      // Ao clicar na 8ª rodada do bloco atual, avança automaticamente se já encerrada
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
                    className={`px-2 py-1.5 rounded-xl text-xs font-extrabold transition shrink-0 ${
                      filtroRodadaPartidas === rod && !filtroDataPartidas
                        ? 'bg-emerald-500 text-slate-950 shadow-sm'
                        : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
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
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-950/60 hover:bg-red-900/70 border border-red-500/40 text-red-300 text-xs font-bold transition"
                  title="Limpa os placares desta rodada para o competidor ativo"
                >
                  <Eraser className="w-3.5 h-3.5" />
                  <span>Limpar Apostas</span>
                </button>
              </div>
            </div>

            {/* Lista de Confrontos da Rodada */}
            {partidasFiltradas.length === 0 ? (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center space-y-2">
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
              <div className="space-y-3">
                {partidasFiltradas.map((partida) => {
                  const mandante = mapaClubes[partida.mandante];
                  const visitante = mapaClubes[partida.visitante];

                  // Placar em edição (rascunho) e placar já gravado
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
                      className={`rounded-2xl border transition-all overflow-hidden ${
                        partida.ehJogoDificil
                          ? 'bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/25 border-amber-500/50 shadow-lg shadow-amber-950/20'
                          : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {/* Cabeçalho do Card da Partida */}
                      <div className="px-4 py-2.5 bg-slate-950/60 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <div className="flex items-center gap-2 text-slate-400">
                          <span className="font-extrabold text-slate-200 bg-slate-800 px-2 py-0.5 rounded">
                            {partida.rodada}ª Rod
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-slate-500" />
                            {partida.data}
                          </span>
                          <span className="hidden sm:inline text-slate-600">•</span>
                          <span className="hidden sm:inline text-slate-400">{partida.estadio}</span>
                        </div>

                        {/* Selo Jogo Difícil (Clicável para ativar/desativar manualmente) */}
                        <button
                          type="button"
                          onClick={() => alternarJogoDificil(divisao, partida.id)}
                          title="Clique para marcar/desmarcar como Jogo Difícil"
                          className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full font-extrabold uppercase tracking-wide transition ${
                            partida.ehJogoDificil
                              ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 shadow-sm'
                              : 'bg-slate-800/90 text-slate-400 hover:text-amber-300 border border-slate-700'
                          }`}
                        >
                          <Flame className="w-3 h-3" />
                          <span>
                            {partida.ehJogoDificil
                              ? `Jogo Difícil • +${partida.bonusExtra} pts`
                              : 'Jogo Normal'}
                          </span>
                        </button>
                      </div>

                      {/* Corpo do Card: Mandante x Visitante + Inputs de Placar */}
                      <div className="p-4 flex items-center justify-between gap-2 sm:gap-4">
                        {/* Mandante (Escudo + Nome abaixo) */}
                        <div className="flex-1 flex justify-center">
                          <EscudoComNome
                            club={mandante}
                            size="md"
                            textClass="text-xs sm:text-sm font-extrabold text-white"
                          />
                        </div>

                        {/* Controles de Placar (Vazio por padrão) */}
                        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                          {/* Mandante */}
                          <div className="flex flex-col items-center gap-1">
                            <button
                              type="button"
                              onClick={() => atualizarPalpitePlacar(partida.id, 'mandante', 1)}
                              className="w-8 h-6 rounded-md bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300 active:scale-95 transition"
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
                              className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-slate-950 border-2 border-slate-700 focus:border-emerald-500 text-center text-lg sm:text-xl font-black text-white placeholder:text-slate-600 outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => atualizarPalpitePlacar(partida.id, 'mandante', -1)}
                              className="w-8 h-6 rounded-md bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300 active:scale-95 transition"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="text-slate-500 font-black text-sm">X</span>

                          {/* Visitante */}
                          <div className="flex flex-col items-center gap-1">
                            <button
                              type="button"
                              onClick={() => atualizarPalpitePlacar(partida.id, 'visitante', 1)}
                              className="w-8 h-6 rounded-md bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300 active:scale-95 transition"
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
                              className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-slate-950 border-2 border-slate-700 focus:border-emerald-500 text-center text-lg sm:text-xl font-black text-white placeholder:text-slate-600 outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => atualizarPalpitePlacar(partida.id, 'visitante', -1)}
                              className="w-8 h-6 rounded-md bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300 active:scale-95 transition"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Visitante (Escudo + Nome abaixo) */}
                        <div className="flex-1 flex justify-center">
                          <EscudoComNome
                            club={visitante}
                            size="md"
                            textClass="text-xs sm:text-sm font-extrabold text-white"
                          />
                        </div>
                      </div>

                      {/* Rodapé de Apuração do Card */}
                      <div className="px-4 py-2 bg-slate-950/80 border-t border-slate-800/80 flex items-center justify-between text-xs">
                        {partida.finalizado ? (
                          <>
                            <div className="flex items-center gap-2">
                              <span className="text-slate-400">Oficial:</span>
                              <span className="font-black text-white bg-slate-800 px-2 py-0.5 rounded">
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
                                <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-extrabold text-[11px]">
                                  +{resultadoPts.pontosBonus} 🔥
                                </span>
                              )}
                              <span
                                className={`font-black px-2.5 py-0.5 rounded-full ${
                                  resultadoPts.total > 0
                                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                    : 'bg-slate-800 text-slate-400'
                                }`}
                              >
                                {resultadoPts.total} pts
                              </span>
                            </div>
                          </>
                        ) : (
                          <>
                            <span className="text-slate-400 flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                              Aguardando realização em 2027
                            </span>
                            <span className="text-slate-400 font-semibold">
                              Vale até{' '}
                              <strong className="text-white">
                                {regras.partidas.placarExato +
                                  (partida.ehJogoDificil ? Number(partida.bonusExtra || 0) : 0)}{' '}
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

            {/* BARRA FIXA DE AÇÃO: GRAVAR PALPITE */}
            <div className="sticky bottom-16 z-20 pt-2">
              <div className="bg-slate-900/95 backdrop-blur-md border border-slate-700/90 rounded-2xl p-3 shadow-2xl flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs">
                  {hasUnsavedPartidas ? (
                    <span className="flex items-center gap-1.5 font-bold text-amber-300">
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                      Alterações pendentes nos placares de {competidorAtivo?.apelido}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 font-semibold text-slate-400">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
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
                      ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-950/70 active:scale-95 cursor-pointer'
                      : 'bg-slate-800 text-slate-500 border border-slate-700/80 cursor-not-allowed opacity-75'
                  }`}
                >
                  <Save className="w-4 h-4" />
                  <span>{hasUnsavedPartidas ? 'Gravar Palpite' : 'Palpite Gravado'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================== */}
        {/* NOVA ABA: CLASSIFICAÇÃO SÉRIE A & B 2027 (REAL E SIMULADA)         */}
        {/* ================================================================== */}
        {abaAtiva === 'classificacao' && (
          <div className="space-y-4">
            {/* Legenda das Zonas da Tabela (Pódio, 4º Lugar G4 e Z4) */}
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

            {/* Tabela Completa dos 20 Clubes */}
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

            {/* Botão no Rodapé da Página para Incluir Jogos que Foram Adiados */}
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
                    bonusExtra: 6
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

        {/* ================================================================== */}
        {/* ABA 2: CALENDÁRIO OFICIAL CBF 2027 (JANEIRO A DEZEMBRO 2027)       */}
        {/* ================================================================== */}
        {abaAtiva === 'calendario' && (
          <div className="space-y-5">
            {/* Cabeçalho do Calendário 2027 */}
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

                {/* Resumo das datas-chave A e B */}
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

            {/* Grade Mensal Interativa de 2027 */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4">
              {/* Navegação entre os 12 meses de 2027 */}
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

              {/* Cabeçalho dos dias da semana */}
              <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-slate-400 pt-2 border-t border-slate-800">
                {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((d) => (
                  <div key={d} className="py-1">
                    {d}
                  </div>
                ))}
              </div>

              {/* Dias do Mês */}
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

                          {/* Indicadores coloridos de eventos/jogos no dia */}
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

              {/* Legenda do Calendário */}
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

            {/* Linha do Tempo Oficial da Temporada 2027 */}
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

        {/* ================================================================== */}
        {/* ABA 2: APOSTAS SURPRESAS (PÓDIO, 4º LUGAR, Z4 E ARTILHEIRO)         */}
        {/* ================================================================== */}
        {abaAtiva === 'surpresas' && (
          <div className="space-y-5">
            {/* Cabeçalho das Apostas Surpresas */}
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
                    Pesos especiais definidos pelo administrador. Ficam salvos automaticamente no perfil do competidor.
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

            {/* BLOCO 1: PÓDIO (3 PRIMEIROS) + 4º COLOCADO */}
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

              {/* Cards Visuais do Pódio (1º, 2º e 3º) com Escudo + Nome abaixo */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* 1º LUGAR - CAMPEÃO */}
                <div className="p-3.5 rounded-xl bg-gradient-to-b from-amber-500/20 to-slate-950 border border-amber-500/50 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-black text-amber-400 uppercase">
                      <Trophy className="w-4 h-4" /> 1º Campeão
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[11px] font-extrabold">
                      +{regras.surpresas[divisao]?.campeao} pts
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

                {/* 2º LUGAR - VICE */}
                <div className="p-3.5 rounded-xl bg-gradient-to-b from-slate-400/15 to-slate-950 border border-slate-500/40 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-black text-slate-300 uppercase">
                      <Medal className="w-4 h-4 text-slate-300" /> 2º Vice
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-slate-700/60 text-slate-200 text-[11px] font-extrabold">
                      +{regras.surpresas[divisao]?.vice} pts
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

                {/* 3º LUGAR - BRONZE */}
                <div className="p-3.5 rounded-xl bg-gradient-to-b from-orange-700/20 to-slate-950 border border-orange-600/40 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-black text-orange-400 uppercase">
                      <Medal className="w-4 h-4 text-orange-400" /> 3º Lugar
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-300 text-[11px] font-extrabold">
                      +{regras.surpresas[divisao]?.terceiro} pts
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

              {/* 4º COLOCADO (FECHA O G4) */}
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
                      Vale <strong className="text-emerald-400">+{regras.surpresas[divisao]?.quarto} pts</strong> no fechamento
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

            {/* BLOCO 2: 4 REBAIXADOS (Z4) */}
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
                    +{regras.surpresas[divisao]?.rebaixadoCada} pts/cada
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[11px] font-bold">
                    +{regras.surpresas[divisao]?.bonusZ4Cheio} pts se cravar os 4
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

            {/* BLOCO 3: ARTILHEIRO DO CAMPEONATO */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-sm sm:text-base text-white flex items-center gap-2">
                  <Target className="w-5 h-5 text-emerald-400" />
                  <span>Artilheiro da Série {divisao} 2027</span>
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-extrabold">
                  +{regras.surpresas[divisao]?.artilheiro} pts
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                    Selecione ou Digite o Artilheiro
                  </label>
                  <input
                    type="text"
                    list={`lista-artilheiros-${divisao}`}
                    disabled={regras.surpresas[divisao]?.bloqueado}
                    placeholder="Escolha na lista ou digite o nome..."
                    value={apostaSurpresaAtual.artilheiroNome || ''}
                    onChange={(e) => handleSelecionarArtilheiro(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl px-3.5 py-2.5 text-sm font-bold text-white outline-none"
                  />
                  <datalist id={`lista-artilheiros-${divisao}`}>
                    {(ARTILHEIROS_SUGERIDOS[divisao] || []).map((jog) => (
                      <option key={jog.nome} value={jog.nome}>
                        {jog.nome} ({mapaClubes[jog.clube]?.nome})
                      </option>
                    ))}
                  </datalist>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                    Clube do Artilheiro (marcado automaticamente)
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
                      onChange={(e) => atualizarApostaSurpresa('artilheiroClube', e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 focus:border-emerald-500 rounded-xl px-3 py-2.5 text-xs font-bold text-white outline-none"
                    >
                      <option value="">Selecione o clube...</option>
                      {clubesAtuais.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.nome}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Botão Gravar Palpite das Apostas Surpresas */}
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

            {/* BLOCO 4: RAIO-X DA GALERA (COMPARATIVO RÁPIDO ENTRE TODOS OS COMPETIDORES) */}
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
                            {dados?.artilheiroNome || '—'}
                          </strong>
                        </span>
                      </div>

                      {/* Mini Pódio + 4º com Escudo + Nome Abaixo */}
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

                      {/* Mini Z4 com Escudo + Nome Abaixo */}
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

        {/* ================================================================== */}
        {/* ABA 4: RANKING CONSOLIDADO DOS COMPETIDORES                        */}
        {/* ================================================================== */}
        {abaAtiva === 'ranking' && (
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-amber-950/30 border border-amber-500/30 rounded-2xl p-4 sm:p-5">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-400" />
                <span className="text-xs font-black uppercase tracking-wider text-amber-400">
                  Classificação Geral do Bolão • Série {divisao} 2027
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-black text-white mt-1">
                Ranking Oficial dos Competidores
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Soma os pontos de partidas gravadas, bônus de Jogos Difíceis e Apostas Surpresas apuradas.
              </p>
            </div>

            <div className="space-y-3">
              {rankingCalculado.map((comp, index) => {
                const pos = index + 1;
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
                        <div className="flex items-center gap-2">
                          <span className="font-black text-sm sm:text-base text-white">{comp.nome}</span>
                          {comp.celular && (
                            <span className="text-[11px] text-slate-400 hidden sm:inline">
                              • {comp.celular}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                          <span>Jogos: <strong className="text-slate-200">{comp.ptsJogosBase}</strong></span>
                          <span>•</span>
                          <span>Bônus Difíceis: <strong className="text-amber-400">+{comp.ptsBonusDificeis}</strong></span>
                          <span>•</span>
                          <span>Surpresas: <strong className="text-purple-400">+{comp.ptsSurpresas}</strong></span>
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

            {/* ============================================================== */}
            {/* GRÁFICOS DE EVOLUÇÃO: CAMPEONATO E RODADA                      */}
            {/* ============================================================== */}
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

              {/* Cards de Destaque: Quem Mais Evoluiu no Campeonato e na Rodada */}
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

              {/* Gráfico 1: Evolução Acumulada ao Longo do Campeonato (Linhas SVG) */}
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
                        {/* Linhas de grade horizontais */}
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

                        {/* Rótulos do eixo X (Rodadas) */}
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

                        {/* Curvas de evolução de cada competidor */}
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

                      {/* Legenda dos Competidores */}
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

              {/* Gráfico 2: Desempenho Comparativo na Rodada (Barras Horizontais) */}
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

        {/* ================================================================== */}
        {/* ABA 5: REGRAS, PESOS E PAINEL ADMIN                                */}
        {/* ================================================================== */}
        {abaAtiva === 'admin' && (
          <div className="space-y-5">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                  <Settings className="w-5 h-5 text-emerald-400" />
                  <span>Configuração de Pesos & Resultados (Série {divisao} 2027)</span>
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Defina os pontos das Apostas Surpresas, Jogos Difíceis e lance os placares oficiais.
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

            {/* Pesos das Apostas Surpresas */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-sm text-white">
                  Pesos das Apostas Surpresas (Série {divisao})
                </h3>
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

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { key: 'campeao', label: '1º Campeão' },
                  { key: 'vice', label: '2º Vice' },
                  { key: 'terceiro', label: '3º Lugar' },
                  { key: 'quarto', label: '4º Lugar (G4)' },
                  { key: 'rebaixadoCada', label: 'Rebaixado (cada)' },
                  { key: 'bonusZ4Cheio', label: 'Bônus Z4 Cheio' },
                  { key: 'artilheiro', label: 'Artilheiro' }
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

            {/* Lançamento de Placares Reais & Bônus de Jogos Difíceis */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3">
              <h3 className="font-extrabold text-sm text-white">
                Placares Oficiais & Bônus Manuais (Série {divisao})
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
                          <span>Difícil +</span>
                        </label>
                        <input
                          type="number"
                          min="1"
                          value={p.bonusExtra}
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

            {/* Gabarito Oficial das Apostas Surpresas */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3">
              <h3 className="font-extrabold text-sm text-white">
                Gabarito Oficial Final • Apostas Surpresas (Série {divisao})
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
      </main>

      {/* ================================================================== */}
      {/* BARRA DE NAVEGAÇÃO INFERIOR FIXA (6 ABAS INCLUINDO CLASSIFICAÇÃO)  */}
      {/* ================================================================== */}
      <nav className="fixed bottom-0 inset-x-0 z-30 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 shadow-2xl">
        <div className="max-w-4xl mx-auto grid grid-cols-6 h-16">
          {[
            { id: 'partidas', label: 'Partidas', icon: Shield, badge: hasUnsavedPartidas },
            { id: 'classificacao', label: 'Tabela', icon: ListOrdered },
            { id: 'calendario', label: 'Cal. 2027', icon: CalendarDays },
            { id: 'surpresas', label: 'Surpresas', icon: Sparkles, badge: hasUnsavedSurpresas },
            { id: 'ranking', label: 'Ranking', icon: Trophy },
            { id: 'admin', label: 'Regras', icon: Settings }
          ].map((tab) => {
            const Icon = tab.icon;
            const ativa = abaAtiva === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setAbaAtiva(tab.id)}
                className={`flex flex-col items-center justify-center gap-1 transition relative ${
                  ativa ? 'text-emerald-400' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {ativa && (
                  <span className="absolute top-0 w-8 h-1 rounded-b-full bg-emerald-400" />
                )}
                <div className="relative">
                  <Icon className={`w-5 h-5 ${ativa ? 'stroke-[2.5]' : ''}`} />
                  {tab.badge && (
                    <span className="absolute -top-1 -right-1.5 w-2 h-2 rounded-full bg-amber-400" />
                  )}
                </div>
                <span className="text-[10px] sm:text-[11px] font-bold truncate max-w-full px-0.5">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* ================================================================== */}
      {/* MODAL: NOVO COMPETIDOR                                             */}
      {/* ================================================================== */}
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
              {/* Upload de Foto com Pré-visualização */}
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

              {/* Nome Completo */}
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

              {/* Apelido ao lado do Número do Celular */}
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

              {/* Cor do Avatar (caso não envie foto) */}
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

      {/* ================================================================== */}
      {/* MODAL: NOVA PARTIDA NA TABELA 2027                                 */}
      {/* ================================================================== */}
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
                  <span>🔥 Marcar como Jogo Difícil</span>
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

      {/* ================================================================== */}
      {/* MODAL: INSPECIONAR APOSTAS SURPRESAS DE UM COMPETIDOR              */}
      {/* ================================================================== */}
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
                        {dados?.artilheiroNome || '—'}
                      </span>
                      {dados?.artilheiroClube && (
                        <EscudoComNome
                          club={mapaClubes[dados.artilheiroClube]}
                          size="sm"
                          textClass="text-[9px] font-bold text-slate-300"
                        />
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