import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function SearchBarFallback() {
  return (
    <div className="relative w-full">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
      <Input
        placeholder="Search for prompts..."
        className="w-full pl-10 pr-4 py-2"
        disabled // Make it disabled to indicate it's loading
      />
    </div>
  );
}
