import { Search } from "lucide-react";
import { forwardRef } from "react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface SearchFieldProps
  extends Omit<React.ComponentProps<"input">, "type" | "size"> {
  containerClassName?: string;
}

const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(
  function SearchField(
    { placeholder = "Search…", containerClassName, className, ...inputProps },
    ref,
  ) {
    return (
      <div className={cn("relative flex flex-1 items-center", containerClassName)}>
        <Search className="pointer-events-none absolute left-3.5 size-4 text-muted-foreground" />
        <Input
          ref={ref}
          type="search"
          placeholder={placeholder}
          className={cn(
            "h-[42px] w-full rounded-[10px] border-border bg-white pr-3.5 pl-10 font-outfit text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/20",
            className,
          )}
          {...inputProps}
        />
      </div>
    );
  },
);

export default SearchField;
