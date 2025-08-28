import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Layout from '@/components/layout/Layout';
import { useAuth } from '@/contexts/AuthContext';
import { Plus, Users, Clock, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const ClientDashboard: React.FC = () => {
  const { user } = useAuth();

  const postedGigs = [
    {
      id: '1',
      title: 'Content Writing for Blog Posts',
      budget: 80,
      status: 'active',
      applicants: 12,
      deadline: '2024-01-25',
      posted: '2024-01-10',
    },
    {
      id: '2',
      title: 'Website Testing and Bug Reports',
      budget: 120,
      status: 'in-progress',
      applicants: 8,
      deadline: '2024-01-22',
      posted: '2024-01-08',
      assignedTo: 'Sarah Johnson',
    },
    {
      id: '3',
      title: 'Social Media Graphics Design',
      budget: 95,
      status: 'completed',
      applicants: 15,
      deadline: '2024-01-15',
      posted: '2024-01-05',
      assignedTo: 'Mike Chen',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'in-progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'completed': return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
      default: return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
            <p className="text-muted-foreground">Manage your gigs and find talented students</p>
          </div>
          <Link to="/post-gig">
            <Button variant="gradient" className="flex items-center">
              <Plus className="h-4 w-4 mr-2" />
              Post New Gig
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-soft">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Gigs</CardTitle>
              <Clock className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1</div>
              <p className="text-xs text-muted-foreground">Accepting applications</p>
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">In Progress</CardTitle>
              <Users className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1</div>
              <p className="text-xs text-muted-foreground">Being worked on</p>
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <CheckCircle className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1</div>
              <p className="text-xs text-muted-foreground">Successfully finished</p>
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              <Users className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$295</div>
              <p className="text-xs text-muted-foreground">Across all gigs</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Posted Gigs */}
          <div className="lg:col-span-2">
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle>Your Gigs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {postedGigs.map((gig) => (
                    <div key={gig.id} className="border rounded-lg p-4 hover:shadow-sm transition-shadow">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold">{gig.title}</h3>
                        <Badge className={getStatusColor(gig.status)}>
                          {gig.status.replace('-', ' ')}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground mb-3">
                        <div>Budget: <span className="font-medium text-foreground">${gig.budget}</span></div>
                        <div>Applicants: <span className="font-medium text-foreground">{gig.applicants}</span></div>
                        <div>Deadline: <span className="font-medium text-foreground">{gig.deadline}</span></div>
                        <div>Posted: <span className="font-medium text-foreground">{gig.posted}</span></div>
                      </div>

                      {gig.assignedTo && (
                        <div className="text-sm mb-3">
                          <span className="text-muted-foreground">Assigned to: </span>
                          <span className="font-medium text-primary">{gig.assignedTo}</span>
                        </div>
                      )}

                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">View Details</Button>
                        {gig.status === 'active' && (
                          <Button variant="outline" size="sm">View Applications</Button>
                        )}
                        {gig.status === 'in-progress' && (
                          <Button variant="outline" size="sm">Message Student</Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div>
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Link to="/post-gig">
                  <Button variant="gradient" className="w-full">
                    Post New Gig
                  </Button>
                </Link>
                <Button variant="outline" className="w-full">
                  Browse Students
                </Button>
                <Button variant="outline" className="w-full">
                  Messages
                </Button>
                <Button variant="outline" className="w-full">
                  Payment History
                </Button>
              </CardContent>
            </Card>

            {/* Tips for Clients */}
            <Card className="shadow-soft mt-6">
              <CardHeader>
                <CardTitle>Tips for Success</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="p-3 bg-muted rounded-lg">
                    <strong>Clear Requirements</strong>
                    <p className="text-muted-foreground mt-1">
                      Detailed descriptions get better results and faster completion.
                    </p>
                  </div>
                  <div className="p-3 bg-muted rounded-lg">
                    <strong>Fair Pricing</strong>
                    <p className="text-muted-foreground mt-1">
                      Competitive rates attract more qualified students.
                    </p>
                  </div>
                  <div className="p-3 bg-muted rounded-lg">
                    <strong>Quick Communication</strong>
                    <p className="text-muted-foreground mt-1">
                      Respond promptly to questions and applications.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ClientDashboard;