import React from 'react';
import { rise } from '../anim';
import { Mock, STAGE_TIMING } from '../content';
import { C } from '../theme';

/** t = seconds since the output started building. */
type P<K extends Mock['kind']> = { m: Extract<Mock, { kind: K }>; t: number };
const r = (t: number, i: number) => rise(t, i * STAGE_TIMING.outputRowGap, 0.45, 18);

const Tag: React.FC<{ tone: 'source' | 'guess'; children: React.ReactNode }> = ({ tone, children }) => (
  <span
    style={{
      fontSize: 24,
      fontWeight: 700,
      padding: '6px 14px',
      borderRadius: 10,
      whiteSpace: 'nowrap',
      background: tone === 'source' ? C.greenSoft : C.amberSoft,
      color: tone === 'source' ? C.green : C.amber,
    }}
  >
    {children}
  </span>
);

const Row: React.FC<{ style?: React.CSSProperties; children: React.ReactNode }> = ({ style, children }) => (
  <div style={{ background: C.soft, borderRadius: 16, padding: '18px 22px', ...style }}>{children}</div>
);

const ListMock: React.FC<P<'list'>> = ({ m, t }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
    {m.rows.map((row, i) => (
      <Row key={i} style={{ ...r(t, i), display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <span style={{ fontSize: 31, fontWeight: 600 }}>{row.text}</span>
        <Tag tone={row.tagTone}>{row.tag}</Tag>
      </Row>
    ))}
  </div>
);

const ClustersMock: React.FC<P<'clusters'>> = ({ m, t }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
    {m.clusters.map((c, i) => (
      <Row key={i} style={r(t, i)}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ fontSize: 32, fontWeight: 800 }}>{c.name}</span>
          <span style={{ fontSize: 24, color: C.muted, fontWeight: 600 }}>{c.note}</span>
        </div>
        {c.quotes.map((q, j) => (
          <div key={j} style={{ fontSize: 26, color: C.muted, fontStyle: 'italic', marginTop: 6, paddingLeft: 16, borderLeft: `4px solid ${C.green}` }}>
            {q}
          </div>
        ))}
      </Row>
    ))}
  </div>
);

const GridMock: React.FC<P<'grid'>> = ({ m, t }) => {
  const cell: React.CSSProperties = { fontSize: 28, fontWeight: 700, textAlign: 'center', padding: '20px 4px' };
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: `260px repeat(${m.columns.length}, 1fr)`, borderRadius: 16, overflow: 'hidden', border: `2px solid ${C.line}` }}>
        <div style={{ ...cell, background: C.soft }} />
        {m.columns.map((c) => (
          <div key={c} style={{ ...cell, background: C.soft }}>{c}</div>
        ))}
        {m.rows.map((row, i) => (
          <React.Fragment key={row.label}>
            <div style={{ ...cell, ...r(t, i), textAlign: 'left', paddingLeft: 18, borderTop: `2px solid ${C.line}` }}>{row.label}</div>
            {row.cells.map((v, j) => (
              <div key={j} style={{ ...cell, ...r(t, i), color: C.muted, borderTop: `2px solid ${C.line}` }}>{v}</div>
            ))}
          </React.Fragment>
        ))}
      </div>
      <Row style={{ ...r(t, m.rows.length + 0.5), marginTop: 18, background: C.greenSoft, color: C.green, fontSize: 30, fontWeight: 800 }}>{m.footer}</Row>
    </div>
  );
};

const RiceMock: React.FC<P<'rice'>> = ({ m, t }) => {
  const cell: React.CSSProperties = { fontSize: 27, fontWeight: 700, padding: '18px 8px', textAlign: 'center' };
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: '290px repeat(4, 1fr)', border: `2px solid ${C.line}`, borderRadius: 16, overflow: 'hidden' }}>
        {m.header.map((h, i) => (
          <div key={h} style={{ ...cell, background: C.soft, textAlign: i === 0 ? 'left' : 'center', paddingLeft: i === 0 ? 18 : 10 }}>{h}</div>
        ))}
        {m.rows.map((f, i) => (
          <React.Fragment key={f}>
            <div style={{ ...cell, ...r(t, i), textAlign: 'left', paddingLeft: 18, borderTop: `2px solid ${C.line}` }}>{f}</div>
            {[0, 1, 2, 3].map((j) => (
              <div key={j} style={{ ...cell, ...r(t, i), color: C.muted, borderTop: `2px solid ${C.line}` }}>[ ]</div>
            ))}
          </React.Fragment>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 14, marginTop: 20 }}>
        {m.lanes.map((l, i) => (
          <Row key={l.name} style={{ ...r(t, m.rows.length + i), flex: 1, padding: '14px 18px' }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: C.green }}>{l.name}</div>
            {l.items.map((it) => (
              <div key={it} style={{ fontSize: 27, fontWeight: 600, marginTop: 6 }}>{it}</div>
            ))}
          </Row>
        ))}
      </div>
    </div>
  );
};

const OutlineMock: React.FC<P<'outline'>> = ({ m, t }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
    {m.sections.map((s, i) => (
      <Row key={s.heading} style={{ ...r(t, i), display: 'flex', alignItems: 'baseline', gap: 20, padding: '14px 22px' }}>
        <span style={{ fontSize: 30, fontWeight: 800, minWidth: 300 }}>{s.heading}</span>
        <span style={{ fontSize: 26, color: C.muted, fontWeight: 500 }}>{s.hint}</span>
      </Row>
    ))}
  </div>
);

