import { cn } from "@/lib/utils";
import type { SVGProps } from "react";

export function BluebirdLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-6 w-6", props.className)}
      {...props}
    >
      <path d="M22,5.22A7.32,7.32,0,0,0,16.1,3.4a7.17,7.17,0,0,0-5.4,1.86,2.33,2.33,0,0,1-3-.12,2.4,2.4,0,0,0-3.37.28,2.36,2.36,0,0,0,0,3.34L9.84,15.1a2.38,2.38,0,0,0,3.37,0L22,6.54A2.36,2.36,0,0,0,22,5.22Z" />
      <path d="M18,9,11.5,15.5a1,1,0,0,1-1.41,0l-1-1a1,1,0,0,1,0-1.41L12.5,9.5" />
      <path d="M12.45,17.59a2.37,2.37,0,0,0,2.68.59l4.5-2.6a1,1,0,0,0,0-1.78L15,11.5" />
    </svg>
  );
}
