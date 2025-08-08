import React, { useState } from "react";
import { TreeNode } from "../../api";
import classNames from "classnames";
import { getDeleteIconComponent, getExpandIconComponent, getFileIconComponent } from "../../utils/fileIcons";
import "./TreeNode.scss";

interface TreeNodeProps {
  node: TreeNode;
  onDelete: (id: string) => void;
  level: number;
}

const TreeNodeComponent: React.FC<TreeNodeProps> = ({ node, onDelete, level }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (node.type !== 'file') {
      setIsExpanded(!isExpanded);
    }
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(node.id);
  };

  const renderExpandIcon = () => {
    if (node.type === 'file') return <div className="expand-spacer" />;

    const ExpandIcon = getExpandIconComponent(isExpanded);
    return (
      <div className="expand-icon">
        <ExpandIcon />
      </div>
    );
  };

  const renderIcon = () => {
    if (node.type === 'project') {
      return (
        <div className="file-icon project-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M10 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2h-8l-2-2z" fill="#dcb67a"/>
          </svg>
        </div>
      );
    } else if (node.type === 'folder') {
      return (
        <div className="file-icon folder-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d={isExpanded ?
                "M19 20H4a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2h6l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2z" :
                "M10 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2h-8l-2-2z"
              }
              fill="#dcb67a"
            />
          </svg>
        </div>
      );
    } else {
      const FileIcon = getFileIconComponent(node.name);
      return (
        <div className="file-icon">
          <FileIcon />
        </div>
      );
    }
  };

  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className="tree-node-container">
      <div
        className={classNames('tree-node', {
          'is-expandable': node.type !== 'file',
          'is-expanded': isExpanded,
          'is-hovered': isHovered
        })}
        style={{ paddingLeft: `${level * 16 + 4}px` }}
        onClick={handleToggle}
        onMouseEnter={() => setIsHovered(true)}
        onMouseOver={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {renderExpandIcon()}
        {renderIcon()}
        <span className="node-name">{node.name}</span>

        {isHovered && (
          <button className="delete-button" onClick={handleDelete} title="Excluir">
            {React.createElement(getDeleteIconComponent())}
          </button>
        )}
      </div>

      {hasChildren && isExpanded && (
        <div className="children">
          {node.children!.map((child) => (
            <TreeNodeComponent
              key={child.id}
              node={child}
              onDelete={onDelete}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TreeNodeComponent;