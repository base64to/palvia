// Daily clean-hands blog. Mirrors the @palvia.xyz TikTok posts:
// one searchable phrase, one clear tip, CDC-accurate claims only.
// Add one entry per day; newest first. No product claims.

export type Post = {
  slug: string;
  date: string; // YYYY-MM-DD
  keyword: string;
  title: string;
  description: string;
  body: string[];
  question: string;
};

export const posts: Post[] = [
  {
    slug: "hand-sanitizer-myths",
    date: "2026-12-27",
    keyword: "hand sanitizer myths",
    title: "Hand Sanitizer Myths",
    description: "Myth: it replaces soap. Fact: soap and water is best with a sink; sanitizer 60%+ is the backup.",
    body: ["Hand sanitizer myths start with the biggest one: that it replaces soap and water. It does not.", "Soap and water is the best way to clean hands in most situations, especially when hands are visibly dirty or greasy.", "Sanitizer with at least 60% alcohol is the backup when there is no sink — cover every surface and rub until dry."],
    question: "Hand sanitizer myths \u2014 which one did you believe?",
  },
  {
    slug: "clean-hands-after-shaking-hands",
    date: "2026-12-26",
    keyword: "clean hands after shaking hands",
    title: "Clean Hands After Shaking Hands",
    description: "A handshake shares whatever is on both hands — wash with soap, or use sanitizer 60%+ until dry.",
    body: ["Clean hands after shaking hands matters because a handshake shares whatever is on both hands.", "Wash with soap and water when you can, especially before eating or touching your face.", "No sink? Use sanitizer with at least 60% alcohol, cover every surface, and rub until dry."],
    question: "Clean hands after shaking hands \u2014 do you clean up after a handshake?",
  },
  {
    slug: "hand-sanitizer-travel-size-rules",
    date: "2026-12-26",
    keyword: "hand sanitizer travel size rules",
    title: "Hand Sanitizer Travel Size Rules",
    description: "Carry-on liquids: containers 100ml or less in your clear bag \u2014 check current TSA rules before you fly.",
    body: ["Hand sanitizer travel size rules follow the general carry-on liquids rule: containers of 100 milliliters (3.4 ounces) or less in your clear liquids bag.", "Check current TSA rules before you fly, since screening rules can change.", "At the airport, wash with soap and water when you can; sanitizer with at least 60% alcohol, rubbed until dry, is the no-sink backup."],
    question: "Hand sanitizer travel size rules \u2014 do you pack it in carry-on?",
  },
  {
    slug: "clean-hands-before-touching-your-face",
    date: "2026-12-25",
    keyword: "clean hands before touching your face",
    title: "Clean Hands Before Touching Your Face",
    description: "Wash with soap and water, or use sanitizer 60%+ and rub until completely dry first.",
    body: ["Clean hands before touching your face is a simple habit: hands pick up germs from shared surfaces all day.", "Wash with soap and water when you can, especially before eating.", "No sink? Use sanitizer with at least 60% alcohol, cover every surface, and rub until completely dry before touching your face."],
    question: "Clean hands before touching your face \u2014 do you catch yourself?",
  },
  {
    slug: "hand-sanitizer-ingredients-to-look-for",
    date: "2026-12-25",
    keyword: "hand sanitizer ingredients to look for",
    title: "Hand Sanitizer Ingredients to Look For",
    description: "At least 60% alcohol on the label \u2014 check the date too.",
    body: ["Hand sanitizer ingredients to look for start with the alcohol percentage: at least 60% alcohol, per CDC guidance.", "Check the expiration date too, since sanitizer can lose strength over time.", "Apply enough to cover every surface of both hands and rub until dry; soap and water is best when a sink is available."],
    question: "Hand sanitizer ingredients to look for \u2014 do you check the label?",
  },
  {
    slug: "clean-hands-after-the-bathroom",
    date: "2026-12-24",
    keyword: "clean hands after the bathroom",
    title: "Clean Hands After the Bathroom",
    description: "Always wash with soap and water; sanitizer is only a backup with no sink.",
    body: ["Clean hands after the bathroom means soap and water, every time a sink is available.", "Scrub palms, backs, between fingers, and under nails, then rinse and dry.", "Sanitizer with at least 60% alcohol is only a backup for when there's no sink \u2014 it doesn't replace washing here."],
    question: "Clean hands after the bathroom \u2014 soap and water every time?",
  },
  {
    slug: "hand-sanitizer-in-your-car",
    date: "2026-12-24",
    keyword: "hand sanitizer in your car",
    title: "Hand Sanitizer in Your Car",
    description: "Handy, but keep it away from heat and flames; use 60%+ alcohol and rub until dry.",
    body: ["Hand sanitizer in your car is handy after errands, fuel stops, and shared surfaces.", "Store it away from heat and open flames, since alcohol-based sanitizer is flammable, and check the expiration date.", "Use sanitizer with at least 60% alcohol, cover every surface, and rub until dry before eating or touching your face."],
    question: "Hand sanitizer in your car \u2014 do you keep a bottle in yours?",
  },
  {
    slug: "clean-hands-during-flu-season",
    date: "2026-12-23",
    keyword: "clean hands during flu season",
    title: "Clean Hands During Flu Season",
    description: "Wash with soap and water often; no sink, use sanitizer 60%+ and rub until dry.",
    body: ["Clean hands during flu season: washing with soap and water is one of the best ways to remove germs in most situations.", "Clean hands at key times \u2014 before eating, after coughing or sneezing, and after shared surfaces.", "When there's no sink, use sanitizer with at least 60% alcohol, cover every surface, and rub until dry."],
    question: "Clean hands during flu season \u2014 soap first, or sanitizer on the go?",
  },
  {
    slug: "does-hand-sanitizer-work-on-dirty-hands",
    date: "2026-12-23",
    keyword: "does hand sanitizer work on dirty hands",
    title: "Does Hand Sanitizer Work on Dirty Hands?",
    description: "Not well — visibly dirty or greasy hands need soap and water.",
    body: ["Does hand sanitizer work on dirty hands? Not well. Sanitizer may not work well when hands are visibly dirty or greasy.", "That's a soap-and-water moment: wash, scrub, rinse, and dry.", "Save sanitizer with at least 60% alcohol for clean-looking hands when there's no sink, and rub until dry."],
    question: "Does hand sanitizer work on dirty hands — did you know soap wins here?",
  },
  {
    slug: "clean-hands-after-petting-a-dog",
    date: "2026-12-22",
    keyword: "clean hands after petting a dog",
    title: "Clean Hands After Petting a Dog",
    description: "Wash with soap and water after petting a dog, especially before eating.",
    body: ["Clean hands after petting a dog: animals can carry germs on their fur and skin.", "Wash with soap and water when you can, especially before eating or touching your face.", "No sink? Use sanitizer with at least 60% alcohol, cover every surface, and rub until dry."],
    question: "Clean hands after petting a dog — wash right away or later?",
  },
  {
    slug: "hand-sanitizer-before-eating-out",
    date: "2026-12-22",
    keyword: "hand sanitizer before eating out",
    title: "Hand Sanitizer Before Eating Out",
    description: "No sink nearby? Use 60%+ alcohol, cover every surface, rub until dry before the first bite.",
    body: ["Hand sanitizer before eating out is a no-sink backup for a key moment: right before food.", "Use sanitizer with at least 60% alcohol, cover palms, backs, between fingers, thumbs and fingertips.", "Rub until completely dry before the first bite; when a sink is available, soap and water is best."],
    question: "Hand sanitizer before eating out — do you carry a bottle?",
  },
  {
    slug: "clean-hands-at-school",
    date: "2026-12-21",
    keyword: "clean hands at school",
    title: "Clean Hands at School",
    description: "Shared desks and door handles add up — wash with soap, or use sanitizer 60%+ until dry.",
    body: ["Clean hands at school matter because desks, door handles, and shared supplies are touched all day.", "Wash with soap and water before eating and after coughing or sneezing when a sink is available.", "On the go, sanitizer with at least 60% alcohol, rubbed until dry, is the backup."],
    question: "Clean hands at school — soap at lunch, or sanitizer?",
  },
  {
    slug: "hand-sanitizer-alcohol-smell",
    date: "2026-12-21",
    keyword: "hand sanitizer alcohol smell",
    title: "Hand Sanitizer Alcohol Smell: It Fades as It Dries",
    description: "The alcohol smell fades as sanitizer dries; rub until completely dry.",
    body: ["Hand sanitizer alcohol smell is strongest while it's wet and fades as the alcohol evaporates.", "That drying step is part of how it works, so keep rubbing and don't wipe it off early.", "Wait until hands are completely dry before eating or touching your face."],
    question: "Hand sanitizer alcohol smell — do you wait until it fully dries?",
  },
  {
    slug: "clean-hands-after-using-your-phone",
    date: "2026-12-20",
    keyword: "clean hands after using your phone",
    title: "Clean Hands After Using Your Phone",
    description: "Your phone touches everything your hands do — wash, or use sanitizer 60%+ until dry.",
    body: ["Clean hands after using your phone: phones go everywhere and pick up what hands touch.", "Wash with soap and water at key moments like before eating, and clean your phone regularly too.", "No sink? Sanitizer with at least 60% alcohol, covering every surface and rubbed until dry, helps."],
    question: "Clean hands after using your phone — do you clean your phone too?",
  },
  {
    slug: "how-long-does-hand-sanitizer-last-on-hands",
    date: "2026-12-20",
    keyword: "how long does hand sanitizer last on hands",
    title: "How Long Does Hand Sanitizer Last on Hands?",
    description: "Once sanitizer dries, protection does not linger. Clean again at key moments like before eating.",
    body: ["How long does hand sanitizer last on hands? Once it dries, the protection doesn't linger — there's no lasting shield.", "That means timing matters: clean at key moments, like before eating, after coughing, and after shared surfaces.", "Soap and water is best in most situations; with no sink, use sanitizer at least 60% alcohol, cover every surface, and rub until dry."],
    question: "How long does hand sanitizer last on hands — did you think it kept working?",
  },
  {
    slug: "clean-hands-after-coughing",
    date: "2026-12-19",
    keyword: "clean hands after coughing",
    title: "Clean Hands After Coughing: Elbow First, Then Wash",
    description: "Cough into your elbow, then wash with soap and water or use sanitizer 60%+ until dry.",
    body: ["Clean hands after coughing starts with coughing into your elbow instead of your hands.", "Then wash with soap and water when you can. No sink? Use sanitizer with at least 60% alcohol, cover every surface, and rub until dry.", "It's a small habit that protects the people and surfaces around you."],
    question: "Clean hands after coughing — elbow or hands?",
  },
  {
    slug: "hand-sanitizer-for-kids",
    date: "2026-12-19",
    keyword: "hand sanitizer for kids",
    title: "Hand Sanitizer for Kids: Supervise Young Children",
    description: "Supervise young children with hand sanitizer so they don't swallow it; soap and water first when you can.",
    body: ["Hand sanitizer for kids needs supervision: young children should be watched so they don't swallow alcohol-based sanitizer.", "Soap and water is the best way to clean hands in most situations, so use a sink when one is available.", "On the go, an adult should apply sanitizer with at least 60% alcohol and make sure hands rub until dry."],
    question: "Hand sanitizer for kids — soap first or sanitizer on the go?",
  },
  {
    slug: "clean-hands-before-cooking",
    date: "2026-12-18",
    keyword: "clean hands before cooking",
    title: "Clean Hands Before Cooking: The Kitchen Rule",
    description: "Wash with soap and water before touching food, and again after raw meat.",
    body: ["Clean hands before cooking is the kitchen rule: wash with soap and water before you touch food.", "Wash again after handling raw meat, poultry, or eggs, and after touching trash.", "Sanitizer is for no-sink moments; in the kitchen, soap and water wins."],
    question: "Clean hands before cooking — do you wash before and after raw meat?",
  },
  {
    slug: "hand-sanitizer-on-cuts",
    date: "2026-12-18",
    keyword: "hand sanitizer on cuts",
    title: "Hand Sanitizer on Cuts: Why It Stings",
    description: "Sanitizer can sting on cuts; gentle soap and water is kinder for broken skin.",
    body: ["Hand sanitizer on cuts can sting because alcohol irritates broken skin.", "For cuts and broken skin, gentle washing with soap and water is kinder.", "Save sanitizer — at least 60% alcohol, rubbed until dry — for intact hands when there's no sink."],
    question: "Hand sanitizer on cuts — has it stung you before?",
  },
  {
    slug: "clean-hands-after-touching-money",
    date: "2026-12-17",
    keyword: "clean hands after touching money",
    title: "Clean Hands After Touching Money: Cash Passes Through Many Hands",
    description: "Cash and coins pass through many hands; wash or use sanitizer 60%+ before eating.",
    body: ["Clean hands after touching money matters because cash and coins pass through many hands.", "Wash with soap and water when you can, especially before eating.", "No sink? Use sanitizer with at least 60% alcohol, cover every surface, and rub until dry."],
    question: "Clean hands after touching money — do you clean up after paying cash?",
  },
  {
    slug: "clean-hands-at-work",
    date: "2026-12-17",
    keyword: "clean hands at work",
    title: "Clean Hands at Work: Desks, Handles, and Shared Surfaces",
    description:
      "Clean hands at work: shared desks and door handles add up. Wash with soap and water when you can, or use sanitizer with at least 60% alcohol and rub until dry.",
    body: [
      "Clean hands at work matters because shared desks, keyboards, and door handles are touched all day by many people.",
      "Wash with soap and water when you can — it's the best way to clean your hands in most situations. At your desk with no sink handy, use sanitizer with at least 60% alcohol, cover every surface, and rub until dry.",
      "Good moments: when you arrive, before eating, and after coughing or sneezing.",
    ],
    question: "Clean hands at work — do you keep sanitizer at your desk?",
  },
  {
    slug: "when-to-use-hand-sanitizer",
    date: "2026-12-16",
    keyword: "when to use hand sanitizer",
    title: "When to Use Hand Sanitizer: The No-Sink Moments",
    description:
      "When to use hand sanitizer: when there's no sink — before eating, after shared surfaces, after coughing. Use at least 60% alcohol and rub until dry.",
    body: [
      "When to use hand sanitizer is simple: when soap and water aren't available. Before eating, after touching shared surfaces, and after coughing or sneezing are classic moments.",
      "Choose sanitizer with at least 60% alcohol, apply enough to cover every surface of both hands, and rub until dry — don't wipe or rinse it off early.",
      "When a sink is available, soap and water is still the best way to clean your hands in most situations, especially if hands are visibly dirty or greasy.",
    ],
    question: "When to use hand sanitizer — when do you reach for it most?",
  },
  {
    slug: "hand-sanitizer-dry-hands",
    date: "2026-12-15",
    keyword: "hand sanitizer dry hands",
    title: "Hand Sanitizer Dry Hands: Moisturize After, Not Before",
    description:
      "Hand sanitizer dry hands: let sanitizer dry completely first, then moisturize. That keeps the sanitizer working and helps your skin.",
    body: [
      "Hand sanitizer dry hands are common, especially in winter. The order matters: sanitizer first, moisturizer second.",
      "Apply sanitizer with at least 60% alcohol, cover every surface, and rub until completely dry. Only then apply moisturizer, so you don't dilute the sanitizer before it has done its job.",
      "If your hands are visibly dirty or greasy, skip sanitizer and wash with soap and water instead.",
    ],
    question: "Hand sanitizer dry hands — do your hands get dry from sanitizer?",
  },
  {
    slug: "how-much-hand-sanitizer-to-use",
    date: "2026-12-14",
    keyword: "how much hand sanitizer to use",
    title: "How Much Hand Sanitizer to Use: Cover Every Surface",
    description:
      "How much hand sanitizer to use: enough to cover every surface of both hands. If it dries in a few seconds, use more and rub until dry.",
    body: [
      "How much hand sanitizer to use comes down to coverage: enough to cover every surface of both hands — palms, backs, between fingers, thumbs, and fingertips.",
      "If your hands feel dry after just a few seconds, you probably didn't use enough. Add more and keep rubbing until dry; don't wipe or rinse it off early.",
      "Use sanitizer with at least 60% alcohol when there's no sink, and wash with soap and water when you can.",
    ],
    question: "How much hand sanitizer to use — do you use enough, or just a tiny drop?",
  },
  {
    slug: "clean-hands-after-grocery-shopping",
    date: "2026-12-14",
    keyword: "clean hands after grocery shopping",
    title: "Clean Hands After Grocery Shopping: The Cart Handle Habit",
    description:
      "Clean hands after grocery shopping: that cart handle is touched all day. Wash with soap and water, or use sanitizer with at least 60% alcohol and rub until dry.",
    body: [
      "Clean hands after grocery shopping is an easy moment to miss: the cart handle has been touched all day, and so have the bags and checkout surfaces.",
      "Wash with soap and water when you can — it's the best way to clean your hands in most situations. With no sink handy, use sanitizer with at least 60% alcohol, cover every surface, and rub until dry.",
      "Do it before you eat or drive, so whatever your hands picked up at the store doesn't end up on your food or steering wheel.",
    ],
    question:
      "Clean hands after grocery shopping — right after the cart, or do you wait until you're home?",
  },
  {
    slug: "clean-hands-after-the-gym",
    date: "2026-12-13",
    keyword: "clean hands after the gym",
    title: "Clean Hands After the Gym: Before Your Bottle and Phone",
    description:
      "Clean hands after the gym: shared equipment means shared surfaces. Wash with soap and water, or use sanitizer with at least 60% alcohol and rub until dry.",
    body: [
      "Clean hands after the gym is a simple habit: shared equipment means shared surfaces, and your hands have touched a lot of them by the end of a workout.",
      "Wash with soap and water when you can — it's the best way to clean your hands in most situations. With no sink handy, use sanitizer with at least 60% alcohol, cover every surface, and rub until dry.",
      "Do it before you grab your water bottle, phone, or car keys, so whatever your hands picked up at the gym doesn't travel with you.",
    ],
    question:
      "Clean hands after the gym — before your phone and water bottle, or after?",
  },
  {
    slug: "does-hand-sanitizer-kill-norovirus",
    date: "2026-12-13",
    keyword: "does hand sanitizer kill norovirus",
    title: "Does Hand Sanitizer Kill Norovirus? Soap and Water Is Better",
    description:
      "Does hand sanitizer kill norovirus? Not well — for norovirus, soap and water is the better tool. Sanitizer is the backup for when there's no sink.",
    body: [
      "Does hand sanitizer kill norovirus? Not well. Knowing that limit matters before you rely on a bottle to handle every germ.",
      "For norovirus, washing with soap and water is the better tool. The same goes for visibly dirty or greasy hands and for chemicals.",
      "Save sanitizer — at least 60% alcohol, covering every surface and rubbed until dry — for when there's no sink. When there is one, wash.",
    ],
    question:
      "Does hand sanitizer kill norovirus — did you know soap and water is better for it?",
  },
  {
    slug: "clean-hands-when-you-get-home",
    date: "2026-12-12",
    keyword: "clean hands when you get home",
    title: "Clean Hands When You Get Home: The Doorway Ritual",
    description:
      "Clean hands when you get home: keys down, wash with soap and water, or use sanitizer with at least 60% alcohol and rub until dry.",
    body: [
      "Clean hands when you get home is an easy habit to anchor: keys down, hands cleaned, then relax into your home.",
      "Wash with soap and water when you can — it's the best way to clean your hands in most situations. With no sink handy, use sanitizer with at least 60% alcohol, cover every surface, and rub until dry.",
      "Making the front door a clean-hands moment means whatever your hands picked up outside stays outside, before you touch food, your face, or your phone.",
    ],
    question: "Clean hands when you get home — first thing, or do you forget?",
  },
  {
    slug: "when-hand-sanitizer-doesnt-work",
    date: "2026-12-12",
    keyword: "when hand sanitizer doesn't work",
    title: "When Hand Sanitizer Doesn't Work: Dirty or Greasy Hands",
    description:
      "When hand sanitizer doesn't work: visibly dirty or greasy hands. Sanitizer may not work well there — that's a soap-and-water moment.",
    body: [
      "When hand sanitizer doesn't work is worth knowing before you rely on it: visibly dirty or greasy hands are the classic case.",
      "Sanitizer may not work well on hands that are visibly dirty or greasy, and it isn't effective against every germ or chemical. Soap and water is the better tool in those moments.",
      "Keep sanitizer — at least 60% alcohol, covering every surface and rubbed until dry — for when there's no sink. When there is one, and especially when hands look dirty, wash.",
    ],
    question:
      "When hand sanitizer doesn't work — dirty hands, do you find a sink or use it anyway?",
  },
  {
    slug: "how-long-to-rub-hand-sanitizer",
    date: "2026-12-10",
    keyword: "how long to rub hand sanitizer",
    title: "How Long to Rub Hand Sanitizer: Until It's Dry",
    description:
      "How long to rub hand sanitizer: cover every surface and keep rubbing until your hands are completely dry. Don't wipe it off early.",
    body: [
      "How long to rub hand sanitizer? Until it's completely dry. Sanitizer needs contact time to work, and wiping or rinsing early cuts that short.",
      "Cover all surfaces of both hands — palms, backs, between fingers, thumbs and fingertips — then keep rubbing until dry. If it disappears in a few seconds, you probably used too little.",
      "Soap and water is still the best way to clean your hands in most situations. When there's no sink, use sanitizer with at least 60% alcohol and give it time to dry.",
    ],
    question: "How long to rub hand sanitizer — do you actually wait until it's dry?",
  },
  {
    slug: "hand-sanitizer-alcohol-percentage",
    date: "2026-12-10",
    keyword: "hand sanitizer alcohol percentage",
    title: "Hand Sanitizer Alcohol Percentage: Look for 60% or Higher",
    description:
      "Hand sanitizer alcohol percentage matters. The CDC recommends at least 60% alcohol when soap and water aren't available.",
    body: [
      "Hand sanitizer alcohol percentage matters. Check your label before you rely on it.",
      "When soap and water aren't available, the CDC recommends a hand sanitizer with at least 60% alcohol. Below that, it may not work well.",
      "Soap and water is still the best way to clean your hands in most situations. Sanitizer is the backup for when there's no sink — and the percentage on the label decides whether that backup is worth carrying.",
    ],
    question: "What hand sanitizer alcohol percentage does your bottle say?",
  },
  {
    slug: "how-to-use-hand-sanitizer",
    date: "2026-12-11",
    keyword: "how to use hand sanitizer",
    title: "How to Use Hand Sanitizer: Cover Everything, Rub Until Dry",
    description:
      "How to use hand sanitizer the right way: enough to cover palms, backs, thumbs and fingertips, rubbed in until dry.",
    body: [
      "How to use hand sanitizer comes down to coverage and time.",
      "Apply enough to cover all surfaces of both hands — palms, backs, between fingers, thumbs and fingertips, the spots most people miss.",
      "Then rub until dry. Don't wipe it off and don't rinse early; sanitizer needs that contact time to work.",
    ],
    question: "Which spot do you usually miss — thumbs or fingertips?",
  },
  {
    slug: "when-to-wash-your-hands",
    date: "2026-12-12",
    keyword: "when to wash your hands",
    title: "When to Wash Your Hands: The Key Moments",
    description:
      "When to wash your hands: before eating, after transit, after the gym, and when you come home. Soap first, sanitizer as backup.",
    body: [
      "When to wash your hands is mostly about key moments: before eating, after public transit, after the gym or grocery store, and when you walk through your front door.",
      "Cleaning hands at key times helps avoid illness and spreading germs to others, according to the CDC.",
      "No sink at that moment? Sanitizer with at least 60% alcohol, rubbed over every surface until dry, is the backup.",
    ],
    question: "What's your key moment — front door, gym, or before eating?",
  },
  {
    slug: "does-hand-sanitizer-expire",
    date: "2026-12-13",
    keyword: "does hand sanitizer expire",
    title: "Does Hand Sanitizer Expire? Check the Date",
    description:
      "Does hand sanitizer expire? Alcohol evaporates over time, so an old bottle may drop below the 60% the CDC recommends.",
    body: [
      "Does hand sanitizer expire? Yes — alcohol slowly evaporates, especially from a bottle that's been opened, heated, or left in a car.",
      "Once the alcohol drops below 60%, it may not work well. The expiry date on the label is your guide.",
      "Found an old bottle in a drawer? Check the date and the percentage before you trust it.",
    ],
    question: "How old is the sanitizer in your bag right now?",
  },
  {
    slug: "hand-sanitizer-vs-soap",
    date: "2026-12-14",
    keyword: "hand sanitizer vs soap",
    title: "Hand Sanitizer vs Soap: Which One, When?",
    description:
      "Hand sanitizer vs soap: soap and water wins in most situations, especially for dirty or greasy hands. Sanitizer is the no-sink backup.",
    body: [
      "Hand sanitizer vs soap isn't a close contest. Washing with soap and water is the best way to remove germs in most situations.",
      "Sanitizer may not work well on visibly dirty or greasy hands, and soap and water are more effective for germs like norovirus and for chemicals.",
      "Use sanitizer — at least 60% alcohol — when there's no sink. Reach for soap whenever there is one.",
    ],
    question: "Be honest: sink or sanitizer, which do you reach for?",
  },
  {
    slug: "clean-hands-before-eating",
    date: "2026-12-15",
    keyword: "clean hands before eating",
    title: "Clean Hands Before Eating: The Simplest Habit",
    description:
      "Clean hands before eating is one of the easiest hygiene habits: soap and water if you can, 60%+ sanitizer if you can't.",
    body: [
      "Clean hands before eating matters because hands touch food, and food touches you.",
      "Wash with soap and water when you can. At a desk, in a car, or on a trail, sanitizer with at least 60% alcohol is the practical backup.",
      "Cover palms, backs, thumbs and fingertips, and rub until dry before the first bite.",
    ],
    question: "Desk lunch or sink first — which are you?",
  },
  {
    slug: "how-much-hand-sanitizer",
    date: "2026-12-16",
    keyword: "how much hand sanitizer to use",
    title: "How Much Hand Sanitizer to Use",
    description:
      "How much hand sanitizer to use: enough to coat both hands fully. If it dries in five seconds, you used too little.",
    body: [
      "How much hand sanitizer to use is more than most people apply. Too little dries before it covers your hands.",
      "Use enough to coat both hands completely — palms, backs, between fingers, thumbs, fingertips — then rub until dry.",
      "Simple test: if it's gone in five seconds, use more next time.",
    ],
    question: "One pump or two — what does your bottle give you?",
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
