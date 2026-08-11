import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

export function AddReview() {
  const [starCount, setStarCount] = useState([2.5]);

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline">Add Review</Button>} />

      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Add Review</DialogTitle>
          <DialogDescription>
            Share your experience with this product.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-5">
          {/* Name */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" name="name" placeholder="Your name" />
          </div>

          {/* Rating */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="rating">Rating</Label>
              <span className="text-sm font-medium">{starCount[0]} / 5</span>
            </div>

            <Slider
              id="rating"
              value={starCount}
              onValueChange={(value) => setStarCount([value])}
              min={0}
              max={5}
              step={0.5}
            />
          </div>

          {/* Comment */}
          <div className="flex flex-col gap-2">
            <Label htmlFor="review-comment">Comment</Label>
            <Input
              id="review-comment"
              name="review-comment"
              placeholder="Write your review..."
            />
          </div>
        </div>

        <DialogFooter>
          <DialogClose render={<Button variant="outline">Cancel</Button>} />

          <Button type="submit">Submit Review</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
