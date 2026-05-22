import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScholarshipCard from "@/components/scholarships/ScholarshipCard";
import ScholarshipFilters from "@/components/scholarships/ScholarshipFilters";
import { Badge } from "@/components/ui/badge";
// Mock data for scholarships
const mockScholarships = [
    {
        id: "1",
        title: "Tech Innovation Scholarship",
        organization: "Silicon Valley Foundation",
        amount: 25000,
        deadline: "2026-03-15",
        location: "United States",
        category: "STEM",
        slots: 10,
        description: "Supporting the next generation of tech innovators pursuing degrees in computer science, data science, or related fields.",
        eligibility: ["Undergraduate students", "3.5+ GPA", "US citizen or permanent resident"],
    },
    {
        id: "2",
        title: "Future Healthcare Leaders Award",
        organization: "Medical Education Trust",
        amount: 15000,
        deadline: "2026-02-28",
        location: "United States",
        category: "Healthcare",
        slots: 25,
        description: "Empowering students pursuing careers in healthcare, medicine, nursing, or public health.",
        eligibility: ["Pre-med or healthcare major", "2.8+ GPA", "Community service experience"],
    },
    {
        id: "3",
        title: "Creative Arts Excellence Grant",
        organization: "National Arts Council",
        amount: 10000,
        deadline: "2026-04-01",
        location: "International",
        category: "Arts & Humanities",
        slots: 50,
        description: "Supporting talented artists, musicians, writers, and performers in their creative pursuits.",
        eligibility: ["Arts or humanities major", "Portfolio required", "Any nationality"],
    },
    {
        id: "4",
        title: "Women in Engineering Scholarship",
        organization: "Engineering Diversity Initiative",
        amount: 20000,
        deadline: "2026-01-30",
        location: "United States",
        category: "Engineering",
        slots: 15,
        description: "Promoting gender diversity in engineering by supporting women pursuing engineering degrees.",
        eligibility: ["Female students", "Engineering major", "Sophomore or above"],
    },
    {
        id: "5",
        title: "Community Service Leadership Award",
        organization: "Civic Leaders Foundation",
        amount: 8000,
        deadline: "2026-05-15",
        location: "United States",
        category: "Community Service",
        slots: 30,
        description: "Recognizing students who have demonstrated exceptional commitment to community service and leadership.",
        eligibility: ["100+ volunteer hours", "Any major", "Leadership experience required"],
    },
    {
        id: "6",
        title: "Global Business Scholarship",
        organization: "International Commerce Institute",
        amount: 18000,
        deadline: "2026-03-30",
        location: "International",
        category: "Business",
        slots: 20,
        description: "Supporting future business leaders with a global perspective and entrepreneurial spirit.",
        eligibility: ["Business or economics major", "International experience preferred", "3.0+ GPA"],
    },
];
const Scholarships = () => {
    const [filters, setFilters] = useState({
        search: "",
        category: "",
        minAmount: "",
        location: "",
    });
    const filteredScholarships = mockScholarships.filter((scholarship) => {
        const matchesSearch = scholarship.title.toLowerCase().includes(filters.search.toLowerCase()) ||
            scholarship.organization.toLowerCase().includes(filters.search.toLowerCase()) ||
            scholarship.description.toLowerCase().includes(filters.search.toLowerCase());
        const matchesCategory = !filters.category || scholarship.category === filters.category;
        const matchesLocation = !filters.location || scholarship.location === filters.location;
        const matchesAmount = !filters.minAmount || scholarship.amount >= parseInt(filters.minAmount);
        return matchesSearch && matchesCategory && matchesLocation && matchesAmount;
    });
    return (<div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Browse Scholarships
            </h1>
            <p className="text-muted-foreground text-lg">
              Discover opportunities that match your profile and goals
            </p>
          </div>

          {/* Filters */}
          <div className="mb-8">
            <ScholarshipFilters onFiltersChange={setFilters}/>
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">
                Showing <span className="font-semibold text-foreground">{filteredScholarships.length}</span> scholarships
              </span>
              {filters.category && (<Badge variant="secondary">{filters.category}</Badge>)}
            </div>
          </div>

          {/* Scholarships Grid */}
          {filteredScholarships.length > 0 ? (<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredScholarships.map((scholarship) => (<ScholarshipCard key={scholarship.id} scholarship={scholarship}/>))}
            </div>) : (<div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-foreground mb-2">No scholarships found</h3>
              <p className="text-muted-foreground">Try adjusting your filters to find more opportunities</p>
            </div>)}
        </div>
      </main>
      <Footer />
    </div>);
};
export default Scholarships;
