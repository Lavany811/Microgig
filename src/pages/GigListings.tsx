import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Layout from '@/components/layout/Layout';
import { Search, Clock, DollarSign , IndianRupee , MapPin } from 'lucide-react';

const GigListings: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const gigs = [
    {
      id: '1',
      title: 'Social Media Content Creation',
      description: 'Create engaging posts for Instagram and Twitter. Need 10 posts with graphics and captions.',
      client: 'MarketingPro Agency',
      budget: 75,
      category: 'Marketing',
      difficulty: 'Beginner',
      duration: '2-3 days',
      posted: '2 hours ago',
      applicants: 8,
      location: 'Remote',
      skills: ['Social Media', 'Canva', 'Copywriting'],
    },
    {
      id: '2',
      title: 'Data Entry for E-commerce Store',
      description: 'Input product information into our system. Around 200 products with descriptions and prices.',
      client: 'Online Retail Co.',
      budget: 45,
      category: 'Data Entry',
      difficulty: 'Beginner',
      duration: '1-2 days',
      posted: '4 hours ago',
      applicants: 15,
      location: 'Remote',
      skills: ['Excel', 'Attention to Detail'],
    },
    {
      id: '3',
      title: 'Website Usability Testing',
      description: 'Test our new website and provide detailed feedback on user experience and functionality.',
      client: 'TechStartup Inc.',
      budget: 60,
      category: 'Testing',
      difficulty: 'Intermediate',
      duration: '1 day',
      posted: '6 hours ago',
      applicants: 5,
      location: 'Remote',
      skills: ['Web Testing', 'UX Review'],
    },
    {
      id: '4',
      title: 'Content Writing for Blog',
      description: 'Write 3 SEO-optimized blog posts about digital marketing trends. 800-1000 words each.',
      client: 'Digital Marketing Hub',
      budget: 120,
      category: 'Writing',
      difficulty: 'Intermediate',
      duration: '3-5 days',
      posted: '1 day ago',
      applicants: 12,
      location: 'Remote',
      skills: ['Content Writing', 'SEO', 'Marketing'],
    },
    {
      id: '5',
      title: 'Logo Design Feedback',
      description: 'Provide detailed feedback on 5 logo designs. Experience in design principles required.',
      client: 'Creative Studio',
      budget: 35,
      category: 'Design',
      difficulty: 'Intermediate',
      duration: '1 day',
      posted: '1 day ago',
      applicants: 7,
      location: 'Remote',
      skills: ['Design Review', 'Adobe Creative Suite'],
    },
    {
      id: '6',
      title: 'Research Assistant for Academic Paper',
      description: 'Help gather sources and data for research paper on renewable energy. Strong research skills needed.',
      client: 'University Research Lab',
      budget: 90,
      category: 'Research',
      difficulty: 'Advanced',
      duration: '1 week',
      posted: '2 days ago',
      applicants: 3,
      location: 'Remote',
      skills: ['Academic Research', 'Data Analysis'],
    },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Advanced': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Browse Gigs</h1>
          <p className="text-muted-foreground">Find the perfect micro-project to work on</p>
        </div>

        {/* Filters */}
        <Card className="mb-8 shadow-soft">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search gigs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="writing">Writing</SelectItem>
                  <SelectItem value="design">Design</SelectItem>
                  <SelectItem value="marketing">Marketing</SelectItem>
                  <SelectItem value="data-entry">Data Entry</SelectItem>
                  <SelectItem value="testing">Testing</SelectItem>
                  <SelectItem value="research">Research</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="budget-high">Highest Budget</SelectItem>
                  <SelectItem value="budget-low">Lowest Budget</SelectItem>
                  <SelectItem value="applicants">Fewest Applicants</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="gradient" className="w-full">
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Gig Listings */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {gigs.map((gig) => (
            <Card key={gig.id} className="shadow-soft hover:shadow-medium transition-all duration-300">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <CardTitle className="text-lg leading-tight">{gig.title}</CardTitle>
                  <Badge className={getDifficultyColor(gig.difficulty)}>
                    {gig.difficulty}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{gig.client}</p>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-sm">{gig.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {gig.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center">
                    <IndianRupee className="h-4 w-4 text-primary mr-1" />
                    <span className="font-semibold">₹{gig.budget}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 text-primary mr-1" />
                    <span>{gig.duration}</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 text-primary mr-1" />
                    <span>{gig.location}</span>
                  </div>
                  <div className="text-muted-foreground">
                    {gig.applicants} applicants
                  </div>
                </div>

                <div className="flex justify-between items-center pt-2">
                  <span className="text-xs text-muted-foreground">Posted {gig.posted}</span>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                    <Button variant="gradient" size="sm">
                      Apply Now
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <Button variant="outline" size="lg">
            Load More Gigs
          </Button>
        </div>
      </div>
    </Layout>
  );
};

export default GigListings;