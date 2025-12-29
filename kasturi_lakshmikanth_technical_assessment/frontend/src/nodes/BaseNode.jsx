import { Handle, Position } from "reactflow";
export default function BaseNode({ title, inputs = [], outputs = [], children }) {
  return (
    <div className="node-container">
      <div className="node-header">{title}</div>
      {inputs.map((i) => (
        <Handle key={i} type="target" position={Position.Left} id={i} />
      ))}
      <div className="node-body">{children}</div>
      {outputs.map((o) => (
        <Handle key={o} type="source" position={Position.Right} id={o} />
      ))}
    </div>
  );
}
