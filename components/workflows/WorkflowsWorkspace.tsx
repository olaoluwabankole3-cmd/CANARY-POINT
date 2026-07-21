"use client";

import { useState } from "react";
import { workflows as initialWorkflows } from "@/lib/mockData";
import { WorkflowDef, WorkflowNode, WorkflowNodeStatus, WorkflowNodeType } from "@/lib/types";
import WorkflowsHeader from "./WorkflowsHeader";
import WorkflowList from "./WorkflowList";
import WorkflowToolbar from "./WorkflowToolbar";
import WorkflowCanvas from "./WorkflowCanvas";
import NodePalette from "./NodePalette";
import NodeInspector from "./NodeInspector";

let nodeIdCounter = 0;
function nextNodeId() {
  nodeIdCounter += 1;
  return `custom-${nodeIdCounter}`;
}

export default function WorkflowsWorkspace() {
  const [workflowsState, setWorkflowsState] = useState<WorkflowDef[]>(initialWorkflows);
  const [selectedId, setSelectedId] = useState(initialWorkflows[0].id);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [nodeStatuses, setNodeStatuses] = useState<Record<string, WorkflowNodeStatus>>({});
  const [running, setRunning] = useState(false);
  const [ranJustNow, setRanJustNow] = useState(false);

  const workflow = workflowsState.find((w) => w.id === selectedId) ?? workflowsState[0];

  const handleSelectWorkflow = (id: string) => {
    setSelectedId(id);
    setSelectedNodeId(null);
    setNodeStatuses({});
    setRanJustNow(false);
  };

  const updateWorkflow = (updated: WorkflowDef) => {
    setWorkflowsState((prev) => prev.map((w) => (w.id === updated.id ? updated : w)));
  };

  const handleNodesChange = (nodes: WorkflowNode[]) => {
    updateWorkflow({ ...workflow, nodes });
  };

  const handleAddNode = (type: WorkflowNodeType) => {
    const id = nextNodeId();
    const count = workflow.nodes.length;
    const newNode: WorkflowNode = {
      id,
      type,
      label: `New ${type[0].toUpperCase()}${type.slice(1)}`,
      subtitle: "Configure this step",
      x: 40 + (count % 4) * 40,
      y: 400 + Math.floor(count / 4) * 90,
    };
    updateWorkflow({ ...workflow, nodes: [...workflow.nodes, newNode] });
    setSelectedNodeId(id);
  };

  const handleDeleteNode = (id: string) => {
    updateWorkflow({
      ...workflow,
      nodes: workflow.nodes.filter((n) => n.id !== id),
      connections: workflow.connections.filter((c) => c.from !== id && c.to !== id),
    });
    setSelectedNodeId(null);
  };

  const handleRun = () => {
    if (running) return;
    setRunning(true);
    setRanJustNow(false);

    // Build levels via BFS from root nodes (no incoming connections)
    const incoming = new Set(workflow.connections.map((c) => c.to));
    const roots = workflow.nodes.filter((n) => !incoming.has(n.id)).map((n) => n.id);
    const levels: string[][] = [];
    const visited = new Set<string>();
    let frontier = roots.length ? roots : [workflow.nodes[0]?.id].filter(Boolean);

    while (frontier.length) {
      levels.push(frontier);
      frontier.forEach((id) => visited.add(id));
      const next = new Set<string>();
      frontier.forEach((id) => {
        workflow.connections
          .filter((c) => c.from === id)
          .forEach((c) => {
            if (!visited.has(c.to)) next.add(c.to);
          });
      });
      frontier = Array.from(next);
    }

    setNodeStatuses({});
    let delay = 0;
    const stepDuration = 550;

    levels.forEach((level) => {
      window.setTimeout(() => {
        setNodeStatuses((prev) => {
          const updated = { ...prev };
          level.forEach((id) => (updated[id] = "running"));
          return updated;
        });
      }, delay);

      window.setTimeout(() => {
        setNodeStatuses((prev) => {
          const updated = { ...prev };
          level.forEach((id) => (updated[id] = "success"));
          return updated;
        });
      }, delay + stepDuration * 0.7);

      delay += stepDuration;
    });

    window.setTimeout(() => {
      setRunning(false);
      setRanJustNow(true);
      window.setTimeout(() => setRanJustNow(false), 2200);
    }, delay + 200);
  };

  const handleUpdateNode = (id: string, updates: Partial<WorkflowNode>) => {
    updateWorkflow({
      ...workflow,
      nodes: workflow.nodes.map((n) => (n.id === id ? { ...n, ...updates } : n)),
    });
  };

  const selectedNode = workflow.nodes.find((n) => n.id === selectedNodeId) ?? null;

  return (
    <div>
      <WorkflowsHeader />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[280px_1fr]">
        <div className="lg:h-[calc(100vh-160px)] lg:min-h-[560px]">
          <WorkflowList workflows={workflowsState} selectedId={selectedId} onSelect={handleSelectWorkflow} />
        </div>

        <div className="flex flex-col gap-4">
          <WorkflowToolbar workflow={workflow} running={running} ranJustNow={ranJustNow} onRun={handleRun} />

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_240px]">
            <WorkflowCanvas
              nodes={workflow.nodes}
              connections={workflow.connections}
              nodeStatuses={nodeStatuses}
              selectedNodeId={selectedNodeId}
              onSelectNode={setSelectedNodeId}
              onNodesChange={handleNodesChange}
            />
            <div className="flex flex-col gap-4">
              <NodePalette onAddNode={handleAddNode} />
              <NodeInspector
                node={selectedNode}
                status={selectedNodeId ? nodeStatuses[selectedNodeId] : undefined}
                onDelete={handleDeleteNode}
                onUpdateNode={handleUpdateNode}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
