import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { PointerFx } from './pointer-fx';

@Component({
  imports: [PointerFx],
  template: `<div appPointerFx style="width: 200px; height: 100px"></div>`,
})
class Host {}

function stubMedia(matches: Record<string, boolean>) {
  vi.stubGlobal('matchMedia', (query: string) => ({ matches: matches[query] ?? false }));
  vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
    cb(0);
    return 1;
  });
}

async function render() {
  TestBed.resetTestingModule();
  const fixture = TestBed.createComponent(Host);
  await fixture.whenStable();
  const node = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('[appPointerFx]')!;
  node.getBoundingClientRect = () =>
    ({ left: 0, top: 0, width: 200, height: 100 }) as DOMRect;
  return node;
}

function move(node: HTMLElement, x: number, y: number, pointerType = 'mouse') {
  const event = new MouseEvent('pointermove', { clientX: x, clientY: y });
  Object.defineProperty(event, 'pointerType', { value: pointerType });
  node.dispatchEvent(event);
}

describe('PointerFx', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('should publish the pointer position as CSS variables', async () => {
    stubMedia({ '(hover: hover) and (pointer: fine)': true });
    const node = await render();

    move(node, 150, 25);

    expect(node.classList).toContain('is-pointer-active');
    expect(node.style.getPropertyValue('--mx')).toBe('150px');
    expect(node.style.getPropertyValue('--nx')).toBe('0.500');
    expect(node.style.getPropertyValue('--ny')).toBe('-0.500');
  });

  it('should reset when the pointer leaves', async () => {
    stubMedia({ '(hover: hover) and (pointer: fine)': true });
    const node = await render();

    move(node, 150, 25);
    node.dispatchEvent(new MouseEvent('pointerleave'));

    expect(node.classList).not.toContain('is-pointer-active');
    expect(node.style.getPropertyValue('--nx')).toBe('0');
  });

  it('should stay inert when the user prefers reduced motion', async () => {
    stubMedia({
      '(hover: hover) and (pointer: fine)': true,
      '(prefers-reduced-motion: reduce)': true,
    });
    const node = await render();

    move(node, 150, 25);

    expect(node.classList).not.toContain('is-pointer-active');
  });

  it('should ignore touch input', async () => {
    stubMedia({ '(hover: hover) and (pointer: fine)': true });
    const node = await render();

    move(node, 150, 25, 'touch');

    expect(node.classList).not.toContain('is-pointer-active');
  });
});
