export const INTERESTS = [
  { label: "Anime", emoji: "🌸" },
  { label: "Football", emoji: "⚽️" },
  { label: "Travel", emoji: "✈️" },
  { label: "Gaming", emoji: "🎮" },
  { label: "Comedy", emoji: "😂" },
  { label: "Food", emoji: "🍜" },
  { label: "History", emoji: "🏛️" },
  { label: "Science", emoji: "🧪" },
  { label: "Music", emoji: "🎧" },
  { label: "Movies", emoji: "🎬" },
  { label: "Fashion", emoji: "👗" },
  { label: "Technology", emoji: "💻" },
  { label: "Books", emoji: "📚" },
  { label: "Art", emoji: "🎨" },
  { label: "Fitness", emoji: "🏋🏽" },
];

export const LANGUAGES = [
  { code: "es", name: "Spanish", flag: "🇪🇸", learners: "12.4M" },
  { code: "ja", name: "Japanese", flag: "🇯🇵", learners: "8.1M" },
  { code: "fr", name: "French", flag: "🇫🇷", learners: "9.7M" },
  { code: "ko", name: "Korean", flag: "🇰🇷", learners: "6.3M" },
  { code: "it", name: "Italian", flag: "🇮🇹", learners: "4.2M" },
  { code: "de", name: "German", flag: "🇩🇪", learners: "5.0M" },
  { code: "pt", name: "Portuguese", flag: "🇧🇷", learners: "3.8M" },
  { code: "zh", name: "Mandarin", flag: "🇨🇳", learners: "7.6M" },
  { code: "ar", name: "Arabic", flag: "🇸🇦", learners: "2.9M" },
  { code: "en", name: "English", flag: "🇬🇧", learners: "24.1M" },
];

export type Video = {
  id: string;
  creator: string;
  handle: string;
  avatar: string;
  caption: string;
  translation: string;
  language: string;
  flag: string;
  difficulty: "A1" | "A2" | "B1" | "B2" | "C1";
  topic: string;
  likes: string;
  bg: string;
  highlight: { word: string; meaning: string; phonetic: string };
};

export const FEED: Video[] = [
  {
    id: "1",
    creator: "Lucía Morales",
    handle: "@luciacooks",
    avatar: "https://i.pravatar.cc/120?img=47",
    caption: "Hoy preparamos paella en 60 segundos. ¡Vamos!",
    translation: "Today we're making paella in 60 seconds. Let's go!",
    language: "Spanish",
    flag: "🇪🇸",
    difficulty: "A2",
    topic: "Food",
    likes: "128.4K",
    bg: "linear-gradient(135deg,#FF8A65,#FF6B6B 50%,#6D5EF9)",
    highlight: { word: "preparamos", meaning: "we prepare", phonetic: "/pɾe.paˈɾa.mos/" },
  },
  {
    id: "2",
    creator: "Kenji Tanaka",
    handle: "@kenji.tokyo",
    avatar: "https://i.pravatar.cc/120?img=12",
    caption: "東京の夜が一番きれいだと思う。",
    translation: "I think Tokyo nights are the most beautiful.",
    language: "Japanese",
    flag: "🇯🇵",
    difficulty: "B1",
    topic: "Travel",
    likes: "342.1K",
    bg: "linear-gradient(160deg,#1f1147,#6D5EF9 60%,#3B82F6)",
    highlight: { word: "きれい", meaning: "beautiful / clean", phonetic: "/ki.ɾeː/" },
  },
  {
    id: "3",
    creator: "Amélie Rousseau",
    handle: "@ameliereads",
    avatar: "https://i.pravatar.cc/120?img=32",
    caption: "Mon livre préféré de l'année — sans spoilers.",
    translation: "My favorite book of the year — no spoilers.",
    language: "French",
    flag: "🇫🇷",
    difficulty: "A2",
    topic: "Books",
    likes: "84.7K",
    bg: "linear-gradient(135deg,#FBBF77,#FF6B6B,#A855F7)",
    highlight: { word: "préféré", meaning: "favorite", phonetic: "/pʁe.fe.ʁe/" },
  },
  {
    id: "4",
    creator: "Min-jun Park",
    handle: "@minjunbeats",
    avatar: "https://i.pravatar.cc/120?img=15",
    caption: "이 비트 어때요? 댓글로 알려주세요!",
    translation: "How's this beat? Let me know in the comments!",
    language: "Korean",
    flag: "🇰🇷",
    difficulty: "A2",
    topic: "Music",
    likes: "201.0K",
    bg: "linear-gradient(135deg,#3B82F6,#6D5EF9,#FF6B6B)",
    highlight: { word: "어때요", meaning: "how is it?", phonetic: "/ʌ.tʰɛ.jo/" },
  },
];

export const VOCAB = [
  { word: "preparamos", lang: "🇪🇸", meaning: "we prepare", mastery: 0.8, streak: 4 },
  { word: "きれい", lang: "🇯🇵", meaning: "beautiful", mastery: 0.55, streak: 2 },
  { word: "préféré", lang: "🇫🇷", meaning: "favorite", mastery: 0.9, streak: 7 },
  { word: "어때요", lang: "🇰🇷", meaning: "how is it?", mastery: 0.3, streak: 1 },
  { word: "sobremesa", lang: "🇪🇸", meaning: "after-meal chat", mastery: 0.65, streak: 3 },
  { word: "木漏れ日", lang: "🇯🇵", meaning: "sunlight through trees", mastery: 0.4, streak: 2 },
];

export const TESTIMONIALS = [
  { name: "Maya R.", role: "Learning Japanese", quote: "I open Imerso instead of TikTok now. I can't believe I'm actually reading hiragana.", avatar: "https://i.pravatar.cc/100?img=49" },
  { name: "Diego F.", role: "Learning Korean", quote: "It's the only app I've stuck with for 90 days. The feed knows me.", avatar: "https://i.pravatar.cc/100?img=11" },
  { name: "Priya S.", role: "Learning Spanish", quote: "Feels like a game, not homework. My partner thinks I'm just scrolling.", avatar: "https://i.pravatar.cc/100?img=44" },
];
