import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, BarChart3, Search, Zap, TrendingUp } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardBody } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { EntrepreneurCard } from '../../components/entrepreneur/EntrepreneurCard';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { Entrepreneur } from '../../types';

export const InvestorDashboard: React.FC = () => {
  const { user } = useAuth();
  const [entrepreneurs, setEntrepreneurs] = useState<Entrepreneur[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);
  const [activeConnectionsCount, setActiveConnectionsCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setIsLoading(true);
        // Fetch entrepreneur users
        const usersResponse = await api.get('/users');
        setEntrepreneurs(usersResponse.data);
        
        // Fetch active connections (accepted collaboration requests)
        const requestsResponse = await api.get('/collaboration-requests');
        const acceptedCount = requestsResponse.data.filter((req: any) => req.status === 'accepted').length;
        setActiveConnectionsCount(acceptedCount);
      } catch (err) {
        console.error('Error fetching investor dashboard data', err);
      } finally {
        setIsLoading(false);
      }
    };
    
    if (user) {
      fetchDashboardData();
    }
  }, [user]);
  
  if (!user) return null;
  
  const filteredEntrepreneurs = entrepreneurs.filter(entrepreneur => {
    const matchesSearch = searchQuery === '' || 
      entrepreneur.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (entrepreneur.startupName && entrepreneur.startupName.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (entrepreneur.industry && entrepreneur.industry.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (entrepreneur.pitchSummary && entrepreneur.pitchSummary.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesIndustry = selectedIndustries.length === 0 || 
      selectedIndustries.includes(entrepreneur.industry);
    
    return matchesSearch && matchesIndustry;
  });
  
  // Extract unique industries safely
  const industries = Array.from(new Set(entrepreneurs.map(e => e.industry).filter(Boolean))) as string[];
  
  const toggleIndustry = (industry: string) => {
    setSelectedIndustries(prevSelected => 
      prevSelected.includes(industry)
        ? prevSelected.filter(i => i !== industry)
        : [...prevSelected, industry]
    );
  };
  
  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Discover Opportunities</h1>
          <p className="text-secondary-400 text-lg">Explore promising startups and make strategic investments</p>
        </div>
        
        <Link to="/entrepreneurs">
          <Button size="lg" leftIcon={<Zap size={20} />}>
            View All Startups
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Card variant="subtle" hoverable>
          <CardBody>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-secondary-400 mb-1">Total Startups</p>
                <h3 className="text-3xl font-bold text-white">
                  {isLoading ? '...' : entrepreneurs.length}
                </h3>
              </div>
              <div className="p-3 bg-primary-950/40 border border-primary-850/30 rounded-xl">
                <Users size={24} className="text-primary-400" />
              </div>
            </div>
            <p className="text-xs text-secondary-500 mt-3">Active opportunities</p>
          </CardBody>
        </Card>
        
        <Card variant="subtle" hoverable>
          <CardBody>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-secondary-400 mb-1">Industries</p>
                <h3 className="text-3xl font-bold text-white">
                  {isLoading ? '...' : industries.length}
                </h3>
              </div>
              <div className="p-3 bg-accent-950/40 border border-accent-850/30 rounded-xl">
                <BarChart3 size={24} className="text-accent-400" />
              </div>
            </div>
            <p className="text-xs text-secondary-500 mt-3">Diverse sectors</p>
          </CardBody>
        </Card>
        
        <Card variant="subtle" hoverable>
          <CardBody>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-secondary-400 mb-1">Active Connections</p>
                <h3 className="text-3xl font-bold text-white">
                  {isLoading ? '...' : activeConnectionsCount}
                </h3>
              </div>
              <div className="p-3 bg-success-950/40 border border-success-850/30 rounded-xl">
                <TrendingUp size={24} className="text-success-400" />
              </div>
            </div>
            <p className="text-xs text-secondary-500 mt-3">Your portfolio</p>
          </CardBody>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardBody className="space-y-4">
          <div className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-semibold text-secondary-200 mb-2">Search Startups</label>
              <Input
                placeholder="Search by name, industry, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                fullWidth
                startAdornment={<Search size={18} />}
              />
            </div>
            
            {industries.length > 0 && (
              <div>
                <label className="block text-sm font-semibold text-secondary-200 mb-3">Filter by Industry</label>
                <div className="flex flex-wrap gap-2">
                  {industries.map(industry => (
                    <Badge
                      key={industry}
                      variant={selectedIndustries.includes(industry) ? 'primary' : 'gray'}
                      className="cursor-pointer hover:shadow-md transition-smooth"
                      onClick={() => toggleIndustry(industry)}
                    >
                      {industry}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </CardBody>
      </Card>
      
      {/* Entrepreneurs Grid */}
      <div>
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">Featured Startups</h2>
          <p className="text-secondary-400">
            {isLoading ? 'Loading startups...' : `${filteredEntrepreneurs.length} startup${filteredEntrepreneurs.length !== 1 ? 's' : ''} found`}
          </p>
        </div>

        {filteredEntrepreneurs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEntrepreneurs.map((entrepreneur, index) => (
              <div key={entrepreneur.id} className="animate-slide-in" style={{ animationDelay: `${index * 50}ms` }}>
                <EntrepreneurCard
                  entrepreneur={entrepreneur}
                />
              </div>
            ))}
          </div>
        ) : !isLoading ? (
          <Card className="text-center">
            <CardBody className="py-16">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-secondary-950 border border-secondary-800 mb-4">
                <Search size={32} className="text-secondary-650" />
              </div>
              <p className="text-secondary-200 font-semibold mb-2">No startups found</p>
              <p className="text-sm text-secondary-500 mb-6">Try adjusting your search or filters</p>
              <Button 
                variant="soft" 
                onClick={() => {
                  setSearchQuery('');
                  setSelectedIndustries([]);
                }}
              >
                Clear All Filters
              </Button>
            </CardBody>
          </Card>
        ) : null}
      </div>
    </div>
  );
};