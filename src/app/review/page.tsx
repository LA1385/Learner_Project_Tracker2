import ReviewQueue from "@/components/ReviewQueue";
import TrackerAccess from "@/components/TrackerAccess";

export default function ReviewPage() {
  return <TrackerAccess role="instructor"><ReviewQueue /></TrackerAccess>;
}
