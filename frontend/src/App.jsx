import { useMemo, useState } from "react";
import BirdAvatar from "./components/BirdAvatar";
import ChatBubble from "./components/ChatBubble";
import ChatInput from "./components/ChatInput";
import MapView from "./components/MapView";

const defaultMessage =
  "Chào bạn! Tôi là hướng dẫn viên của Thung Nham.";

const answers = [
  {
    keys: ["giá vé", "vé", "thung nham bao nhiêu", "ticket", "giá"],
    message:
      "Giá vé Thung Nham\nNgười lớn: khoảng 150.000 VNĐ/người\nTrẻ em (1m – 1m3): khoảng 100.000 VNĐ\nTrẻ em dưới 1m:  miễn phí\n\nGiá vé đã bao gồm tham quan nhiều điểm như:\n\nVườn chim\nHang Bụt\nĐộng Vái Giời\nKhu miệt vườn",
  },
  {
    keys: ["miễn phí", "tre em", "dưới 1m", "1m3"],
    message:
      "Có nhé, nhưng áp dụng như sau:\n< 1m: miễn phí hoàn toàn\n1m – 1m3: tính vé trẻ em\n> 1m3: tính như người lớn",
  },
  {
    keys: ["giờ mở cửa", "mở cửa", "hoạt động", "07:00", "18:00"],
    message: "Thời gian hoạt động Thung Nham là:\n07:00 – 18:00 hàng ngày ạ",
  },
];

function normalizeText(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function getAssistantReply(input) {
  const normalized = normalizeText(input);
  const matched = answers.find((item) =>
    item.keys.some((key) => normalized.includes(normalizeText(key))),
  );

  if (matched) return matched.message;

  return "Tôi có thể trả lời 3 nhóm câu hỏi: giá vé, chính sách miễn phí cho trẻ em, và giờ mở cửa (07:00 - 18:00).";
}

export default function App() {
  const [assistantState, setAssistantState] = useState("idle");
  const [message, setMessage] = useState(defaultMessage);

  const quickQuestions = useMemo(
    () => [
      "Giá vé của Thung Nham?",
      "Trẻ em có được miễn phí không?",
      "Giờ mở cửa?",
    ],
    [],
  );

  const handleSend = async (text) => {
    setAssistantState("thinking");
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const reply = getAssistantReply(text);
    setAssistantState("speaking");
    setMessage(reply);

    await new Promise((resolve) => setTimeout(resolve, 1200));
    setAssistantState("idle");
  };

  return (
    <main className="relative min-h-screen overflow-hidden">
      <MapView />

      <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/30 via-transparent to-emerald-950/60" />

      <section className="relative flex min-h-screen flex-col justify-between px-4 pb-6 pt-8 sm:px-8 sm:pb-8">
        <header className="mx-auto max-w-4xl text-center">
          <h1 className="text-3xl font-bold text-emerald-50 drop-shadow-md sm:text-5xl">
            {/* Thung Nham Bird Guide */}
          </h1>
          <p className="mt-3 text-sm text-emerald-100/90 sm:text-base">
            {/* Hướng dẫn viên du lịch Thung Nham. */}
          </p>
        </header>

        <div className="mx-auto flex w-full max-w-5xl flex-1 items-end pb-28 pt-10">
          <div className="flex items-end gap-4 sm:gap-6">
            <BirdAvatar state={assistantState} />
            <ChatBubble message={message} />
          </div>
        </div>

        <div className="relative z-10 mx-auto mb-3 flex w-full max-w-3xl flex-wrap gap-2">
          {quickQuestions.map((question) => (
            <button
              key={question}
              onClick={() => handleSend(question)}
              className="rounded-full border border-emerald-100/40 bg-white/10 px-3 py-1.5 text-xs text-emerald-50 transition hover:bg-white/20 sm:text-sm"
            >
              {question}
            </button>
          ))}
        </div>

        <div className="relative z-10">
          <ChatInput onSend={handleSend} />
        </div>
      </section>
    </main>
  );
}
