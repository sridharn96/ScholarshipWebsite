import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";
const categories = [
    "All Categories",
    "STEM",
    "Arts & Humanities",
    "Business",
    "Healthcare",
    "Engineering",
    "Sports",
    "Community Service",
];
const locations = [
    "All Locations",
    "United States",
    "International",
    "State Specific",
    "Remote",
];
const ScholarshipFilters = ({ onFiltersChange }) => {
    const [filters, setFilters] = useState({
        search: "",
        category: "",
        minAmount: "",
        location: "",
    });
    const [showFilters, setShowFilters] = useState(false);
    const handleFilterChange = (key, value) => {
        const newFilters = { ...filters, [key]: value };
        setFilters(newFilters);
        onFiltersChange(newFilters);
    };
    const clearFilters = () => {
        const emptyFilters = { search: "", category: "", minAmount: "", location: "" };
        setFilters(emptyFilters);
        onFiltersChange(emptyFilters);
    };
    const hasActiveFilters = Object.values(filters).some(v => v !== "");
    return (<div className="space-y-4">
      {/* Search Bar */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground"/>
          <Input placeholder="Search scholarships by name, organization, or keyword..." value={filters.search} onChange={(e) => handleFilterChange("search", e.target.value)} className="pl-10 h-12 bg-card"/>
        </div>
        <Button variant="outline" className="h-12 px-4" onClick={() => setShowFilters(!showFilters)}>
          <SlidersHorizontal className="w-5 h-5 mr-2"/>
          Filters
        </Button>
        {hasActiveFilters && (<Button variant="ghost" className="h-12 px-4" onClick={clearFilters}>
            <X className="w-5 h-5 mr-2"/>
            Clear
          </Button>)}
      </div>

      {/* Filter Options */}
      {showFilters && (<div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-card rounded-xl border border-border animate-scale-in">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Category</label>
            <Select value={filters.category} onValueChange={(value) => handleFilterChange("category", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select category"/>
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (<SelectItem key={cat} value={cat === "All Categories" ? "" : cat}>
                    {cat}
                  </SelectItem>))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Location</label>
            <Select value={filters.location} onValueChange={(value) => handleFilterChange("location", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select location"/>
              </SelectTrigger>
              <SelectContent>
                {locations.map((loc) => (<SelectItem key={loc} value={loc === "All Locations" ? "" : loc}>
                    {loc}
                  </SelectItem>))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Minimum Amount</label>
            <Select value={filters.minAmount} onValueChange={(value) => handleFilterChange("minAmount", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Any amount"/>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Any amount</SelectItem>
                <SelectItem value="1000">$1,000+</SelectItem>
                <SelectItem value="5000">$5,000+</SelectItem>
                <SelectItem value="10000">$10,000+</SelectItem>
                <SelectItem value="25000">$25,000+</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>)}
    </div>);
};
export default ScholarshipFilters;
