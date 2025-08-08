import React from "react";

export interface TreeNode {
  id: string;
  type: 'project' | 'folder' | 'file';
  name: string;
  children?: TreeNode[];
}

export interface FileExplorerState {
  directoryTree: TreeNode | null;
  isLoading: boolean;
  error: string | null;
}

export type IconComponent = React.ComponentType<React.SVGProps<SVGSVGElement>>;