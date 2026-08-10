import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ShopToolbar({ resultsText }) {
  return (
    <div className="w-full h-[100px] bg-[#F9F1E7] flex items-center justify-between px-[100px]">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3">
          <i className="icon-filter text-[25px] text-black"></i>
          <span className="text-[20px] font-normal text-black">Filter</span>
        </div>
        <div className="flex items-center gap-4">
          <i className="icon-grid text-[24px] text-black cursor-pointer"></i>
          <i className="icon-list text-[24px] text-black cursor-pointer"></i>
        </div>
        <span className="w-px h-[30px] bg-black/30"></span>
        <p className="text-base text-black w-[237px]">{resultsText}</p>
      </div>

      <div className="flex items-center gap-[29px]">
        <div className="flex items-center gap-[17px]">
          <span className="text-[20px] font-normal text-black">Show</span>
          <Select defaultValue="16">
            <SelectTrigger className="w-[55px] h-[55px] justify-center border-none bg-white text-text-footer text-base [&>svg]:hidden">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="16">16</SelectItem>
              <SelectItem value="32">32</SelectItem>
              <SelectItem value="48">48</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-[17px]">
          <span className="text-[20px] font-normal text-black">Sort by</span>
          <Select defaultValue="Default">
            <SelectTrigger className="w-[188px] h-[55px] border-none bg-white text-text-footer text-base">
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
