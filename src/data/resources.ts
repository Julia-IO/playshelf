import catTagThumbnail from "@/assets/cat-tag-vs-robot-cats.jpg.asset.json";
import beatLabThumbnail from "@/assets/beat-lab-preview.png.asset.json";
import rutaThumbnail from "@/assets/la-ruta-del-tesoro.png.asset.json";
import operationsThumbnail from "@/assets/order-of-operations-cover.png.asset.json";
import divisionThumbnail from "@/assets/long-division-coach-cover.png.asset.json";
import timesTablesThumbnail from "@/assets/times-tables-cover.jpg.asset.json";
import neuroThumbnail from "@/assets/neuro-quest-comic-cover.jpg.asset.json";
import multiplicationThumbnail from "@/assets/long-multiplication-coach-cover.jpg.asset.json";
import maestroThumbnail from "@/assets/little-maestro-storybook.jpg.asset.json";
import mathProblemsThumbnail from "@/assets/math-problems-notebook-cover.jpg.asset.json";

export type Subject = { id: string; name: string; emoji: string };
export type Resource = {
  slug: string;
  name: string;
  file: string; // path under /public
  thumb: string;
  subjects: string[];
  ages: string;
  dateAdded: string;
  tags: string[];
  description: string;
  color: string; // token name for icon chip
};

export const subjects: Subject[] = [
  { id: "ai-tech", name: "AI & Tech", emoji: "🤖" },
  { id: "biology", name: "Biology", emoji: "🌱" },
  { id: "by-kids", name: "By kids, for kids", emoji: "🧸" },
  { id: "creativity", name: "Creativity", emoji: "🎨" },
  { id: "earth-space", name: "Earth & Space", emoji: "🌍" },
  { id: "english", name: "English", emoji: "📖" },
  { id: "maths", name: "Maths", emoji: "🔢" },
  { id: "music", name: "Music", emoji: "🎵" },
  { id: "physics", name: "Physics", emoji: "🧲" },
  { id: "spanish", name: "Spanish", emoji: "🗣️" },
];

