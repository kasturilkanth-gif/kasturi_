from fastapi import FastAPI
from pydantic import BaseModel
from typing import List
from collections import defaultdict, deque

app = FastAPI()

class Pipeline(BaseModel):
    nodes: List[dict]
    edges: List[dict]

@app.post("/pipelines/parse")
def parse_pipeline(pipeline: Pipeline):
    graph = defaultdict(list)
    indeg = defaultdict(int)
    for e in pipeline.edges:
        graph[e["source"]].append(e["target"])
        indeg[e["target"]] += 1
    q = deque([n["id"] for n in pipeline.nodes if indeg[n["id"]] == 0])
    visited = 0
    while q:
        n = q.popleft()
        visited += 1
        for nei in graph[n]:
            indeg[nei] -= 1
            if indeg[nei] == 0:
                q.append(nei)
    return {"num_nodes": len(pipeline.nodes), "num_edges": len(pipeline.edges), "is_dag": visited == len(pipeline.nodes)}