const Phone: React.FC<{ badgeOn: 'card' | 'profile' }> = ({ badgeOn }) => {
  const bar = (w: string, h = 14) => <div style={{ height: h, width: w, background: C.line, borderRadius: 7, marginTop: 10 }} />;
  const badge = (
    <span style={{ fontSize: 18, fontWeight: 800, color: '#fff', background: C.green, borderRadius: 999, padding: '4px 12px' }}>✓ Verified host</span>
  );
  return (
    <div style={{ width: 250, height: 430, border: `5px solid ${C.ink}`, borderRadius: 36, padding: '30px 18px', background: C.bg }}>
      {badgeOn === 'card' ? (
        <>
          {[0, 1].map((k) => (
            <div key={k} style={{ background: C.panel, border: `2px solid ${C.line}`, borderRadius: 16, padding: 12, marginBottom: 14 }}>
              <div style={{ height: 80, background: C.soft, borderRadius: 10, marginBottom: 8 }} />
              {k === 0 ? badge : bar('60%')}
              {bar('80%', 12)}
            </div>
          ))}
        </>
      ) : (
        <div>
          <div style={{ width: 90, height: 90, borderRadius: 45, background: C.soft, margin: '6px auto 12px' }} />
          <div style={{ textAlign: 'center' }}>{badge}</div>
          {bar('90%')}
          {bar('70%')}
          {bar('85%')}
          <div style={{ height: 120, background: C.soft, borderRadius: 12, marginTop: 16 }} />
        </div>
      )}
    </div>
  );
};

const WireframesMock: React.FC<P<'wireframes'>> = ({ m, t }) => (
  <div style={{ display: 'flex', gap: 40, justifyContent: 'center' }}>
    {m.options.map((o, i) => (
      <div key={o.name} style={{ ...r(t, i * 2), display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Phone badgeOn={o.badgeOn} />
        <div style={{ fontSize: 30, fontWeight: 800, marginTop: 14 }}>{o.name}</div>
        <div style={{ fontSize: 24, color: C.muted, fontWeight: 600 }}>{o.caption}</div>
      </div>
    ))}
  </div>
);

const ChecklistMock: React.FC<P<'checklist'>> = ({ m, t }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
    {m.steps.map((s, i) => (
      <Row key={s} style={{ ...r(t, i), display: 'flex', alignItems: 'center', gap: 18, padding: '14px 22px' }}>
        <span style={{ width: 44, height: 44, borderRadius: 22, background: C.panel, border: `3px solid ${C.green}`, color: C.green, fontWeight: 800, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {i + 1}
        </span>
        <span style={{ fontSize: 30, fontWeight: 600 }}>{s}</span>
      </Row>
    ))}
    <div style={{ ...r(t, m.steps.length + 0.5), display: 'flex', alignItems: 'center', gap: 20, marginTop: 8 }}>
      <span style={{ background: C.green, color: '#fff', fontSize: 28, fontWeight: 800, padding: '14px 26px', borderRadius: 14 }}>{m.button}</span>
      <span style={{ fontSize: 26, color: C.muted, fontWeight: 600 }}>{m.note}</span>
    </div>
  </div>
);

const CalendarMock: React.FC<P<'calendar'>> = ({ m, t }) => (
  <div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
      {m.weeks.map((w, i) => (
        <Row key={w.week} style={r(t, i)}>
          <div style={{ fontSize: 24, fontWeight: 800, color: C.green }}>{w.week}</div>
          <div style={{ fontSize: 29, fontWeight: 700, marginTop: 4 }}>{w.focus}</div>
          <div style={{ fontSize: 23, color: C.muted, fontWeight: 600, marginTop: 4 }}>Channel: {w.channel}</div>
        </Row>
      ))}
    </div>
    <Row style={{ ...r(t, m.weeks.length + 0.5), marginTop: 18, background: C.greenSoft, color: C.green, fontSize: 30, fontWeight: 800 }}>{m.metric}</Row>
  </div>
);

const MetricsMock: React.FC<P<'metrics'>> = ({ m, t }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch', gap: 16 }}>
    <Row style={{ ...r(t, 0), background: C.green, color: '#fff' }}>
      <div style={{ fontSize: 24, fontWeight: 800, opacity: 0.85 }}>{m.northStar.label.toUpperCase()}</div>
      <div style={{ fontSize: 32, fontWeight: 800 }}>{m.northStar.value}</div>
    </Row>
    <div style={{ display: 'flex', gap: 14 }}>
      {m.inputs.map((x, i) => (
        <Row key={x.label} style={{ ...r(t, 1 + i), flex: 1 }}>
          <div style={{ fontSize: 22, fontWeight: 800, color: C.green }}>{x.label.toUpperCase()}</div>
          <div style={{ fontSize: 28, fontWeight: 700, marginTop: 4 }}>{x.value}</div>
        </Row>
      ))}
    </div>
    <div style={{ ...r(t, 4.5), fontSize: 28, fontWeight: 800, color: C.green, textAlign: 'center' }}>↻ {m.loop}</div>
  </div>
);

export const MockBody: React.FC<{ mock: Mock; t: number }> = ({ mock, t }) => {
  switch (mock.kind) {
    case 'list': return <ListMock m={mock} t={t} />;
    case 'clusters': return <ClustersMock m={mock} t={t} />;
    case 'grid': return <GridMock m={mock} t={t} />;
    case 'rice': return <RiceMock m={mock} t={t} />;
    case 'outline': return <OutlineMock m={mock} t={t} />;
    case 'wireframes': return <WireframesMock m={mock} t={t} />;
    case 'checklist': return <ChecklistMock m={mock} t={t} />;
    case 'calendar': return <CalendarMock m={mock} t={t} />;
    case 'metrics': return <MetricsMock m={mock} t={t} />;
  }
};
