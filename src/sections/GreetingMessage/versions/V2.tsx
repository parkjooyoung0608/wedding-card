import letterPaper from "@/assets/Images/letter-paper.png";
import greetingPhoto from "@/assets/Images/greeting-photo.jpg";
import { GROOM_FIRST_EN, BRIDE_FIRST_EN } from "@/config/config";

/** 영문 이름을 첫 글자만 대문자로 (YONGHO → Yongho) */
const titleCase = (s: string) =>
  s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : s;

const MESSAGE_LINES = [
  "함께 있으면 편안하고,",
  "오래 보아도 여전히 좋은 사람을 만났습니다.",
  "서로의 평생이 되기로 약속하는 날,",
  "늘 저희를 아껴주신 분들과 그 시작을 나누고 싶습니다.",
];

/**
 * 인사말 V2 - 검정 타이틀 밴드 + 폴라로이드/편지지 직접 구현 (디자인 시안)
 */
export default function GreetingMessageV2() {
  return (
    <div className="w-full bg-black text-white pt-28">
      <div className="text-center px-6">
        <h2 className="font-plexSerif text-[1.2rem] tracking-[0.12em]">
          WELCOME TO OUR WEDDING
        </h2>
        <p className="font-dynalight text-lg mt-3">
          {titleCase(GROOM_FIRST_EN)} <span className="text-white">ღ</span>{" "}
          {titleCase(BRIDE_FIRST_EN)}
        </p>
      </div>

      {/* 편지 영역 (검정 배경) */}
      <div className="relative w-full bg-black mt-12 aspect-[400/370] overflow-hidden">
        {/* 편지지 (클립 포함 PNG) + 텍스트 오버레이 */}
        <div className="absolute right-[-7%] top-[10%] w-[105%]">
          <img
            src={letterPaper}
            alt=""
            decoding="async"
            className="block w-full h-auto"
          />
          <div className="absolute left-[24%] right-[13%] top-[24%] bottom-[28%] flex flex-col items-center justify-center -rotate-2">
            <p className="font-nanumPen text-[1.1rem] leading-[1.3] text-[#3f362a] text-center whitespace-nowrap">
              {MESSAGE_LINES.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>
        </div>

        {/* 폴라로이드 사진 */}
        <div className="absolute left-5 top-[1%] w-[38%] -rotate-2 bg-white p-[11px] pb-8 shadow-[0_8px_22px_rgba(0,0,0,0.45)] z-20">
          <img
            src={greetingPhoto}
            alt="신랑 신부"
            decoding="async"
            className="block w-full aspect-square object-cover"
          />
        </div>
      </div>
    </div>
  );
}
