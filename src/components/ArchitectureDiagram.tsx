const nodes = [
  { id: 'github', label: 'GitHub', sub: 'commit', x: 90, y: 46 },
  { id: 'ci', label: 'CI / CD', sub: 'GitHub Actions', x: 235, y: 46 },
  { id: 'registry', label: 'Registry', sub: 'images', x: 380, y: 46 },
  { id: 'argo', label: 'Argo CD', sub: 'GitOps', x: 380, y: 170 },
  { id: 'k8s', label: 'Kubernetes', sub: 'Amazon EKS', x: 235, y: 170 },
  { id: 'aws', label: 'AWS', sub: 'infrastructure', x: 90, y: 170 },
  { id: 'obs', label: 'Observability', sub: 'Prometheus', x: 90, y: 294 },
  { id: 'sec', label: 'Security', sub: 'Kyverno · Trivy', x: 235, y: 294 },
  { id: 'dev', label: 'Developers', sub: 'self-service', x: 380, y: 294 },
];

const edges = [
  ['github', 'ci'],
  ['ci', 'registry'],
  ['registry', 'argo'],
  ['argo', 'k8s'],
  ['k8s', 'aws'],
  ['k8s', 'sec'],
  ['sec', 'dev'],
  ['aws', 'obs'],
] as const;

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

function nodePos(id: string) {
  return byId[id];
}

function edgePath(from: string, to: string) {
  const a = nodePos(from);
  const b = nodePos(to);
  const vertical = a.y === b.y && a.x !== b.x ? false : true;
  if (vertical) {
    const midY = (a.y + b.y) / 2;
    return `M ${a.x} ${a.y} L ${a.x} ${midY} L ${b.x} ${midY} L ${b.x} ${b.y}`;
  }
  return `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
}

export default function ArchitectureDiagram() {
  return (
    <svg
      viewBox="0 0 470 340"
      className="w-full h-auto"
      role="img"
      aria-label="Conceptual cloud-native delivery architecture: code flows from GitHub through CI/CD into a container registry, deployed by Argo CD onto Kubernetes on AWS, observed and secured, ending in developer self-service."
    >
      <defs>
        <marker id="arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill="#38BDF8" opacity="0.7" />
        </marker>
      </defs>

      {edges.map(([from, to]) => (
        <path
          key={`${from}-${to}`}
          d={edgePath(from, to)}
          fill="none"
          stroke="#26303D"
          strokeWidth="1.5"
          markerEnd="url(#arrow)"
        />
      ))}
      <path d={edgePath('github', 'ci')} fill="none" stroke="#38BDF8" strokeWidth="1.5" className="flow-dash" />

      {nodes.map((node) => {
        const w = 96;
        const h = 40;
        return (
          <g key={node.id} transform={`translate(${node.x - w / 2}, ${node.y - h / 2})`}>
            <rect
              width={w}
              height={h}
              rx="6"
              fill="#111821"
              stroke="#26303D"
              strokeWidth="1"
            />
            <text
              x={w / 2}
              y={17}
              textAnchor="middle"
              fill="#E6EDF3"
              fontSize="11"
              fontFamily="Inter, sans-serif"
              fontWeight="500"
            >
              {node.label}
            </text>
            <text
              x={w / 2}
              y={30}
              textAnchor="middle"
              fill="#94A3B8"
              fontSize="8"
              fontFamily="'JetBrains Mono', monospace"
            >
              {node.sub}
            </text>
          </g>
        );
      })}

      <text x="14" y="330" fill="#94A3B8" fontSize="9" fontFamily="'JetBrains Mono', monospace" opacity="0.7">
        conceptual deployment flow — not a live monitor
      </text>
    </svg>
  );
}
