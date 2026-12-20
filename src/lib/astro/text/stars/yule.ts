/**
 * The twelve nights of Yule (/yule): one theme, meaning and ritual for each night
 * from Mothers' Night (20 December) to New Year's Eve (31 December).
 * Original Witchy Portal copy in Yulia's voice (see VOICE.md): a modern practice
 * inspired by old midwinter customs, not a claim about one ancient calendar.
 * Gender-neutral throughout. Safety notes stay plain and practical.
 */

export interface YuleNight {
  /** Day of December. */
  day: number;
  title: string;
  keywords: string[];
  summary: string;
  meaning: string;
  ritual: string;
  quick: string;
  prompt: string;
  /** Correspondence slugs (crystal, herb, candle colour). */
  kit: [string, string, string];
}

export const YULE_INTRO = `Yule is the old midwinter festival of the Northern world, the season of the longest nights and the slow return of the sun. Long before the modern holidays, people gathered at this time of year to light fires, bring evergreens inside, feast with the people they loved and remember the people they had lost.

I celebrate Yule as twelve nights, from Mothers' Night on 20 December to the last night of the year on 31 December. Each night has its own magic: a theme, a small ritual and a question to take into your journal. You don't need special tools. A candle, a window and a few quiet minutes are enough. Follow along with me night by night, or simply pick the nights that call to you.`;

export const YULE_NOTE = `These rituals are a modern practice inspired by old midwinter customs, offered for reflection and celebration. Never leave a candle or fire unattended, keep flames away from evergreens and paper, and only leave offerings outside that are safe for wildlife and the land.`;

