"use client";

import { Button } from "@/components/ui/button";
import { Link as MenuLink } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function DropdownMenuBasic() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost">☰</Button>} />
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuItem className="flex-1 justify-center px-0.75 py-1">
            <MenuLink to="/">Home</MenuLink>
          </DropdownMenuItem>
          <DropdownMenuItem className="flex-1 justify-center px-0.75 py-1">
            {" "}
            <MenuLink to="/shop">Shop</MenuLink>
          </DropdownMenuItem>
          <DropdownMenuItem className="flex-1 justify-center px-0.75 py-1">
            <MenuLink to="/product/1">details</MenuLink>
          </DropdownMenuItem>
          <DropdownMenuItem className="flex-1 justify-center px-0.75 py-1">
            {" "}
            <MenuLink to="/cart">Cart</MenuLink>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function DropdownMenuBasicPHone({ cartCount, setIsCartOpen }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline">☰</Button>} />
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuItem className="flex-1 justify-center px-0.75 py-1">
            <MenuLink to="/">Home</MenuLink>
          </DropdownMenuItem>
          <DropdownMenuItem className="flex-1 justify-center px-0.75 py-1">
            <MenuLink to="/shop">Shop</MenuLink>
          </DropdownMenuItem>
          <DropdownMenuItem className="flex-1 justify-center px-0.75 py-1">
            <MenuLink to="/product/1">details</MenuLink>
          </DropdownMenuItem>
          <DropdownMenuItem className="flex-1 justify-center px-0.75 py-1">
            <MenuLink to="/cart">Cart</MenuLink>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="icon-login flex-1 justify-center px-0.75 py-1" />
        <DropdownMenuItem className="icon-search flex-1 justify-center px-0.75 py-1" />
        <DropdownMenuItem className="icon-heart flex-1 justify-center px-0.75 py-1" />
        <DropdownMenuItem
          className="icon-cart flex-1 justify-center px-0.75 py-1"
          onClick={() => setIsCartOpen(true)}
        />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
