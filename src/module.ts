import { parseSection, type ModuleContext, type NimbiModule } from '@arklight/nimbi-kernel';
import { sttConfigSchema } from './config.ts';
import { SttEngine } from './engine.ts';

/**
 * Provides the `stt` service: the fast and accurate local models in a worker thread.
 * When they cannot load, it provides nothing and says why (hearing is off; everything else runs).
 */
export class SttModule implements NimbiModule {
  readonly id = 'stt';
  readonly configSection = 'stt';
  readonly provides = ['stt'];
  readonly needs = [];
  private engine: SttEngine | null = null;

  async start(ctx: ModuleContext): Promise<void> {
    const cfg = parseSection(sttConfigSchema, ctx.config, 'stt');
    try {
      this.engine = await SttEngine.start(cfg);
    } catch (e) {
      ctx.log.warn(`speech recognition is off: ${e instanceof Error ? e.message : String(e)}`);
      return;
    }
    ctx.services.provide('stt', this.engine);
    ctx.log.info(`speech recognition ready in ${Math.round(this.engine.loadMs)} ms (fast: ${cfg.fast}, accurate: ${cfg.accurate})`);
  }

  async stop(): Promise<void> {
    await this.engine?.close();
    this.engine = null;
  }
}
