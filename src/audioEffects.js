// src/utils/audioEffects.js
// Módulo isolado de áudio (Web Audio API) — não altera apostas nem Supabase
function criarPinkNoiseBuffer(ctx, duracaoSegundos) {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * duracaoSegundos);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.96900 * b2 + white * 0.1538520;
    b3 = 0.86650 * b3 + white * 0.3104856;
    b4 = 0.55000 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.0168980;
    data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.05;
    b6 = white * 0.115926;
  }
  return buffer;
}

function criarWhiteNoiseBuffer(ctx, duracaoSegundos) {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * duracaoSegundos);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

function tocarTorcidaBase(ctx, now, masterGain, duracaoTotal) {
  const pinkBuffer = criarPinkNoiseBuffer(ctx, duracaoTotal + 0.15);
  const whiteBuffer = criarWhiteNoiseBuffer(ctx, 0.08);

  const formantes = [
    { freq: 550, Q: 0.75, ganho: 1.25 },
    { freq: 1100, Q: 0.9, ganho: 0.85 },
    { freq: 2200, Q: 1.1, ganho: 0.42 },
  ];

  formantes.forEach((f) => {
    const src = ctx.createBufferSource();
    src.buffer = pinkBuffer;
    src.playbackRate.value = 0.96 + Math.random() * 0.08;

    const filtro = ctx.createBiquadFilter();
    filtro.type = 'bandpass';
    filtro.frequency.setValueAtTime(f.freq * 0.94, now);
    filtro.frequency.exponentialRampToValueAtTime(f.freq * 1.06, now + 0.25);
    filtro.frequency.exponentialRampToValueAtTime(f.freq * 0.97, now + duracaoTotal);
    filtro.Q.value = f.Q;

    const g = ctx.createGain();
    g.gain.value = f.ganho;

    src.connect(filtro);
    filtro.connect(g);
    g.connect(masterGain);
    src.start(now);
    src.stop(now + duracaoTotal);
  });

  let t = 0.12;
  while (t < duracaoTotal - 0.35) {
    const clapSrc = ctx.createBufferSource();
    clapSrc.buffer = whiteBuffer;

    const clapFilter = ctx.createBiquadFilter();
    clapFilter.type = 'bandpass';
    clapFilter.frequency.value = 1800 + Math.random() * 2400;
    clapFilter.Q.value = 1.8 + Math.random() * 1.2;

    const clapGain = ctx.createGain();
    const pico = (0.04 + Math.random() * 0.09) * Math.max(0.25, 1 - t / duracaoTotal);
    clapGain.gain.setValueAtTime(0.001, now + t);
    clapGain.gain.exponentialRampToValueAtTime(pico, now + t + 0.006);
    clapGain.gain.exponentialRampToValueAtTime(0.001, now + t + 0.045 + Math.random() * 0.025);

    clapSrc.connect(clapFilter);
    clapFilter.connect(clapGain);
    clapGain.connect(masterGain);
    clapSrc.start(now + t);
    clapSrc.stop(now + t + 0.075);

    t += 0.025 + Math.random() * 0.11;
  }
}

