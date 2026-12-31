import aboutUsBg from "@/assets/Images/about-us-bg.png";
import groomParents from "@/assets/Images/groom-parents.png";
import brideParents from "@/assets/Images/bride-parents.png";
import babyGroom from "@/assets/Images/baby-groom.png";
import babyBride from "@/assets/Images/baby-bride.png";
import {
  BRIDE_FATHER,
  BRIDE_FIRST,
  BRIDE_MOTHER,
  GROOM_FATHER,
  GROOM_FIRST,
  GROOM_MOTHER,
} from "@/config/config";

/**
 * 부모님 소개 V2 - 부모님 사진 + 아기 사진 오버랩 (디자인 시안)
 */
export default function AboutUsV2() {
  return (
    <div
      className="w-full py-24 px-6 text-center text-[#222]"
      style={{
        backgroundImage: `url(${aboutUsBg})`,
        backgroundSize: "100% auto",
        backgroundRepeat: "repeat-y",
      }}
    >
      {/* 신랑 */}
      <div className="mb-28">
        <p className="text-[0.85rem] leading-tight text-[#444]">
          {GROOM_FATHER} & {GROOM_MOTHER}의
        </p>
        <p className="text-[1.05rem] font-bold mt-0.5 leading-tight">
          아들 {GROOM_FIRST}
        </p>

        <div className="relative inline-block w-[80%] mt-5">
          <img
            src={groomParents}
            alt="신랑 부모님"
            decoding="async"
            className="block w-full h-auto"
          />
          <img
            src={babyGroom}
            alt={`어린 시절 ${GROOM_FIRST}`}
            decoding="async"
            className="absolute -right-8 -bottom-9 w-[52%] drop-shadow-[0_4px_10px_rgba(0,0,0,0.25)]"
          />
        </div>
      </div>

      {/* 신부 */}
      <div>
        <p className="text-[0.85rem] leading-tight text-[#444]">
          {BRIDE_FATHER} & {BRIDE_MOTHER}의
        </p>
        <p className="text-[1.05rem] font-bold mt-0.5 leading-tight">
          딸 {BRIDE_FIRST}
        </p>

        <div className="relative inline-block w-[80%] mt-5">
          <img
            src={brideParents}
            alt="신부 부모님"
            decoding="async"
            className="block w-full h-auto"
          />
          <img
            src={babyBride}
            alt={`어린 시절 ${BRIDE_FIRST}`}
            decoding="async"
            className="absolute -left-8 -bottom-7 w-[48%] drop-shadow-[0_4px_10px_rgba(0,0,0,0.25)]"
          />
        </div>
      </div>
    </div>
  );
}
