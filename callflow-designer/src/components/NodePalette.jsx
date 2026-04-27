import { NODE_TYPES_CONFIG, PALETTE_CATEGORIES } from '../nodeConfig';

const PaletteItem = ({ type }) => {
  const config = NODE_TYPES_CONFIG[type];
  if (!config) return null;

  const onDragStart = (e) => {
    e.dataTransfer.setData('application/reactflow-type', type);
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      draggable
      onDragStart={onDragStart}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '9px 12px',
        borderRadius: 8,
        border: `1.5px solid ${config.borderColor}40`,
        background: config.bgColor,
        cursor: 'grab',
        userSelect: 'none',
        transition: 'all 0.15s',
        marginBottom: 6,
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateX(3px)';
        e.currentTarget.style.boxShadow = `0 2px 8px ${config.color}30`;
        e.currentTarget.style.borderColor = config.borderColor;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateX(0)';
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.borderColor = `${config.borderColor}40`;
      }}
    >
      <span style={{ fontSize: 18, lineHeight: 1 }}>{config.icon}</span>
      <div>
        <div style={{ fontSize: 12, fontWeight: 600, color: config.color, lineHeight: 1.3 }}>
          {config.label}
        </div>
        <div style={{ fontSize: 11, color: '#9ca3af', lineHeight: 1.3 }}>
          {config.description}
        </div>
      </div>
      <span
        style={{
          marginLeft: 'auto',
          fontSize: 16,
          color: '#d1d5db',
          lineHeight: 1,
        }}
      >
        ⠿
      </span>
    </div>
  );
};

const NodePalette = () => {
  return (
    <aside
      style={{
        width: 240,
        minWidth: 240,
        background: '#ffffff',
        borderRight: '1px solid #e5e7eb',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '16px 16px 12px',
          borderBottom: '1px solid #f3f4f6',
          background: '#fafafa',
        }}
      >
        <div style={{ fontSize: 14, fontWeight: 700, color: '#111827', marginBottom: 4 }}>
          Node Palette
        </div>
        <div style={{ fontSize: 12, color: '#9ca3af' }}>
          Drag nodes onto the canvas
        </div>
      </div>

      {/* Scrollable list */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '12px 12px',
        }}
      >
        {PALETTE_CATEGORIES.map(cat => (
          <div key={cat.label} style={{ marginBottom: 16 }}>
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: 1,
                color: '#9ca3af',
                marginBottom: 8,
                paddingLeft: 2,
              }}
            >
              {cat.label}
            </div>
            {cat.items.map(type => (
              <PaletteItem key={type} type={type} />
            ))}
          </div>
        ))}
      </div>

      {/* Footer tip */}
      <div
        style={{
          padding: '10px 14px',
          borderTop: '1px solid #f3f4f6',
          fontSize: 11,
          color: '#9ca3af',
          background: '#fafafa',
        }}
      >
        💡 Click a node to configure it
      </div>
    </aside>
  );
};

export default NodePalette;
