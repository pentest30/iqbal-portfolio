import { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { NODE_TYPES_CONFIG } from '../nodeConfig';

const CustomNode = memo(({ id, data, selected }) => {
  const config = NODE_TYPES_CONFIG[data.type];
  if (!config) return null;

  const { icon, label, color, bgColor, borderColor, outputs = [], maxInputs } = config;

  return (
    <div
      className="custom-node"
      style={{
        border: `2px solid ${selected ? '#6366f1' : borderColor}`,
        borderRadius: 12,
        background: '#fff',
        minWidth: 200,
        boxShadow: selected
          ? `0 0 0 3px #c7d2fe, 0 4px 20px rgba(0,0,0,0.15)`
          : '0 2px 12px rgba(0,0,0,0.10)',
        fontFamily: 'Inter, system-ui, sans-serif',
        position: 'relative',
        transition: 'box-shadow 0.15s, border-color 0.15s',
      }}
    >
      {/* Header */}
      <div
        style={{
          background: bgColor,
          borderRadius: '10px 10px 0 0',
          padding: '10px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          borderBottom: `1px solid ${borderColor}20`,
        }}
      >
        <span style={{ fontSize: 18 }}>{icon}</span>
        <span style={{ fontWeight: 700, fontSize: 13, color, letterSpacing: 0.2 }}>
          {data.label || label}
        </span>
        {data.type !== 'incomingCall' && (
          <span
            style={{
              marginLeft: 'auto',
              fontSize: 10,
              background: color,
              color: '#fff',
              borderRadius: 4,
              padding: '2px 6px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: 0.5,
            }}
          >
            {config.category}
          </span>
        )}
        {data.type === 'incomingCall' && (
          <span
            style={{
              marginLeft: 'auto',
              fontSize: 10,
              background: '#16a34a',
              color: '#fff',
              borderRadius: 4,
              padding: '2px 6px',
              fontWeight: 700,
            }}
          >
            START
          </span>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: '10px 14px 12px' }}>
        {/* Phone number or description preview */}
        {data.type === 'incomingCall' && data.config?.phoneNumber ? (
          <div style={{ fontSize: 13, color: '#374151', fontWeight: 600 }}>
            {data.config.phoneNumber}
          </div>
        ) : data.type === 'incomingCall' ? (
          <div style={{ fontSize: 12, color: '#9ca3af', fontStyle: 'italic' }}>
            No phone number set
          </div>
        ) : null}

        {data.type === 'greeting' && data.config?.message ? (
          <div
            style={{
              fontSize: 12,
              color: '#374151',
              background: '#f9fafb',
              borderRadius: 6,
              padding: '6px 8px',
              maxHeight: 48,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
            }}
          >
            "{data.config.message}"
          </div>
        ) : null}

        {data.type === 'businessHours' && (
          <div style={{ fontSize: 12, color: '#6b7280' }}>
            Timezone: {data.config?.timezone || 'Not set'}
          </div>
        )}

        {data.type === 'ivrMenu' && data.config?.prompt ? (
          <div
            style={{
              fontSize: 12,
              color: '#374151',
              background: '#f9fafb',
              borderRadius: 6,
              padding: '6px 8px',
              maxHeight: 40,
              overflow: 'hidden',
            }}
          >
            {data.config.prompt.substring(0, 60)}…
          </div>
        ) : data.type === 'ivrMenu' ? (
          <div style={{ fontSize: 12, color: '#9ca3af', fontStyle: 'italic' }}>Configure menu options</div>
        ) : null}

        {data.type === 'ringGroup' && (
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <span style={{ fontSize: 12, color: '#374151', fontWeight: 600 }}>
              {data.config?.teamName || 'No team set'}
            </span>
            {data.config?.strategy && (
              <span style={{ fontSize: 11, color: '#6b7280' }}>· {data.config.strategy}</span>
            )}
          </div>
        )}

        {data.type === 'voicemail' && (
          <div style={{ fontSize: 12, color: '#6b7280' }}>
            {data.config?.transcribe !== false ? '✉️ Transcription enabled' : 'No transcription'}
          </div>
        )}

        {data.type === 'forward' && (
          <div style={{ fontSize: 13, color: '#374151', fontWeight: 600 }}>
            {data.config?.number || 'No number set'}
          </div>
        )}

        {data.type === 'playMessage' && data.config?.message ? (
          <div
            style={{
              fontSize: 12,
              color: '#374151',
              background: '#f0f9ff',
              borderRadius: 6,
              padding: '5px 8px',
              maxHeight: 40,
              overflow: 'hidden',
            }}
          >
            {data.config.message.substring(0, 55)}…
          </div>
        ) : data.type === 'playMessage' ? (
          <div style={{ fontSize: 12, color: '#9ca3af', fontStyle: 'italic' }}>No message set</div>
        ) : null}

        {data.type === 'hangup' && (
          <div style={{ fontSize: 12, color: '#6b7280' }}>
            {data.config?.playMessage ? '🔊 Goodbye message enabled' : 'Silent hang up'}
          </div>
        )}
      </div>

      {/* Output labels + handles */}
      {outputs.length > 0 && (
        <div
          style={{
            borderTop: `1px solid #f3f4f6`,
            padding: '6px 0 8px',
          }}
        >
          {outputs.map((output, i) => (
            <div
              key={output.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                paddingRight: 20,
                paddingLeft: 14,
                paddingTop: 3,
                paddingBottom: 3,
                position: 'relative',
              }}
            >
              <span
                style={{
                  fontSize: 11,
                  color: '#6b7280',
                  fontWeight: 500,
                  background: '#f9fafb',
                  padding: '2px 7px',
                  borderRadius: 10,
                  border: '1px solid #e5e7eb',
                }}
              >
                {output.label}
              </span>
              <Handle
                type="source"
                position={Position.Right}
                id={output.id}
                style={{
                  background: color,
                  border: '2px solid #fff',
                  width: 12,
                  height: 12,
                  right: -6,
                  top: '50%',
                  transform: 'translateY(-50%)',
                }}
              />
            </div>
          ))}
        </div>
      )}

      {/* Input handle (top) */}
      {maxInputs !== 0 && (
        <Handle
          type="target"
          position={Position.Left}
          style={{
            background: '#94a3b8',
            border: '2px solid #fff',
            width: 12,
            height: 12,
            left: -6,
          }}
        />
      )}
    </div>
  );
});

CustomNode.displayName = 'CustomNode';
export default CustomNode;
