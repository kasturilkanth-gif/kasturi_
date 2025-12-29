import { useEffect, useState } from "react";
import BaseNode from "./BaseNode";
export default function TextNode() {
  const [text, setText] = useState("");
  const [vars, setVars] = useState([]);
  useEffect(() => {
    const matches = [...text.matchAll(/{{\s*(\w+)\s*}}/g)];
    setVars([...new Set(matches.map(m => m[1]))]);
  }, [text]);
  return (
    <BaseNode title="Text" inputs={vars} outputs={["text"]}>
      <textarea value={text} onChange={e => setText(e.target.value)} />
    </BaseNode>
  );
}