function dispararSoproApito(ctx, destino, startTime, duracao, freqBase = 2880) {
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  osc1.type = 'sine';
  osc2.type = 'triangle';

  osc1.frequency.setValueAtTime(freqBase, startTime);
  osc2.frequency.setValueAtTime(freqBase + 22, startTime);
  osc1.frequency.exponentialRampToValueAtTime(freqBase * 1.03, startTime + 0.045);
  osc2.frequency.exponentialRampToValueAtTime((freqBase + 22) * 1.03, startTime + 0.045);

  const trillOsc = ctx.createOscillator();
  trillOsc.type = 'sine';
  trillOsc.frequency.setValueAtTime(28, startTime);

  const trillFreqGain = ctx.createGain();
  trillFreqGain.gain.setValueAtTime(28, startTime);
  trillOsc.connect(trillFreqGain);
  trillFreqGain.connect(osc1.frequency);
  trillFreqGain.connect(osc2.frequency);

  const ampGain = ctx.createGain();
  ampGain.gain.setValueAtTime(0.001, startTime);
  ampGain.gain.exponentialRampToValueAtTime(0.45, startTime + 0.025);
  ampGain.gain.setValueAtTime(0.42, startTime + Math.max(0.04, duracao - 0.08));
  ampGain.gain.exponentialRampToValueAtTime(0.001, startTime + duracao);

  const trillAmpGain = ctx.createGain();
  trillAmpGain.gain.setValueAtTime(0.11, startTime);
  trillOsc.connect(trillAmpGain);
  trillAmpGain.connect(ampGain.gain);

  osc1.connect(ampGain);
  osc2.connect(ampGain);

  const noiseBuffer = criarWhiteNoiseBuffer(ctx, duracao + 0.05);
  const noiseSrc = ctx.createBufferSource();
  noiseSrc.buffer = noiseBuffer;

  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = 'bandpass';
  noiseFilter.frequency.setValueAtTime(2900, startTime);
  noiseFilter.Q.setValueAtTime(3.2, startTime);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.001, startTime);
  noiseGain.gain.exponentialRampToValueAtTime(0.14, startTime + 0.02);
  noiseGain.gain.setValueAtTime(0.11, startTime + Math.max(0.03, duracao - 0.06));
  noiseGain.gain.exponentialRampToValueAtTime(0.001, startTime + duracao);

  noiseSrc.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(destino);
  ampGain.connect(destino);

  osc1.start(startTime);
  osc2.start(startTime);
  trillOsc.start(startTime);
  noiseSrc.start(startTime);

  osc1.stop(startTime + duracao + 0.02);
  osc2.stop(startTime + duracao + 0.02);
  trillOsc.stop(startTime + duracao + 0.02);
  noiseSrc.stop(startTime + duracao + 0.02);
}

/**
 * Toca o efeito sonoro configurado.
 * @param {'apito_gol'|'apito_curto'|'apito_fim'|'apito_torcida'|'torcida'} tipo
 * @param {number} volume valor entre 0 e 1
 */
export function tocarEfeitoSonoro(tipo = 'apito_gol', volume = 0.75) {
  if (volume <= 0) return;

  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(volume, now);
    masterGain.connect(ctx.destination);

    if (tipo === 'apito_gol') {
      dispararSoproApito(ctx, masterGain, now, 1.1, 2900);
      return;
    }
    if (tipo === 'apito_curto') {
      dispararSoproApito(ctx, masterGain, now, 0.35, 2950);
      return;
    }
    if (tipo === 'apito_fim') {
      dispararSoproApito(ctx, masterGain, now, 0.28, 2860);
      dispararSoproApito(ctx, masterGain, now + 0.42, 0.28, 2880);
      dispararSoproApito(ctx, masterGain, now + 0.85, 0.95, 2900);
      return;
    }
    if (tipo === 'apito_torcida') {
      dispararSoproApito(ctx, masterGain, now, 0.95, 2900);
      const crowdGain = ctx.createGain();
      crowdGain.gain.setValueAtTime(0.001, now + 0.35);
      crowdGain.gain.exponentialRampToValueAtTime(volume, now + 0.65);
      crowdGain.gain.exponentialRampToValueAtTime(0.001, now + 3.9);
      crowdGain.connect(ctx.destination);
      tocarTorcidaBase(ctx, now + 0.35, crowdGain, 3.55);
      return;
    }

    // 'torcida'
    const duracaoTotal = 3.75;
    masterGain.gain.setValueAtTime(0.001, now);
    masterGain.gain.exponentialRampToValueAtTime(volume, now + 0.25);
    masterGain.gain.exponentialRampToValueAtTime(0.001, now + duracaoTotal);
    tocarTorcidaBase(ctx, now, masterGain, duracaoTotal);
  } catch (_) {}
}