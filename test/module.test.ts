import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Kernel } from '@arklight/nimbi-kernel';
import { describe, expect, it } from 'vitest';
import { SttModule } from '../src/index.ts';

const kernel = (config: Record<string, unknown>) => new Kernel({ config, dataRoot: mkdtempSync(join(tmpdir(), 'mod-')) });
const warned = (k: Kernel, text: string) => k.logs.recent().some((r) => r.level === 'warn' && r.msg.includes(text));

describe('the stt module', () => {
  it('without configured models: starts, provides nothing, and says why', async () => {
    const k = kernel({}).add(new SttModule());
    await k.start();
    expect(k.services.has('stt')).toBe(false);
    expect(warned(k, 'stt.fast is not set')).toBe(true);
    await k.stop();
  });
});
