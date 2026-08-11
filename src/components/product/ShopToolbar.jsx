import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ShopToolbar({ resultsText }) {
  return (
    <div className="w-full h-[6.25rem] bg-background-secondary font-primary flex items-center justify-between px-[6.25rem]">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3">
          <i className="icon-filter text-[1.5625rem] text-black"></i>
          <span className="text-[1.25rem] font-normal text-black">Filter</span>
        </div>
        <div className="flex items-center gap-4">
          <i className="icon-grid text-[1.5rem] text-black cursor-pointer"></i>
          <i className="icon-list text-[1.5rem] text-black cursor-pointer"></i>
        </div>
        <span className="w-px h-[1.875rem] bg-black/30"></span>
        <p className="text-base text-black w-[14.8125rem]">{resultsText}</p>
      </div>

      <div className="flex items-center gap-[1.8125rem]">
        <div className="flex items-center gap-[1.0625rem]">
          <span className="text-[1.25rem] font-normal text-black">Show</span>
          <Select defaultValue="16">
            <SelectTrigger className="w-[3.4375rem] h-[3.4375rem] justify-center border-none bg-white text-text-footer text-base [&>svg]:hidden">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="16">16</SelectItem>
              <SelectItem value="32">32</SelectItem>
              <SelectItem value="48">48</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-[1.0625rem]">
          <span className="text-[1.25rem] font-normal text-black">Sort by</span>
          <Select defaultValue="Default">
            <SelectTrigger className="w-[11.75rem] h-[3.4375rem] border-none bg-white text-text-footer text-base">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Default">Default</SelectItem>
              <SelectItem value="Popularity">Popularity</SelectItem>
              <SelectItem value="Latest">Latest</SelectItem>
              <SelectItem value="Price">Price</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
