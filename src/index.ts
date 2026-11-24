import type { ModuleCatalog } from '@arklight/nimbi-kernel';
import { SttModule } from './module.ts';

export * from './config.ts';
export * from './types.ts';
export * from './registry.ts';
export * from './score.ts';
export * from './models.ts';
export * from './wav.ts';
export { OpenAiTranscribeProvider } from './openaiTranscribe.ts';
export { SherpaProvider } from './sherpa.ts';
export * from './engine.ts';
export * from './module.ts';

/** The modules this package offers to `nimbi run` (the kernel's [kernel] packages). */
export const nimbiModules: ModuleCatalog = {
  'stt': () => new SttModule(),
};
