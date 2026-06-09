import React, { useState, useEffect } from 'react';
import { FileText, Upload, Download, Trash2, Share2, Plus } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export const DocumentsPage: React.FC = () => {
  const { user } = useAuth();
  const [ownedDocs, setOwnedDocs] = useState<any[]>([]);
  const [sharedDocs, setSharedDocs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        setIsLoading(true);
        const response = await api.get('/documents');
        setOwnedDocs(response.data.owned);
        setSharedDocs(response.data.shared);
      } catch (err) {
        console.error('Error fetching documents', err);
        toast.error('Failed to load documents');
      } finally {
        setIsLoading(false);
      }
    };

    if (user) {
      fetchDocuments();
    }
  }, [user]);

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/documents/${id}`);
      setOwnedDocs(ownedDocs.filter(doc => doc.id !== id));
      toast.success('Document deleted');
    } catch (err) {
      toast.error('Failed to delete document');
    }
  };

  const handleToggleShare = async (id: string, currentShared: boolean) => {
    try {
      const response = await api.put(`/documents/${id}`, { shared: !currentShared });
      setOwnedDocs(ownedDocs.map(doc => doc.id === id ? response.data.document : doc));
      toast.success(currentShared ? 'Document is now private' : 'Document shared successfully');
    } catch (err) {
      toast.error('Failed to update document status');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Documents</h1>
          <p className="text-secondary-400">Manage your startup's important files and presentations</p>
        </div>
        
        <Button leftIcon={<Upload size={18} />} variant="primary">
          Upload Document
        </Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Storage info */}
        <Card className="lg:col-span-1 border-secondary-800 bg-secondary-950">
          <CardHeader>
            <h2 className="text-lg font-bold text-white">Storage</h2>
          </CardHeader>
          <CardBody className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-secondary-400">Used</span>
                <span className="font-medium text-white">12.5 GB</span>
              </div>
              <div className="h-2 bg-secondary-800 rounded-full">
                <div className="h-2 bg-primary-600 rounded-full" style={{ width: '65%' }}></div>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-secondary-400">Available</span>
                <span className="font-medium text-white">7.5 GB</span>
              </div>
            </div>
            
            <div className="pt-4 border-t border-secondary-800">
              <h3 className="text-sm font-semibold text-white mb-2">Quick Access</h3>
              <div className="space-y-1">
                <button className="w-full text-left px-3 py-2 text-sm text-secondary-300 hover:text-white hover:bg-secondary-800 rounded-md transition-colors">
                  All Files
                </button>
                <button className="w-full text-left px-3 py-2 text-sm text-secondary-300 hover:text-white hover:bg-secondary-800 rounded-md transition-colors">
                  Shared with Me
                </button>
                <button className="w-full text-left px-3 py-2 text-sm text-secondary-300 hover:text-white hover:bg-secondary-800 rounded-md transition-colors">
                  Trash
                </button>
              </div>
            </div>
          </CardBody>
        </Card>
        
        {/* Document list */}
        <div className="lg:col-span-3">
          <Card className="border-secondary-800 bg-secondary-950">
            <CardHeader className="flex justify-between items-center border-b border-secondary-800 pb-4">
              <h2 className="text-lg font-bold text-white">Your Documents</h2>
            </CardHeader>
            <CardBody className="p-0">
              {isLoading ? (
                <div className="p-8 text-center text-secondary-400">Loading documents...</div>
              ) : ownedDocs.length > 0 ? (
                <div className="divide-y divide-secondary-800">
                  {ownedDocs.map(doc => (
                    <div
                      key={doc.id}
                      className="flex items-center p-4 hover:bg-secondary-900 transition-colors duration-200"
                    >
                      <div className="p-2 bg-primary-950/50 border border-primary-900/50 rounded-lg mr-4">
                        <FileText size={24} className="text-primary-400" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-medium text-white truncate">
                            {doc.name}
                          </h3>
                          {doc.shared && (
                            <Badge variant="primary" size="sm">Shared</Badge>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-4 mt-1 text-xs text-secondary-400">
                          <span className="uppercase">{doc.type}</span>
                          <span>{doc.size}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 ml-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="p-2 text-secondary-400 hover:text-white hover:bg-secondary-800"
                          aria-label="Download"
                        >
                          <Download size={18} />
                        </Button>
                        
                        <Button
                          variant="ghost"
                          size="sm"
                          className={`p-2 hover:bg-secondary-800 ${doc.shared ? 'text-primary-400' : 'text-secondary-400 hover:text-white'}`}
                          aria-label="Share"
                          onClick={() => handleToggleShare(doc.id, doc.shared)}
                        >
                          <Share2 size={18} />
                        </Button>
                        
                        <Button
                          variant="ghost"
                          size="sm"
                          className="p-2 text-error-400 hover:text-error-300 hover:bg-error-950/30"
                          aria-label="Delete"
                          onClick={() => handleDelete(doc.id)}
                        >
                          <Trash2 size={18} />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary-900 border border-secondary-800 mb-4">
                    <Plus size={24} className="text-secondary-500" />
                  </div>
                  <p className="text-white font-medium mb-1">No documents yet</p>
                  <p className="text-secondary-400 text-sm mb-4">Upload your first document to get started</p>
                  <Button variant="outline" size="sm">Upload File</Button>
                </div>
              )}
            </CardBody>
          </Card>
          
          {/* Shared Documents */}
          {sharedDocs.length > 0 && (
            <Card className="border-secondary-800 bg-secondary-950 mt-6">
              <CardHeader className="border-b border-secondary-800 pb-4">
                <h2 className="text-lg font-bold text-white">Shared with Me</h2>
              </CardHeader>
              <CardBody className="p-0">
                <div className="divide-y divide-secondary-800">
                  {sharedDocs.map(doc => (
                    <div
                      key={doc.id}
                      className="flex items-center p-4 hover:bg-secondary-900 transition-colors duration-200"
                    >
                      <div className="p-2 bg-accent-950/50 border border-accent-900/50 rounded-lg mr-4">
                        <FileText size={24} className="text-accent-400" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-medium text-white truncate">
                            {doc.name}
                          </h3>
                        </div>
                        
                        <div className="flex items-center gap-4 mt-1 text-xs text-secondary-400">
                          <span className="uppercase">{doc.type}</span>
                          <span>{doc.size}</span>
                          {doc.owner && <span>Shared by {doc.owner.name}</span>}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 ml-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="p-2 text-secondary-400 hover:text-white hover:bg-secondary-800"
                          aria-label="Download"
                        >
                          <Download size={18} />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};