export const YULE_NIGHTS: YuleNight[] = [
  {
    day: 20,
    title: "Mothers' Night",
    keywords: ["Ancestors", "Mothers", "Gratitude"],
    summary: "The first night of Yule honours the mothers, grandmothers and carers who came before you.",
    meaning: `In the eighth century the English monk Bede wrote about Modranicht, "the night of the mothers", which opened the old year at midwinter. Tonight we remember the people who carried us: mothers and grandmothers, the ancestors of our line, and everyone who mothered us in their own way, by blood or by love.

If your family story is painful, you can honour the ancestors further back, the ones you never met but whose strength still lives in you.`,
    ritual: `Light a white candle and place a photo, a piece of jewellery or a handwritten name beside it. Say their names aloud, one by one. Then write a short thank-you letter to one of them: what they gave you, and what you are carrying forward. Keep the letter on your altar for the twelve nights.`,
    quick: `Light a candle and say the name of one person who cared for you, with a simple "thank you".`,
    prompt: "What strength have I inherited, and what do I choose to leave behind?",
    kit: ["moonstone", "rose", "white"],
  },
  {
    day: 21,
    title: "The Longest Night",
    keywords: ["Solstice", "Darkness", "Release"],
    summary: "The winter solstice: sit with the dark, let go of what is heavy, and wait for the light.",
    meaning: `Tonight is the winter solstice, the longest night of the year. The sun stands still before it begins its slow journey back. Darkness is not something to fear: it is where seeds rest, where dreams form and where we finally have time to listen to ourselves.

This is the night to release. Whatever the year has asked of you, you can set it down here.`,
    ritual: `Turn off every light and sit in the dark for a few minutes. Breathe slowly. Write down what you are ready to release from this year on a small piece of paper. Then light a single candle, say "the light returns", and safely burn the paper in a fireproof bowl. Let the candle burn while you sit with it, and put it out before you sleep.`,
    quick: `Switch off the lights for one minute, then light a candle and say "the light returns".`,
    prompt: "What did this year teach me in the dark?",
    kit: ["obsidian", "mugwort", "black"],
  },
  {
    day: 22,
    title: "The Sun Returns",
    keywords: ["Rebirth", "Hope", "Intentions"],
    summary: "The first morning after the solstice: greet the reborn sun and plant your intentions.",
    meaning: `After the longest night, the sun is reborn. The days will now grow longer, minute by minute, until summer. Many old cultures celebrated this as the birth of the new sun, and it is a beautiful time to begin again.

What you start now grows with the light.`,
    ritual: `If you can, watch the sunrise, even through a window. Light a gold or yellow candle and place a slice of orange beside it, a little sun of its own. Write three intentions for the coming year and read them aloud to the morning light. Dry the orange slice and keep it as a charm until next Yule.`,
    quick: `Open a curtain at sunrise and say one wish for the year to the light.`,
    prompt: "What do I want to grow as the days grow longer?",
    kit: ["citrine", "cinnamon", "yellow"],
  },
  {
    day: 23,
    title: "Evergreen Protection",
    keywords: ["Evergreens", "Protection", "Life"],
    summary: "Bring the green inside: holly, ivy and pine to protect your home through winter.",
    meaning: `When everything else is bare, the evergreens stay alive. That is why people have brought them indoors at midwinter for centuries: holly for protection, ivy for loyalty, pine and fir for long life. They remind us that life continues through the coldest season.

Tonight is about guarding your home and the people inside it.`,
    ritual: `Gather a few sprigs of evergreen, from a walk, a garden or a florist. Hold them and ask them to protect your home. Make a small wreath or bundle tied with red ribbon and hang it on or near your front door. Sprinkle a pinch of salt on the threshold and say: "Only love may enter here."`,
    quick: `Place a sprig of something green by your door and ask it to keep your home safe.`,
    prompt: "What in my life stays strong, even in winter?",
    kit: ["black-tourmaline", "rosemary", "green"],
  },
  {
    day: 24,
    title: "Hearth and Home",
    keywords: ["Home", "Warmth", "Blessing"],
    summary: "Bless the heart of your home with warmth, spices and a simmer pot.",
    meaning: `The hearth was once the centre of every home: the fire that cooked, warmed and gathered everyone together. On this night of feasting and waiting, we honour the home itself, the place that holds us.

Kitchen magic is some of the oldest magic there is.`,
    ritual: `Make a simmer pot: a saucepan of water with orange peel, cinnamon sticks, a few cloves, a sprig of rosemary and a bay leaf. Let it simmer gently while you tidy one corner of your home. Walk through each room and say a blessing for the people who live there. Never leave the pot unattended, and top up the water as it simmers.`,
    quick: `Light a candle in your kitchen and thank your home for keeping you warm.`,
    prompt: "What makes my home feel like home?",
    kit: ["carnelian", "bay-leaf", "orange"],
  },
  {
    day: 25,
    title: "Gifts and Generosity",
    keywords: ["Giving", "Kindness", "Abundance"],
    summary: "The night of giving: share your warmth, and let yourself receive.",
    meaning: `Giving gifts at midwinter is far older than any single holiday. When food was scarce, sharing was how communities survived the winter. Generosity is magic: what we give freely has a way of returning to us.

Remember that receiving is part of the circle too.`,
    ritual: `Do one act of kindness today that nobody asked for: a message to someone who is alone, a donation, a warm drink for a neighbour. Then wrap a small "gift" for yourself: write a wish on paper, fold it towards you, tie it with ribbon and place it under your tree or on your altar. Open it at the next Yule.`,
    quick: `Send a kind message to someone who might be feeling alone today.`,
    prompt: "What gift would I most like to give myself this year?",
    kit: ["rose-quartz", "rose", "pink"],
  },
  {
    day: 26,
    title: "Sea and Water",
    keywords: ["Water", "Emotions", "Cleansing"],
    summary: "Honour the waters, the sea and your own emotions with a cleansing ritual.",
    meaning: `In Norse stories the sea is ruled by Aegir, the great brewer who hosts feasts for the gods, and by Ran, who gathers what the waves take. As a sea witch, this is one of my favourite nights. Water holds our feelings, washes away what we no longer need and carries our wishes far away.

After the feasting, let water bring you back to yourself.`,
    ritual: `Run a warm bath or fill a bowl with warm water and add a handful of sea salt. As you soak your body or your hands, name the feelings you are carrying from this year and let the water take them. If you live near the sea or a river, you can visit it and offer a flower or a little salt with thanks. Leave nothing behind that could harm the water.`,
    quick: `Wash your hands slowly in salted water and imagine the year's worries running away.`,
    prompt: "Which feeling am I ready to let the water carry away?",
    kit: ["moonstone", "lavender", "blue"],
  },
  {
    day: 27,
    title: "The Wild and the Creatures",
    keywords: ["Animals", "Nature", "Instinct"],
    summary: "Care for the animals of winter and reconnect with your own wild nature.",
    meaning: `Winter is hard for wild creatures. Midwinter traditions often included leaving food for birds and animals, and honouring the spirits of the forest. Tonight we remember that we are part of nature too, and that our instincts are wiser than we think.

What would your wild self ask for this winter?`,
    ritual: `Put out food and fresh water for the birds: seeds, suet or unsalted nuts, never bread or leftovers with salt. Then take a walk outside, even a short one, and notice every animal you see or hear. If one stands out, look up its meaning in your own way. In the evening, dance or stretch to one song, letting your body move however it wants.`,
    quick: `Leave a little birdseed and fresh water outside your window.`,
    prompt: "What does my instinct keep trying to tell me?",
    kit: ["tigers-eye", "thyme", "red"],
  },
  {
    day: 28,
    title: "The Wild Hunt and the Dead",
    keywords: ["Ancestors", "Memory", "Protection"],
    summary: "Remember loved ones who have passed, and protect yourself on the wildest night.",
    meaning: `Across Northern Europe there are midwinter legends of the Wild Hunt, a ghostly procession of riders crossing the stormy skies. These were nights for staying close to the fire, telling stories and remembering the dead.

Tonight we set a place for memory: the people we miss, the stories they left us and the love that does not end.`,
    ritual: `Make a small remembrance altar with photos or objects of loved ones who have passed, and light a candle for them. Pour a little of their favourite drink, or set out a small portion of food, and tell a story about them, aloud or in your journal. Before bed, close your curtains and say a few words of protection for everyone in your home.`,
    quick: `Light a candle and say the name of someone you miss.`,
    prompt: "Whose story do I want to keep telling?",
    kit: ["black-tourmaline", "sage", "purple"],
  },
  {
    day: 29,
    title: "Seeing the Year Ahead",
    keywords: ["Divination", "Tarot", "Intuition"],
    summary: "The night of divination: ask the cards what the coming year holds for you.",
    meaning: `The quiet days between the old year and the new have always been a time for looking ahead. People read signs in the fire, in the weather and in their dreams during these nights. It is the perfect time to pull cards for the year to come.

Trust the first thing you feel, before you think.`,
    ritual: `Shuffle your tarot or oracle deck and pull twelve cards, one for each month of the coming year. Lay them out in a circle like a clock, starting with January at the top. Write each card in your journal, then pull a thirteenth card for the centre: the theme of your whole year. If you don't have a deck, use the card of the day on my website.`,
    quick: `Pull one card and ask: "What do I need to know for the year ahead?"`,
    prompt: "Which month's card surprised me most, and why?",
    kit: ["labradorite", "mugwort", "purple"],
  },
  {
    day: 30,
    title: "Abundance and Prosperity",
    keywords: ["Abundance", "Money", "Growth"],
    summary: "Call in abundance, prosperity and good fortune for the year ahead.",
    meaning: `Midwinter feasts were a way of trusting that there would be enough. Even in the darkest season, people shared what they had and gave thanks for the harvest that had carried them through. Tonight we celebrate what we have, and open the door to more.

Gratitude is the seed of abundance.`,
    ritual: `Light a green candle and place a few coins, a bay leaf and a cinnamon stick around it. Write on the bay leaf one thing you want to grow in the coming year: money, opportunities, love, health. List ten things you are grateful for from this year. Keep the bay leaf in your purse or wallet until next Yule.`,
    quick: `Hold a coin, say three things you are grateful for, and keep the coin in your purse.`,
    prompt: "What does “enough” look like for me this year?",
    kit: ["green-aventurine", "basil", "green"],
  },
  {
    day: 31,
    title: "Oaths and New Beginnings",
    keywords: ["Vows", "New beginnings", "Celebration"],
    summary: "The last night of Yule: close the old year with gratitude and make a vow for the new one.",
    meaning: `In the old Norse tradition, Yule was a time for making solemn promises, and in Scotland, Hogmanay still welcomes the new year with the "first-footing", the first person to cross the threshold after midnight, bringing luck. Tonight we close the circle of the twelve nights.

Make your vow to yourself, and mean it.`,
    ritual: `Before midnight, sweep or tidy your front door to clear out the old year. Light a white candle and read back everything you wrote over the twelve nights. Choose one promise for the coming year, say it aloud three times, and write it on a card you will keep with you. At midnight, open a window or door to let the new year in.`,
    quick: `Open your front door at midnight and say one promise for the new year.`,
    prompt: "What promise do I make to myself for the year ahead?",
    kit: ["clear-quartz", "rosemary", "white"],
  },
];
