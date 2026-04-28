export default function UploadIcon({
  className = '',
  ...props
}: React.SVGProps<SVGSVGElement> & { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className={className}
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6.75V3m0 0 3.75 3.75M21 3h-3.75c-.621 0-1.125.504-1.125 1.125v8.785c0 .202.027.398.078.586l1.92 1.92a4.5 4.5 0 01-2.904 4.137l-.29.087H9a.75.75 0 01-.75-.75V9.75a.75.75 0 00-1.5 0v4.688c0 .414.336.75.75.75h3.75a.75.75 0 01.75.75v.225" />
    </svg>
  );
}