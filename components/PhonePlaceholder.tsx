/** 앱 화면 이미지가 준비되기 전까지 쓰는 빈 박스 */
export function PhonePlaceholder({ label }: { label: string }) {
  return (
    <div className="mx-auto flex aspect-[9/18] w-56 items-center justify-center rounded-[2rem] border-2 border-dashed border-line bg-background text-sm text-muted md:w-64">
      {label}
    </div>
  );
}
