// A very small synthesised ambience: filtered noise for wind, a low drone,
// and a soft chime when the sound is switched on. No audio files, no licence.
export class Ambient {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private sources: AudioScheduledSourceNode[] = [];
  private running = false;

  async start() {
    if (this.running) return;
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    if (!this.ctx) {
      this.ctx = new Ctor();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0;
      this.master.connect(this.ctx.destination);

      const noise = this.ctx.createBuffer(1, this.ctx.sampleRate * 2, this.ctx.sampleRate);
      const data = noise.getChannelData(0);
      let last = 0;
      for (let i = 0; i < data.length; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.02 * white) / 1.02;
        data[i] = last * 3.2;
      }
      const source = this.ctx.createBufferSource();
      source.buffer = noise;
      source.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 420;
      filter.Q.value = 0.6;

      const lfo = this.ctx.createOscillator();
      lfo.frequency.value = 0.06;
      const lfoGain = this.ctx.createGain();
      lfoGain.gain.value = 180;
      lfo.connect(lfoGain).connect(filter.frequency);

      source.connect(filter).connect(this.master);
      source.start();
      lfo.start();

      const drone = this.ctx.createOscillator();
      drone.type = "sine";
      drone.frequency.value = 55;
      const droneGain = this.ctx.createGain();
      droneGain.gain.value = 0.18;
      drone.connect(droneGain).connect(this.master);
      drone.start();

      this.sources = [source, lfo, drone];
    }

    await this.ctx.resume();
    const now = this.ctx.currentTime;
    this.master!.gain.cancelScheduledValues(now);
    this.master!.gain.setValueAtTime(this.master!.gain.value, now);
    this.master!.gain.linearRampToValueAtTime(0.07, now + 1.2);
    this.running = true;

    const chime = this.ctx.createOscillator();
    const chimeGain = this.ctx.createGain();
    chime.type = "sine";
    chime.frequency.setValueAtTime(523.25, now);
    chime.frequency.exponentialRampToValueAtTime(783.99, now + 0.35);
    chimeGain.gain.setValueAtTime(0.0001, now);
    chimeGain.gain.exponentialRampToValueAtTime(0.09, now + 0.05);
    chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
    chime.connect(chimeGain).connect(this.ctx.destination);
    chime.start(now);
    chime.stop(now + 1.2);
  }

  stop() {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(0.0001, now + 0.5);
    this.running = false;
    window.setTimeout(() => {
      if (!this.running) void this.ctx?.suspend();
    }, 600);
  }

  dispose() {
    this.sources.forEach((s) => {
      try {
        s.stop();
      } catch {
        /* already stopped */
      }
    });
    void this.ctx?.close();
    this.ctx = null;
    this.master = null;
    this.sources = [];
    this.running = false;
  }
}
