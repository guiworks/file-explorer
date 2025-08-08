import React, { useEffect, useState } from 'react';
import api, { TreeNode } from '../../api';
import TreeNodeComponent from '../TreeNode/TreeNode';
import './FileExplorer.scss';

const FileExplorer: React.FC = () => {
  const [directoryTree, setDirectoryTree] = useState<TreeNode | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDirectoryTree = async () => {
      try {
        setIsLoading(true);
        const data = await api.getDirectoryTree();
        setDirectoryTree(data);
        setError(null);
      } catch (err) {
        setError('Erro ao carregar a estrutura de diretórios.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDirectoryTree();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      const updatedTree = await api.deleteById(id);
      setDirectoryTree(updatedTree);
    } catch (err) {
      setError('Erro ao excluir o item.');
      console.error(err);
    }
  };

  if (isLoading) {
    return <div className="file-explorer-loading">Carregando...</div>;
  }

  if (error) {
    return <div className="file-explorer-error">{error}</div>;
  }

  if (!directoryTree) {
    return <div className="file-explorer-empty">Nenhum arquivo encontrado.</div>;
  }

  return (
    <div className="file-explorer">
      <TreeNodeComponent node={directoryTree} onDelete={handleDelete} level={0} />
    </div>
  );
};

export default FileExplorer;