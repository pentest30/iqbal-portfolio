import { useState, useEffect } from 'react';
import { NODE_TYPES_CONFIG } from '../nodeConfig';

const Field = ({ field, value, onChange }) => {
  const inputStyle = {
    width: '100%',
    padding: '7px 10px',
    border: '1.5px solid #e5e7eb',
    borderRadius: 7,
    fontSize: 13,
    color: '#111827',
    background: '#fff',
    outline: 'none',
    transition: 'border-color 0.15s',
    boxSizing: 'border-box',
  };

  const focusStyle = {
    borderColor: '#6366f1',
    boxShadow: '0 0 0 3px rgba(99,102,241,0.1)',
  };

  const [focused, setFocused] = useState(false);

  if (field.type === 'toggle') {
    const checked = value !== undefined ? value : (field.defaultValue ?? false);
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '4px 0',
        }}
      >
        <span style={{ fontSize: 13, color: '#374151' }}>{field.label}</span>
        <button
          type="button"
          onClick={() => onChange(!checked)}
          style={{
            width: 40,
            height: 22,
            borderRadius: 11,
            border: 'none',
            background: checked ? '#6366f1' : '#d1d5db',
            cursor: 'pointer',
            position: 'relative',
            transition: 'background 0.2s',
            flexShrink: 0,
          }}
        >
          <span
            style={{
              position: 'absolute',
              top: 3,
              left: checked ? 21 : 3,
              width: 16,
              height: 16,
              borderRadius: '50%',
              background: '#fff',
              transition: 'left 0.2s',
              boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
            }}
          />
        </button>
      </div>
    );
  }

  if (field.type === 'select') {
    return (
      <select
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        style={{ ...inputStyle, ...(focused ? focusStyle : {}) }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      >
        <option value="">Select…</option>
        {(field.options || []).map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    );
  }

  if (field.type === 'textarea') {
    return (
      <textarea
        value={value || ''}
        placeholder={field.placeholder}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
        style={{
          ...inputStyle,
          resize: 'vertical',
          lineHeight: 1.5,
          ...(focused ? focusStyle : {}),
        }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
    );
  }

  if (field.type === 'number') {
    return (
      <input
        type="number"
        value={value !== undefined ? value : (field.defaultValue ?? '')}
        placeholder={field.placeholder}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ ...inputStyle, ...(focused ? focusStyle : {}) }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
    );
  }

  if (field.type === 'timeRange') {
    return (
      <input
        type="text"
        value={value || field.defaultValue || ''}
        placeholder="09:00-17:00 or Closed"
        onChange={(e) => onChange(e.target.value)}
        style={{ ...inputStyle, ...(focused ? focusStyle : {}) }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
    );
  }

  return (
    <input
      type="text"
      value={value || ''}
      placeholder={field.placeholder}
      onChange={(e) => onChange(e.target.value)}
      style={{ ...inputStyle, ...(focused ? focusStyle : {}) }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
};

const PropertiesPanel = ({ selectedNode, onUpdateNode }) => {
  const [config, setConfig] = useState({});

  useEffect(() => {
    setConfig(selectedNode?.data?.config || {});
  }, [selectedNode?.id]);

  if (!selectedNode) {
    return (
      <aside
        style={{
          width: 280,
          minWidth: 280,
          background: '#fff',
          borderLeft: '1px solid #e5e7eb',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          color: '#94a3b8',
          padding: 24,
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 40, marginBottom: 12 }}>👈</div>
        <div style={{ fontSize: 14, fontWeight: 600, color: '#64748b' }}>
          No node selected
        </div>
        <div style={{ fontSize: 12, marginTop: 6, lineHeight: 1.5 }}>
          Click a node on the canvas to configure its settings
        </div>
      </aside>
    );
  }

  const nodeType = selectedNode.data.type;
  const nodeConfig = NODE_TYPES_CONFIG[nodeType];
  if (!nodeConfig) return null;

  const handleChange = (key, value) => {
    const updated = { ...config, [key]: value };
    setConfig(updated);
    onUpdateNode(selectedNode.id, updated);
  };

  return (
    <aside
      style={{
        width: 280,
        minWidth: 280,
        background: '#fff',
        borderLeft: '1px solid #e5e7eb',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        overflow: 'hidden',
      }}
    >
      {/* Panel header */}
      <div
        style={{
          padding: '16px 16px 14px',
          background: nodeConfig.bgColor,
          borderBottom: `2px solid ${nodeConfig.borderColor}30`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 22 }}>{nodeConfig.icon}</span>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: nodeConfig.color }}>
              {nodeConfig.label}
            </div>
            <div style={{ fontSize: 11, color: '#6b7280' }}>{nodeConfig.description}</div>
          </div>
        </div>
      </div>

      {/* Outputs summary */}
      {nodeConfig.outputs.length > 0 && (
        <div
          style={{
            padding: '10px 16px',
            borderBottom: '1px solid #f3f4f6',
            background: '#fafafa',
          }}
        >
          <div
            style={{
              fontSize: 10,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: 1,
              color: '#9ca3af',
              marginBottom: 6,
            }}
          >
            Outputs
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {nodeConfig.outputs.map((o) => (
              <span
                key={o.id}
                style={{
                  fontSize: 11,
                  padding: '3px 8px',
                  borderRadius: 10,
                  background: nodeConfig.bgColor,
                  border: `1px solid ${nodeConfig.borderColor}40`,
                  color: nodeConfig.color,
                  fontWeight: 500,
                }}
              >
                {o.label}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Fields */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 16px' }}>
        {nodeConfig.fields.map((field) => (
          <div key={field.key} style={{ marginBottom: 14 }}>
            <label
              style={{
                display: 'block',
                fontSize: 12,
                fontWeight: 600,
                color: '#374151',
                marginBottom: 5,
              }}
            >
              {field.label}
            </label>
            <Field
              field={field}
              value={config[field.key]}
              onChange={(val) => handleChange(field.key, val)}
            />
          </div>
        ))}
      </div>

      {/* Node ID badge at bottom */}
      <div
        style={{
          padding: '8px 16px',
          borderTop: '1px solid #f3f4f6',
          background: '#fafafa',
          fontSize: 11,
          color: '#9ca3af',
          fontFamily: 'monospace',
        }}
      >
        ID: {selectedNode.id}
      </div>
    </aside>
  );
};

export default PropertiesPanel;
