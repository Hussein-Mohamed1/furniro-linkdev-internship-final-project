import { useEffect, useState } from "react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "../ui/button";

const colors = [
  {
    value: "#b88e2f",
    name: "Golden Brown",
  },
  {
    value: "#2e86ab",
    name: "Ocean Blue",
  },
  {
    value: "#6d4c9f",
    name: "Royal Purple",
  },
  {
    value: "#2a9d5c",
    name: "Forest Green",
  },
];

function applyColor(color) {
  document.documentElement.style.setProperty("--color-primary", color);
}

export default function SettingsPanel() {
  const [selectedColor, setSelectedColor] = useState(colors[0].value);

  useEffect(() => {
    const savedColor = localStorage.getItem("primaryColor");

    if (savedColor) {
      setSelectedColor(savedColor);
      applyColor(savedColor);
    }
  }, []);

  const handleSave = (color) => {
    applyColor(color);

    localStorage.setItem("primaryColor", color);
  };

  return (
    <Sheet>
      <SheetTrigger
        render={
          <button
            className="group fixed top-1/2 right-0 z-50 flex h-11 w-11
                 -translate-y-1/2 items-center justify-center
                 rounded-l-lg bg-primary text-white cursor-pointer"
            aria-label="Open customization settings"
          >
            <span className="icon-settings text-xl transition-all duration-300 group-hover:rotate-90" />
          </button>
        }
      />

      <SheetContent>
        <SheetHeader>
          <SheetTitle>Customization</SheetTitle>
        </SheetHeader>

        <div className="flex flex-col gap-7 p-5">
          <section className="flex flex-col gap-3.5">
            <span className="border-b pb-1.5 text-sm font-bold tracking-[1px] text-text-secondary uppercase">
              Primary Color
            </span>

            <div className="flex flex-wrap items-center gap-3">
              {colors.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  title={color.name}
                  aria-label={`Select ${color.name}`}
                  onClick={() => setSelectedColor(color.value)}
                  className={`size-6 rounded-full
                                border-2 border-transparent
                                transition-all duration-200
                                hover:scale-120
                                ${
                                  selectedColor === color.value
                                    ? "scale-115 ring-2 ring-primary ring-offset-2"
                                    : ""
                                }`}
                  style={{
                    backgroundColor: color.value,
                  }}
                />
              ))}
            </div>
          </section>
        </div>
        <SheetFooter>
          <Button type="button" onClick={() => handleSave(selectedColor)}>
            Save changes
          </Button>
          <SheetClose render={<Button variant="outline">Close</Button>} />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
