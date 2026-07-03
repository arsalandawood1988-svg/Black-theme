'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Heart, MapPin, Briefcase, GraduationCap, BadgeCheck, Crown, Filter, X, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';

interface Profile {
  id: string;
  first_name: string;
  last_name: string;
  gender: 'male' | 'female';
  date_of_birth: string;
  city: string;
  country: string;
  profession: string | null;
  education: string | null;
  photo_url: string | null;
  is_verified: boolean;
  is_premium: boolean;
  marital_status: string | null;
  height_cm: number | null;
}

const cities = ['Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Multan', 'Faisalabad', 'Peshawar', 'Quetta', 'Sialkot', 'Gujranwala'];
const educations = ['High School', 'Bachelor', 'Master', 'M.Phil', 'PhD', 'MBBS', 'Engineering', 'CA/ACCA', 'Law'];
const professions = ['Doctor', 'Engineer', 'Teacher', 'Business', 'Government', 'IT Professional', 'Manager', 'Accountant', 'Lawyer', 'Other'];

function calculateAge(dob: string): number {
  const today = new Date();
  const birthDate = new Date(dob);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}

function SearchContent() {
  const searchParams = useSearchParams();
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);

  // Filters
  const [gender, setGender] = useState(searchParams.get('gender') || '');
  const [ageMin, setAgeMin] = useState<number[]>([parseInt(searchParams.get('ageMin') || '18')]);
  const [ageMax, setAgeMax] = useState<number[]>([parseInt(searchParams.get('ageMax') || '50')]);
  const [city, setCity] = useState(searchParams.get('city') || '');
  const [education, setEducation] = useState('');
  const [profession, setProfession] = useState('');
  const [maritalStatus, setMaritalStatus] = useState('');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [premiumOnly, setPremiumOnly] = useState(false);

  const [searchInput, setSearchInput] = useState('');

  useEffect(() => {
    fetchProfiles();
  }, [currentPage]);

  const fetchProfiles = async () => {
    setLoading(true);
    try {
      let query = supabase
        .from('profiles')
        .select('*', { count: 'exact' })
        .eq('is_active', true)
        .eq('is_visible', true);

      if (gender) {
        query = query.eq('gender', gender);
      }
      if (city) {
        query = query.ilike('city', `%${city}%`);
      }
      if (education) {
        query = query.ilike('education', `%${education}%`);
      }
      if (profession) {
        query = query.ilike('profession', `%${profession}%`);
      }
      if (maritalStatus) {
        query = query.eq('marital_status', maritalStatus);
      }
      if (verifiedOnly) {
        query = query.eq('is_verified', true);
      }
      if (premiumOnly) {
        query = query.eq('is_premium', true);
      }

      // Age filter - calculate approximate year range
      const today = new Date();
      const minYear = today.getFullYear() - ageMax[0];
      const maxYear = today.getFullYear() - ageMin[0];
      query = query.gte('date_of_birth', `${minYear}-01-01`).lte('date_of_birth', `${maxYear}-12-31`);

      // Pagination
      const from = (currentPage - 1) * 12;
      const to = from + 11;
      query = query.range(from, to).order('is_premium', { ascending: false }).order('created_at', { ascending: false });

      const { data, count } = await query;

      setProfiles(data || []);
      setTotalPages(Math.ceil((count || 0) / 12));
    } catch (error) {
      console.error('Error fetching profiles:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    setCurrentPage(1);
    fetchProfiles();
  };

  const clearFilters = () => {
    setGender('');
    setAgeMin([18]);
    setAgeMax([50]);
    setCity('');
    setEducation('');
    setProfession('');
    setMaritalStatus('');
    setVerifiedOnly(false);
    setPremiumOnly(false);
    setCurrentPage(1);
    fetchProfiles();
  };

  const FilterSidebar = () => (
    <div className="space-y-6">
      {/* Gender */}
      <div>
        <h4 className="font-semibold text-navy-800 mb-3">Looking For</h4>
        <Select value={gender} onValueChange={setGender}>
          <SelectTrigger>
            <SelectValue placeholder="Select gender" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="male">Groom</SelectItem>
            <SelectItem value="female">Bride</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Age Range */}
      <div>
        <h4 className="font-semibold text-navy-800 mb-3">Age Range</h4>
        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-600">Min Age: {ageMin[0]}</label>
            <Slider value={ageMin} onValueChange={setAgeMin} min={18} max={50} step={1} className="mt-2" />
          </div>
          <div>
            <label className="text-sm text-gray-600">Max Age: {ageMax[0]}</label>
            <Slider value={ageMax} onValueChange={setAgeMax} min={18} max={50} step={1} className="mt-2" />
          </div>
        </div>
      </div>

      {/* City */}
      <div>
        <h4 className="font-semibold text-navy-800 mb-3">City</h4>
        <Select value={city} onValueChange={setCity}>
          <SelectTrigger>
            <SelectValue placeholder="Select city" />
          </SelectTrigger>
          <SelectContent>
            {cities.map((c) => (
              <SelectItem key={c} value={c.toLowerCase()}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Education */}
      <div>
        <h4 className="font-semibold text-navy-800 mb-3">Education</h4>
        <Select value={education} onValueChange={setEducation}>
          <SelectTrigger>
            <SelectValue placeholder="Select education" />
          </SelectTrigger>
          <SelectContent>
            {educations.map((e) => (
              <SelectItem key={e} value={e.toLowerCase()}>{e}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Profession */}
      <div>
        <h4 className="font-semibold text-navy-800 mb-3">Profession</h4>
        <Select value={profession} onValueChange={setProfession}>
          <SelectTrigger>
            <SelectValue placeholder="Select profession" />
          </SelectTrigger>
          <SelectContent>
            {professions.map((p) => (
              <SelectItem key={p} value={p.toLowerCase()}>{p}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Marital Status */}
      <div>
        <h4 className="font-semibold text-navy-800 mb-3">Marital Status</h4>
        <Select value={maritalStatus} onValueChange={setMaritalStatus}>
          <SelectTrigger>
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="never_married">Never Married</SelectItem>
            <SelectItem value="divorced">Divorced</SelectItem>
            <SelectItem value="widowed">Widowed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Checkboxes */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Checkbox checked={verifiedOnly} onCheckedChange={(checked) => setVerifiedOnly(checked as boolean)} />
          <label className="text-sm text-gray-700 cursor-pointer">Verified Profiles Only</label>
        </div>
        <div className="flex items-center gap-2">
          <Checkbox checked={premiumOnly} onCheckedChange={(checked) => setPremiumOnly(checked as boolean)} />
          <label className="text-sm text-gray-700 cursor-pointer">Premium Profiles Only</label>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-4 border-t">
        <Button variant="outline" onClick={clearFilters} className="flex-1">
          Clear
        </Button>
        <Button onClick={handleSearch} className="flex-1 bg-navy-600 hover:bg-navy-700">
          Apply
        </Button>
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-gray-50">
      <Header />

      {/* Search Header */}
      <div className="bg-white border-b pt-24 pb-6">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Search by name, profession, education..."
                className="pl-12 h-12"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
            </div>

            {/* Mobile Filter Button */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="md:hidden h-12 gap-2">
                  <Filter className="w-4 h-4" />
                  Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 overflow-y-auto">
                <SheetHeader>
                  <SheetTitle>Filter Profiles</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <FilterSidebar />
                </div>
              </SheetContent>
            </Sheet>

            <Button onClick={handleSearch} className="h-12 bg-navy-600 hover:bg-navy-700 px-8">
              Search
            </Button>
          </div>
        </div>
      </div>

      <div className="container-custom py-8">
        <div className="flex gap-8">
          {/* Desktop Filters Sidebar */}
          <aside className="hidden md:block w-64 flex-shrink-0">
            <Card className="sticky top-28">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-display text-lg font-semibold text-navy-800">Filters</h3>
                  <Button variant="ghost" size="sm" onClick={clearFilters} className="text-gray-500">
                    Clear All
                  </Button>
                </div>
                <FilterSidebar />
              </CardContent>
            </Card>
          </aside>

          {/* Results */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="font-display text-2xl font-semibold text-navy-800">Search Results</h1>
                <p className="text-gray-600 text-sm mt-1">
                  {profiles.length} profiles found
                </p>
              </div>
              <Select defaultValue="relevance">
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Relevance</SelectItem>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="oldest">Oldest First</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Active Filters */}
            {(gender || city || education || profession) && (
              <div className="flex flex-wrap gap-2 mb-6">
                {gender && (
                  <Badge variant="secondary" className="gap-1">
                    {gender === 'male' ? 'Groom' : 'Bride'}
                    <button onClick={() => setGender('')}>
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                )}
                {city && (
                  <Badge variant="secondary" className="gap-1">
                    {city}
                    <button onClick={() => setCity('')}>
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                )}
                {education && (
                  <Badge variant="secondary" className="gap-1">
                    {education}
                    <button onClick={() => setEducation('')}>
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                )}
                {profession && (
                  <Badge variant="secondary" className="gap-1">
                    {profession}
                    <button onClick={() => setProfession('')}>
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                )}
              </div>
            )}

            {/* Profiles Grid */}
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <Card key={i} className="overflow-hidden">
                    <div className="aspect-[4/5] bg-gray-200 animate-pulse" />
                    <CardContent className="p-5">
                      <div className="h-5 bg-gray-200 rounded animate-pulse mb-2" />
                      <div className="h-4 bg-gray-200 rounded animate-pulse w-1/2" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : profiles.length === 0 ? (
              <div className="text-center py-16">
                <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="font-display text-xl text-gray-600 mb-2">No profiles found</h3>
                <p className="text-gray-500 mb-6">Try adjusting your filters to find more matches</p>
                <Button onClick={clearFilters} variant="outline">Clear All Filters</Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {profiles.map((profile) => (
                  <Link key={profile.id} href={`/profile/${profile.id}`}>
                    <Card className="card-hover overflow-hidden border-0 shadow-md cursor-pointer group">
                      <div className="relative">
                        <div className="aspect-[4/5] overflow-hidden bg-gray-100">
                          {profile.photo_url ? (
                            <img
                              src={profile.photo_url}
                              alt={profile.first_name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-navy-100 to-navy-50">
                              <UserIcon gender={profile.gender} />
                            </div>
                          )}
                        </div>
                        {profile.is_premium && (
                          <div className="absolute top-4 left-4 bg-gold-500 text-navy-900 px-2 py-1 rounded-full flex items-center gap-1 text-xs font-medium">
                            <Crown className="w-3 h-3" />
                            Premium
                          </div>
                        )}
                        {profile.is_verified && (
                          <div className="absolute top-4 right-4 bg-green-500 text-white p-1.5 rounded-full">
                            <BadgeCheck className="w-4 h-4" />
                          </div>
                        )}
                      </div>
                      <CardContent className="p-5">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-display text-lg font-semibold text-navy-800">
                              {profile.first_name} {profile.last_name?.[0]}.
                            </h3>
                            <p className="text-navy-600 text-sm">
                              {calculateAge(profile.date_of_birth)} years
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-gray-400 hover:text-red-500"
                            onClick={(e) => e.preventDefault()}
                          >
                            <Heart className="w-5 h-5" />
                          </Button>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <MapPin className="w-4 h-4 text-gold-500" />
                            <span>{profile.city}, {profile.country}</span>
                          </div>
                          {profile.profession && (
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Briefcase className="w-4 h-4 text-gold-500" />
                              <span>{profile.profession}</span>
                            </div>
                          )}
                          {profile.education && (
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <GraduationCap className="w-4 h-4 text-gold-500" />
                              <span>{profile.education}</span>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <Button
                  variant="outline"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                {[...Array(Math.min(totalPages, 5))].map((_, i) => (
                  <Button
                    key={i}
                    variant={currentPage === i + 1 ? 'default' : 'outline'}
                    onClick={() => setCurrentPage(i + 1)}
                    className={currentPage === i + 1 ? 'bg-navy-600' : ''}
                  >
                    {i + 1}
                  </Button>
                ))}
                <Button
                  variant="outline"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(currentPage + 1)}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}

function UserIcon({ gender }: { gender: 'male' | 'female' }) {
  return (
    <div className="w-24 h-24 rounded-full bg-white/50 flex items-center justify-center">
      <svg className="w-12 h-12 text-navy-300" fill="currentColor" viewBox="0 0 24 24">
        {gender === 'male' ? (
          <path d="M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 10c4.42 0 8 1.79 8 4v2H4v-2c0-2.21 3.58-4 8-4z" />
        ) : (
          <path d="M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 10c4.42 0 8 1.79 8 4v2H4v-2c0-2.21 3.58-4 8-4z" />
        )}
      </svg>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-24">Loading...</div>}>
      <SearchContent />
    </Suspense>
  );
}