// To add a game: drop the .html file in public/games/ and add an entry here.
export const resources: Resource[] = [
  {
    slug: "math-problem-practice",
    name: "Math Problems",
    file: "/games/math-problem-practice.html",
    thumb: mathProblemsThumbnail.url,
    subjects: ["maths"],
    ages: "8+",
    dateAdded: "Dec 14, 2026",
    tags: ["Word problems", "Adding", "Times", "Sharing", "Two steps", "English & Spanish"],
    description:
      "Solve everyday word problems on a squared notebook page. Choose adding, taking away, times, sharing or two-step problems at three levels, get hints and worked examples, and earn gold and silver stars over ten-problem rounds. Playable in English and Spanish.",
    color: "dot-blue",
  },
  {
    slug: "little-maestro",
    name: "Little Maestro",
    file: "/games/little-maestro.html",
    thumb: maestroThumbnail.url,
    subjects: ["music"],
    ages: "5–10",
    dateAdded: "Dec 13, 2026",
    tags: ["Classical music", "Rhythm", "Movement", "Conducting", "English & Spanish"],
    description:
      "Raise a finger and conduct along with glowing lines and familiar classical melodies. Explore six pieces, follow zigzags, curls and waves, choose your speed and rounds, or try tracing the path on a tablet. A playful music-and-movement activity in English and Spanish.",
    color: "dot-red",
  },
  {
    slug: "neuro-quest",
    name: "Neuro Quest: The Secret Messengers",
    file: "/games/neuro-quest.html",
    thumb: neuroThumbnail.url,
    subjects: ["biology"],
    ages: "7+",
    dateAdded: "Dec 12, 2026",
    tags: ["Nervous system", "Brain", "Neurons", "Reflexes", "Human body"],
    description:
      "Join Zip on a quest through the nervous system. Map the parts of the brain, follow messages along neurons, test your reflexes and discover your body's gas and brake pedals. Earn stars and badges on every mission.",
    color: "dot-red",
  },
  {
    slug: "long-multiplication-coach",
    name: "Long Multiplication Coach",
    file: "/games/long-multiplication-coach.html",
    thumb: multiplicationThumbnail.url,
    subjects: ["maths"],
    ages: "8+",
    dateAdded: "Dec 9, 2026",
    tags: ["Long multiplication", "Times tables", "Carrying", "Step-by-step hints", "Progress"],
    description:
      "Practise long multiplication one digit at a time on a squared notebook with a friendly coach. Explore four levels, learn carrying and placeholder zeros, and add the rows with helpful hints. Earn stars, track tricky times-table facts and get practice tailored to the skills you need.",
    color: "dot-blue",
  },
  {
    slug: "times-tables",
    name: "Times Tables",
    file: "/games/times-tables.html",
    thumb: timesTablesThumbnail.url,
    subjects: ["maths"],
    ages: "6+",
    dateAdded: "Dec 8, 2026",
    tags: ["Times tables", "Multiplication", "Division", "Counting", "Progress"],
    description:
      "Practise multiplication and division with the 1–10 times tables. Choose a quick 20-question round or count and share friendly puppies to see how the numbers work. Track your progress and revisit tricky facts with helpful coaching tips.",
    color: "dot-blue",
  },
  {
    slug: "long-division-coach",
    name: "Long Division Coach",
    file: "/games/long-division-coach.html",
    thumb: divisionThumbnail.url,
    subjects: ["maths"],
    ages: "8+",
    dateAdded: "Dec 6, 2026",
    tags: ["Long division", "Remainders", "Step-by-step hints", "English & Spanish"],
    description:
      "Practise long division one step at a time on a squared notebook. Divide, multiply, subtract and bring down digits with helpful hints, four difficulty levels and stars for completed problems. Try your own homework numbers and switch between English and Spanish division layouts.",
    color: "dot-yellow",
  },
  {
    slug: "la-ruta-del-tesoro",
    name: "The Treasure Route",
    file: "/games/la-ruta-del-tesoro.html",
    thumb: rutaThumbnail.url,
    subjects: ["physics", "earth-space"],
    ages: "7+",
    dateAdded: "Dec 1, 2026",
    tags: ["Science", "Matter", "Energy", "Atmosphere", "Weather", "English & Spanish"],
    description:
      "Sail a pirate ship across nine science islands and collect gold doubloons. Answer questions about matter, energy, magnets, the layers of the atmosphere and the weather to earn your Captain of the Seven Seas of Science poster. Playable in English and Spanish.",
    color: "dot-blue",
  },
  {
    slug: "splat-art-studio",
    name: "Splat! Art Studio",
    file: "/games/splat-art-studio.html",
    thumb: "/games/splat-art-studio.jpg",
    subjects: ["creativity"],
    ages: "7+",
    dateAdded: "Nov 16, 2026",
    tags: ["Painting", "Art history", "Famous artists", "English & Spanish"],
    description:
      "Visit the studios of great artists with Splat the ink blot. Read their stories, then paint like cave painters, Seurat, Van Gogh, Mondrian and Kandinsky, hang your work in your own book and guess who painted it. Playable in English and Spanish.",
    color: "dot-blue",
  },
  {
    slug: "little-town",
    name: "Little Town",
    file: "/games/little-town.html",
    thumb: "/games/little-town.jpg",
    subjects: ["creativity"],
    ages: "3+",
    dateAdded: "Nov 16, 2026",
    tags: ["Town", "Animals", "Vehicles", "Free play"],
    description:
      "Explore a little picture-book town that comes alive when you tap. Drag the animals, people and vehicles around, ring the school bell, switch day to night and find what happens around every corner.",
    color: "dot-yellow",
  },
  {
    slug: "mission-order-of-operations",
    name: "Mission: Order of Operations",
    file: "/games/mission-order-of-operations.html",
    thumb: operationsThumbnail.url,
    subjects: ["maths"],
    ages: "8+",
    dateAdded: "Nov 15, 2026",
    tags: ["Arithmetic", "Order of operations", "Brackets"],
    description:
      "Solve number puzzles in the right order and earn stars. Explore three levels of addition, subtraction, multiplication, division and brackets, with step-by-step hints and extra practice.",
    color: "dot-yellow",
  },
  {
    slug: "beat-lab",
    name: "Beat Lab",
    file: "/games/beat-lab/index.html",
    thumb: beatLabThumbnail.url,
    subjects: ["music"],
    ages: "8+",
    dateAdded: "Nov 15, 2026",
    tags: ["Beats", "Instruments", "Recording", "Mixing"],
    description:
      "Build your own song with drum beats, bass lines, melodies and your voice. Explore instruments, arrange tracks, mix sounds and complete musical missions.",
    color: "dot-blue",
  },
  {
    slug: "cat-tag-vs-robot-cats",
    name: "Cat Tag vs Robot Cats",
    file: "/games/cat-tag-vs-robot-cats.html",
    thumb: catTagThumbnail.url,
    subjects: ["by-kids"],
    ages: "4+",
    dateAdded: "Nov 14, 2026",
    tags: ["Cats", "Tag", "Free play"],
    description:
      "Play as an orange cat in a game of tag with robot cats. Run away, chase and tag the robots in 60-second rounds.",
    color: "dot-yellow",
  },
  {
    slug: "dot-band",
    name: "Dot Band",
    file: "/games/dot-band.html",
    thumb: "/games/dot-band.jpg",
    subjects: ["music", "creativity"],
    ages: "3+",
    dateAdded: "Nov 14, 2026",
    tags: ["Paint", "Mix", "Rhythm", "Sound"],
    description:
      "Paint, mix and play with colourful dots that turn into music. Draw melodies, layer sounds, echo patterns and build your own beat.",
    color: "dot-red",
  },
];

export const resourcesFor = (subjectId: string) =>
  resources.filter((r) => r.subjects.includes(subjectId));
