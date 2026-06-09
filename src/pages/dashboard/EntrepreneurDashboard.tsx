import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, MessageSquare, Zap, TrendingUp, AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardBody, CardHeader } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { CollaborationRequestCard } from '../../components/collaboration/CollaborationRequestCard';
import { InvestorCard } from '../../components/investor/InvestorCard';
import { useAuth } from '../../context/AuthContext';
import { CollaborationRequest } from '../../types';
import { getRequestsForEntrepreneur } from '../../data/collaborationRequests';
import { investors } from '../../data/users';

export const EntrepreneurDashboard: React.FC = () => {
  const { user } = useAuth();
  const [collaborationRequests, setCollaborationRequests] = useState<CollaborationRequest[]>([]);
  const [recommendedInvestors, setRecommendedInvestors] = useState(investors.slice(0, 3));
  
  useEffect(() => {
    if (user) {
      const requests = getRequestsForEntrepreneur(user.id);
      setCollaborationRequests(requests);
    }
  }, [user]);
  
  const handleRequestStatusUpdate = (requestId: string, status: 'accepted' | 'rejected') => {
    setCollaborationRequests(prevRequests => 
      prevRequests.map(req => 
        req.id === requestId ? { ...req, status } : req
      )
    );
  };
  
  if (!user) return null;
  
  const pendingRequests = collaborationRequests.filter(req => req.status === 'pending');
  const acceptedRequests = collaborationRequests.filter(req => req.status === 'accepted');
  
  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold text-secondary-900 mb-2">Welcome back, {user.name.split(' ')[0]}!</h1>
          <p className="text-secondary-600 text-lg">Track your startup progress and manage investor connections</p>
        </div>
        
        <Link to="/investors">
          <Button size="lg" leftIcon={<Zap size={20} />}>
            Find Investors
          </Button>
        </Link>
      </div>
      
      {/* Summary Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Pending Requests */}
        <Card variant="subtle" hoverable>
          <CardBody>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-secondary-600 mb-1">Pending Requests</p>
                <h3 className="text-3xl font-bold text-secondary-900">{pendingRequests.length}</h3>
              </div>
              <div className="p-3 bg-primary-100 rounded-xl">
                <MessageSquare size={24} className="text-primary-600" />
              </div>
            </div>
            <p className="text-xs text-secondary-500 mt-3">Awaiting your decision</p>
          </CardBody>
        </Card>
        
        {/* Total Connections */}
        <Card variant="subtle" hoverable>
          <CardBody>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-secondary-600 mb-1">Active Connections</p>
                <h3 className="text-3xl font-bold text-secondary-900">{acceptedRequests.length}</h3>
              </div>
              <div className="p-3 bg-accent-100 rounded-xl">
                <Users size={24} className="text-accent-600" />
              </div>
            </div>
            <p className="text-xs text-secondary-500 mt-3">Approved collaborations</p>
          </CardBody>
        </Card>
        
        {/* Profile Views */}
        <Card variant="subtle" hoverable>
          <CardBody>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-secondary-600 mb-1">Profile Views</p>
                <h3 className="text-3xl font-bold text-secondary-900">24</h3>
              </div>
              <div className="p-3 bg-success-100 rounded-xl">
                <TrendingUp size={24} className="text-success-600" />
              </div>
            </div>
            <p className="text-xs text-secondary-500 mt-3">This month</p>
          </CardBody>
        </Card>

        {/* Quick Action */}
        <Card variant="gradient" hoverable className="bg-gradient-to-br from-primary-600 to-primary-500">
          <CardBody>
            <div className="text-white">
              <p className="text-sm font-medium mb-1 opacity-90">Completion Rate</p>
              <h3 className="text-3xl font-bold mb-3">78%</h3>
              <p className="text-xs opacity-75">Profile is 78% complete</p>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Collaboration Requests Section */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 pb-4">
              <div>
                <h2 className="text-xl font-bold text-secondary-900">Collaboration Requests</h2>
                <p className="text-sm text-secondary-600 mt-1">Manage investor inquiries</p>
              </div>
              <Badge variant="primary" className="w-fit">
                {pendingRequests.length} Pending
              </Badge>
            </CardHeader>
            
            <CardBody className="border-t border-slate-200">
              {collaborationRequests.length > 0 ? (
                <div className="space-y-3">
                  {collaborationRequests.map((request, index) => (
                    <div key={request.id} className="animate-slide-in" style={{ animationDelay: `${index * 50}ms` }}>
                      <CollaborationRequestCard
                        request={request}
                        onStatusUpdate={handleRequestStatusUpdate}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary-50 mb-4">
                    <AlertCircle size={32} className="text-primary-400" />
                  </div>
                  <p className="text-secondary-700 font-semibold mb-1">No requests yet</p>
                  <p className="text-sm text-secondary-500">Interested investors will send collaboration requests here</p>
                  <Link to="/investors" className="inline-block mt-4">
                    <Button variant="soft" size="sm">
                      Browse Investors
                    </Button>
                  </Link>
                </div>
              )}
            </CardBody>
          </Card>
        </div>
        
        {/* Recommended Investors Sidebar */}
        <div className="space-y-6">
          {/* Recommended Investors Card */}
          <Card>
            <CardHeader className="flex items-center justify-between pb-4">
              <div>
                <h3 className="text-lg font-bold text-secondary-900">Top Investors</h3>
                <p className="text-sm text-secondary-600 mt-1">Curated for you</p>
              </div>
              <Link to="/investors" className="text-primary-600 hover:text-primary-700">
                <ArrowRight size={20} />
              </Link>
            </CardHeader>
            
            <CardBody className="space-y-3 border-t border-slate-200">
              {recommendedInvestors.map((investor, index) => (
                <div key={investor.id} className="animate-slide-in" style={{ animationDelay: `${index * 50}ms` }}>
                  <InvestorCard
                    investor={investor}
                    showActions={false}
                  />
                </div>
              ))}
              <Link to="/investors" className="block pt-2">
                <Button variant="outline" fullWidth size="sm">
                  View All Investors
                </Button>
              </Link>
            </CardBody>
          </Card>

          {/* Quick Tips Card */}
          <Card className="bg-gradient-to-br from-accent-50 to-primary-50 border-accent-200">
            <CardBody>
              <div className="flex items-start gap-3">
                <Zap size={20} className="text-accent-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-secondary-900 mb-1">Pro Tip</p>
                  <p className="text-sm text-secondary-700">Complete your profile to increase visibility among investors</p>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};