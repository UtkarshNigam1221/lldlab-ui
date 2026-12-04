import { render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { describe, expect, it } from 'vitest';
import { Badge, Box, DescriptionList, Divider, Eyebrow, MetricTile, SectionHeader, Stat, Table, Tabs, Text } from './index';

describe('sentence-case labels (0.6.0)', () => {
  it('label text is sentence case in the label font', () => {
    render(<Text variant="label">Time limit</Text>);
    const el = screen.getByText('Time limit');
    expect(el).toHaveClass('font-label', 'text-label');
    expect(el).not.toHaveClass('uppercase', 'font-label-mono');
  });
  it('label is uppercase only when asked', () => {
    render(<Text variant="label" uppercase>Asked</Text>);
    expect(screen.getByText('Asked')).toHaveClass('uppercase');
  });
  it('label-mono keeps the mono face without uppercase', () => {
    render(<Text variant="label-mono">src/lot.ts</Text>);
    expect(screen.getByText('src/lot.ts')).toHaveClass('font-label-mono');
    expect(screen.getByText('src/lot.ts')).not.toHaveClass('uppercase');
  });
  it('Badge is sans by default and mono on request', () => {
    render(<><Badge>Beginner</Badge><Badge mono>12ms</Badge></>);
    expect(screen.getByText('Beginner').closest('span.inline-flex')).toHaveClass('font-label');
    expect(screen.getByText('Beginner').closest('span.inline-flex')).not.toHaveClass('font-label-mono');
    expect(screen.getByText('12ms').closest('span.inline-flex')).toHaveClass('font-label-mono');
  });
  const cases: Array<[string, ReactElement]> = [
    ['Eyebrow', <Eyebrow key="e">New</Eyebrow>],
    ['Tabs', <Tabs key="t" label="Views" value="a" variant="label" items={[{ id: 'a', label: 'Ticket', badge: 'new' }]} />],
    ['MetricTile', <MetricTile key="m" label="Time limit" value="2s" />],
    ['Stat', <Stat key="s" icon="check" label="Solved" value="3" />],
    ['SectionHeader tag', <SectionHeader key="h" title="Tests" tag="Part 1" meta="3 cases" />],
    ['Divider label', <Divider key="d" label="or" />],
    ['Table header', <Table key="tb" caption="Results" showCaption columns={[{ key: 'a', header: 'Name' }]} rows={[{ a: 'x' }]} />],
    ['DescriptionList', <DescriptionList key="dl" items={[{ term: 'Runtime', detail: 'TS' }]} />],
  ];
  it.each(cases)('%s renders no uppercase class', (_name, el) => {
    const { container } = render(el);
    expect(container.querySelector('.uppercase')).toBeNull();
  });
  it('Box below-appbar fills the viewport under the app bar', () => {
    render(<Box height="below-appbar" data-testid="b" />);
    expect(screen.getByTestId('b')).toHaveClass('h-[calc(100dvh-4rem)]');
  });
});
