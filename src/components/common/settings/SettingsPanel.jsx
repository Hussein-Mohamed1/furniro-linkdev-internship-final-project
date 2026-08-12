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
import { Button } from "../../ui/button";
import ColorSelector from "./ColorSelector";
import FontSelector from "./FontSelector";
import { colors, fontPairs, fontSizes } from "@/data/customizationData";
import FontSizeSelector from "./FontSizeSelector";
import CurrencySelector from "./CurrencySelector";
import ThemeToggle from "./ThemeToggle";
import { toast } from "sonner";

function applyColor(color) {
  document.documentElement.style.setProperty("--color-primary", color);
}

function applyFontPair(pair) {
  document.documentElement.style.setProperty(
    "--font-primary",
    `"${pair.primary}", sans-serif`,
  );
  document.documentElement.style.setProperty(
    "--font-secondary",
    `"${pair.secondary}", sans-serif`,
  );
}

function applyFontSize(size) {
  document.documentElement.style.fontSize = size;
}

export default function SettingsPanel() {
  const [selectedColor, setSelectedColor] = useState(colors[0].value);
  const [selectedFont, setSelectedFont] = useState(fontPairs[0].id);
  const [selectedSize, setSelectedSize] = useState(fontSizes[1].value);

  useEffect(() => {
    const savedColor = localStorage.getItem("primaryColor");
    if (savedColor) {
      setSelectedColor(savedColor);
      applyColor(savedColor);
    }

    const savedFont = localStorage.getItem("fontPair");
    if (savedFont) {
      const pair = fontPairs.find((f) => f.id === savedFont);
      if (pair) {
        setSelectedFont(pair.id);
        applyFontPair(pair);
      }
    }

    const savedSize = localStorage.getItem("fontSize");
    if (savedSize) {
      setSelectedSize(savedSize);
      applyFontSize(savedSize);
    }
  }, []);

  const handleSave = () => {
    applyColor(selectedColor);
    localStorage.setItem("primaryColor", selectedColor);

    const pair = fontPairs.find((f) => f.id === selectedFont);
    if (pair) {
      applyFontPair(pair);
      localStorage.setItem("fontPair", pair.id);
    }

    applyFontSize(selectedSize);
    localStorage.setItem("fontSize", selectedSize);
    toast.success("Settings saved successfully");
  };

  return (
    <Sheet className="font-primary">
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

      <SheetContent className="font-primary">
        <SheetHeader className="pb-1 pt-3 px-4">
          <SheetTitle>Customization</SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto flex flex-col gap-3.5 px-4 py-1">
          {/* Theme toggle */}
          <ThemeToggle />

          {/* Primary Color selector */}
          <ColorSelector
            colors={colors}
            selectedColor={selectedColor}
            setSelectedColor={setSelectedColor}
          />

          {/* Font Pair selector */}
          <FontSelector
            fontPairs={fontPairs}
            selectedFont={selectedFont}
            setSelectedFont={setSelectedFont}
          />

          {/* Font Size selector */}
          <FontSizeSelector
            fontSizes={fontSizes}
            selectedSize={selectedSize}
            setSelectedSize={setSelectedSize}
          />

          {/* Currency selector */}
          <CurrencySelector />
        </div>

        <SheetFooter className="pt-2 pb-4 px-4">
          <Button type="button" onClick={() => handleSave(selectedColor)}>
            Save changes
          </Button>
          <SheetClose render={<Button variant="outline">Close</Button>} />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
