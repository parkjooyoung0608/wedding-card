import { useEffect, useRef, useState } from "react";
import footerPhoto from "@/assets/Images/footer-photo.png";
import Toast from "@/components/Toast";
import { GROOM_FULL, BRIDE_FULL } from "@/config/config";

/** 공유 링크를 항상 배포 주소로 고정 (localhost 등 어디서 눌러도 동일) */
const SITE_URL = "https://wedding-card-yhjy.web.app";

function KakaoIcon() {
  return (
    <span className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-full bg-[#FEE500]">
      <svg viewBox="0 0 24 24" className="w-[11px] h-[11px]" fill="#3C1E1E">
        <path d="M12 3C6.48 3 2 6.54 2 10.9c0 2.8 1.86 5.26 4.66 6.65l-.95 3.52c-.08.31.27.56.54.38l4.18-2.78c.51.07 1.03.11 1.57.11 5.52 0 10-3.54 10-7.88S17.52 3 12 3z" />
      </svg>
    </span>
  );
}

/**
 * 푸터 - 사진 + Thank you + 공유 + 레이스 블랙 푸터 (디자인 시안)
 */
export default function Footer() {
  const [showToast, setShowToast] = useState(false);
  const toastTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (window.Kakao && !window.Kakao.isInitialized()) {
      window.Kakao.init(import.meta.env.VITE_KAKAO_API_KEY);
    }
    return () => window.clearTimeout(toastTimer.current);
  }, []);

  const handleKakaoShare = () => {
    const { Kakao } = window;
    if (!Kakao || !Kakao.isInitialized()) {
      console.error("Kakao SDK not initialized");
      return;
    }

    Kakao.Share.sendDefault({
      objectType: "feed",
      content: {
        title: `${GROOM_FULL} ♥ ${BRIDE_FULL} 결혼합니다.`,
        description: "2027.06.05 토요일 오전 11시\n더화이트베일",
        imageUrl: `${SITE_URL}/og-image.jpg`,
        link: {
          mobileWebUrl: SITE_URL,
          webUrl: SITE_URL,
        },
      },
      buttons: [
        {
          title: "청첩장 보기",
          link: {
            mobileWebUrl: SITE_URL,
            webUrl: SITE_URL,
          },
        },
      ],
    });
  };

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(`${SITE_URL}/`).then(() => {
      setShowToast(true);
      window.clearTimeout(toastTimer.current);
      toastTimer.current = window.setTimeout(() => setShowToast(false), 2000);
    });
  };

  return (
    <footer className="w-full">
      <img
        src={footerPhoto}
        alt="신랑 신부"
        decoding="async"
        className="block w-full h-auto"
      />

      {/* Thank you + 공유 */}
      <div className="bg-[#fbfaf8] text-center pt-14 pb-12 px-6">
        <p className="font-lora italic text-[1.35rem] text-[#1a1a1a]">
          Thank you
        </p>
        <p className="mt-7 text-[0.95rem] leading-7 text-[#333]">
          저희 두 사람의 시작을
          <br />
          함께해 주셔서 감사합니다.
        </p>

        <div className="mt-11 flex items-center justify-center gap-4 text-[0.85rem] text-[#222]">
          <button
            onClick={handleKakaoShare}
            className="flex items-center gap-1.5"
          >
            <KakaoIcon />
            카카오톡 공유
          </button>
          <span className="text-gray-300">|</span>
          <button onClick={handleCopyUrl}>URL 복사</button>
        </div>
      </div>

      {showToast && <Toast title="청첩장 주소가 복사되었습니다." />}
    </footer>
  );
}
