import Image, { type StaticImageData } from "next/image";

/**
 * 앱 화면 이미지를 아이폰 모양 테두리에 담는다. 너비는 className으로 정한다.
 * 두께와 모서리는 cqw(폰 너비의 1%) 단위라서 폰 크기가 달라도 비율이 같다.
 */
export function PhoneFrame({
  src,
  alt,
  className = "w-60 md:w-64",
  preload = false,
}: {
  src: StaticImageData;
  alt: string;
  className?: string;
  preload?: boolean;
}) {
  return (
    <div className={`@container relative shrink-0 ${className}`}>
      <div className="relative rounded-[19.3cqw] bg-[#3a3b50] p-[1.1cqw] shadow-xl shadow-primary/15">
        <div className="rounded-[18.2cqw] bg-black p-[1.8cqw]">
          <div className="relative overflow-hidden rounded-[16.4cqw]">
            <Image
              src={src}
              alt={alt}
              sizes="272px"
              preload={preload}
              className="h-auto w-full"
            />
            {/* 화면 위쪽 카메라 부분 */}
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-[1.7%] h-[4.1%] w-[30.7%] -translate-x-1/2 rounded-full bg-black"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
