import { useState } from "react";
import { useParams } from "react-router-dom";
import { useAddProductReview } from "@/hooks/useProduct";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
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
import { toast } from "sonner";

export function AddReview() {
  const [starCount, setStarCount] = useState([2.5]);
  const [name, setName] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const { productId } = useParams();
  const { mutate: addReview, isPending } = useAddProductReview();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !reviewComment) {
      toast.error("Please fill in all the fields");
      return;
    }

    addReview(
      {
        id: productId,
        reviewData: { name, review: reviewComment, stars: starCount[0] },
      },
      {
        onSuccess: () => {
          toast.success("Review added successfully");
          setIsOpen(false);
          setName("");
          setReviewComment("");
          setStarCount([2.5]);
        },
        onError: () => {
          toast.error("Failed to add review");
        },
      },
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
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
            <Input
              id="name"
              name="name"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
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
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
            />
          </div>
        </div>

        <DialogFooter>
          <DialogClose render={<Button variant="outline">Cancel</Button>} />

          <Button type="button" onClick={handleSubmit} disabled={isPending}>
            {isPending && <Spinner className="mr-2" />}
            Submit Review
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
