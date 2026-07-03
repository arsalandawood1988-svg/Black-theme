'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, User, MapPin } from 'lucide-react';

const ageRanges = [
  { value: '18-25', label: '18 - 25 years' },
  { value: '26-30', label: '26 - 30 years' },
  { value: '31-35', label: '31 - 35 years' },
  { value: '36-40', label: '36 - 40 years' },
  { value: '41-50', label: '41 - 50 years' },
  { value: '50+', label: '50+ years' },
];

const cities = [
  'Lahore',
  'Karachi',
  'Islamabad',
  'Rawalpindi',
  'Multan',
  'Faisalabad',
  'Peshawar',
  'Quetta',
  'Sialkot',
  'Gujranwala',
];

export function QuickSearch() {
  const router = useRouter();
  const [gender, setGender] = useState<string>('');
  const [ageRange, setAgeRange] = useState<string>('');
  const [city, setCity] = useState<string>('');

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (gender) params.append('gender', gender);
    if (ageRange) params.append('age', ageRange);
    if (city) params.append('city', city);
    router.push(`/search?${params.toString()}`);
  };

  return (
    <section className="relative -mt-16 z-20 px-4">
      <div className="container-custom">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-navy-100 flex items-center justify-center">
              <Search className="w-5 h-5 text-navy-600" />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-navy-800">Quick Search</h2>
              <p className="text-sm text-gray-500">Find your perfect match</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Gender */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Looking For</label>
              <Select value={gender} onValueChange={setGender}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span>Groom</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="female">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span>Bride</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Age */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Age Range</label>
              <Select value={ageRange} onValueChange={setAgeRange}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select age range" />
                </SelectTrigger>
                <SelectContent>
                  {ageRanges.map((range) => (
                    <SelectItem key={range.value} value={range.value}>
                      {range.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* City */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
              <Select value={city} onValueChange={setCity}>
                <SelectTrigger className="h-12">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <SelectValue placeholder="Select city" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  {cities.map((c) => (
                    <SelectItem key={c} value={c.toLowerCase()}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Search Button */}
            <div className="flex items-end">
              <Button
                onClick={handleSearch}
                className="w-full h-12 bg-navy-600 hover:bg-navy-700 text-white font-medium gap-2"
              >
                <Search className="w-4 h-4" />
                Search
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
