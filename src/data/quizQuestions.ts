export type QuizQuestion = {
  question: string;
  options: string[];
  correctIndex: number;
  hint: string;
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // --- BLUE BIN (Recycling) ---
  {
    question: "A clean cardboard box from your delivery just arrived! Where does it go? 📦",
    options: ["The Green Bin", "The Blue Bin", "The Black Bin"],
    correctIndex: 1,
    hint: "Cardboard is a recycling superstar! ♻️"
  },
  {
    question: "Where should your old school worksheets and drawings go? 📝",
    options: ["The Blue Bin", "The Black Bin", "The Yellow Bin"],
    correctIndex: 0,
    hint: "Paper loves to be made into new things! ✨"
  },
  {
    question: "A newspaper your parents finished reading needs a new home. Which bin? 🗞️",
    options: ["The Grey Bin", "The Blue Bin", "The Green Bin"],
    correctIndex: 1,
    hint: "News flash: it belongs in recycling! 📰"
  },
  {
    question: "A shiny magazine with pretty pictures. Where does it go? 📖",
    options: ["The Blue Bin", "The Black Bin", "The Red Bin"],
    correctIndex: 0,
    hint: "Even glossy paper can be recycled! 💫"
  },
  {
    question: "Your empty cereal box is waiting! Where should it go? 🥣",
    options: ["The Green Bin", "The Blue Bin", "The Black Bin"],
    correctIndex: 1,
    hint: "Cardboard cereal boxes are totally recyclable! 🌾"
  },
  {
    question: "A rinsed milk carton. Where does it go to start its next life? 🥛",
    options: ["The Blue Bin", "The Yellow Bin", "The Green Bin"],
    correctIndex: 0,
    hint: "Once it's clean, it's ready for the Blue Bin! 🐄"
  },
  {
    question: "An empty juice box from lunch. Which bin is the best fit? 🧃",
    options: ["The Black Bin", "The Grey Bin", "The Blue Bin"],
    correctIndex: 2,
    hint: "Juice boxes love the recycling team! 🍓"
  },
  {
    question: "A plastic water bottle (PET). Where does it go? 💧",
    options: ["The Blue Bin", "The Red Bin", "The Green Bin"],
    correctIndex: 0,
    hint: "Plastic bottles are recycling regulars! 🌊"
  },
  {
    question: "Where should your empty shampoo bottle go? 🧴",
    options: ["The Black Bin", "The Blue Bin", "The Yellow Bin"],
    correctIndex: 1,
    hint: "Plastic bottles from the bathroom can be recycled too! 🫧"
  },
  {
    question: "A large detergent jug is empty. Where does it belong? 🧼",
    options: ["The Blue Bin", "The Grey Bin", "The Green Bin"],
    correctIndex: 0,
    hint: "Heavy plastic jugs are great for recycling! ✨"
  },
  {
    question: "A cleaned yogurt container. Where should it go? 🍦",
    options: ["The Green Bin", "The Blue Bin", "The Black Bin"],
    correctIndex: 1,
    hint: "Give it a rinse and put it in Blue! 🥣"
  },
  {
    question: "A paper bag from the grocery store. Which bin? 🛍️",
    options: ["The Blue Bin", "The Black Bin", "The Yellow Bin"],
    correctIndex: 0,
    hint: "Paper bags are super easy to recycle! 🌳"
  },
  {
    question: "An envelope (even with a small plastic window). Where does it go? ✉️",
    options: ["The Blue Bin", "The Green Bin", "The Grey Bin"],
    correctIndex: 0,
    hint: "Envelopes are paper-based and belong in Blue! 📬"
  },
  {
    question: "The clean lid of a pizza box. Where does it go? 🍕",
    options: ["The Black Bin", "The Blue Bin", "The Green Bin"],
    correctIndex: 1,
    hint: "As long as it's not greasy, it's recyclable! ✨"
  },
  {
    question: "A cardboard egg carton is empty. Which bin? 🥚",
    options: ["The Blue Bin", "The Green Bin", "The Black Bin"],
    correctIndex: 0,
    hint: "Egg cartons made of paper are Blue Bin stars! 🐓"
  },
  {
    question: "The cardboard tube from inside a toilet paper roll. Where? 🧻",
    options: ["The Black Bin", "The Green Bin", "The Blue Bin"],
    correctIndex: 2,
    hint: "That little tube is pure cardboard! ♻️"
  },
  {
    question: "The inner tube from a paper towel roll. Where does it go? 🧻",
    options: ["The Blue Bin", "The Grey Bin", "The Red Bin"],
    correctIndex: 0,
    hint: "Another cardboard hero for the Blue Bin! 🌟"
  },
  {
    question: "A pile of junk mail you don't need. Which bin? ✉️",
    options: ["The Black Bin", "The Blue Bin", "The Green Bin"],
    correctIndex: 1,
    hint: "Junk mail is just more paper for recycling! 📮"
  },
  {
    question: "Torn up notebook paper. Where should it go? 📓",
    options: ["The Blue Bin", "The Yellow Bin", "The Black Bin"],
    correctIndex: 0,
    hint: "Even small bits of paper belong in Blue! ✍️"
  },
  {
    question: "Colorful construction paper from an art project. Which bin? 🎨",
    options: ["The Green Bin", "The Blue Bin", "The Grey Bin"],
    correctIndex: 1,
    hint: "Art paper is still paper! 🌈"
  },

  // --- GREEN BIN (Organic) ---
  {
    question: "Where should your yummy apple core go? 🍎",
    options: ["The Blue Bin", "The Green Bin", "The Black Bin"],
    correctIndex: 1,
    hint: "Think about things that grow in the ground! 🌱"
  },
  {
    question: "A slippery banana peel needs a home. Which bin? 🍌",
    options: ["The Green Bin", "The Blue Bin", "The Black Bin"],
    correctIndex: 0,
    hint: "Peels are perfect for composting! 🍌"
  },
  {
    question: "An orange rind from your snack. Where does it go? 🍊",
    options: ["The Grey Bin", "The Red Bin", "The Green Bin"],
    correctIndex: 2,
    hint: "Citrus peels love the Green Bin! 🍊"
  },
  {
    question: "Used coffee grounds from the morning brew. Which bin? ☕",
    options: ["The Blue Bin", "The Green Bin", "The Black Bin"],
    correctIndex: 1,
    hint: "Coffee grounds make great food for the earth! ☕"
  },
  {
    question: "A paper tea bag (without the staple). Where should it go? 🍵",
    options: ["The Green Bin", "The Yellow Bin", "The Black Bin"],
    correctIndex: 0,
    hint: "Tea leaves are totally organic! 🍃"
  },
  {
    question: "Cracked eggshells from breakfast. Which bin? 🥚",
    options: ["The Black Bin", "The Green Bin", "The Grey Bin"],
    correctIndex: 1,
    hint: "Eggshells add good things to compost! 🐣"
  },
  {
    question: "Potato skins from making fries. Where do they go? 🥔",
    options: ["The Green Bin", "The Blue Bin", "The Red Bin"],
    correctIndex: 0,
    hint: "Veggie scraps belong in the Green Bin! 🥔"
  },
  {
    question: "Vegetable scraps like carrot tops. Which bin? 🥕",
    options: ["The Black Bin", "The Blue Bin", "The Green Bin"],
    correctIndex: 2,
    hint: "Nature's leftovers go back to nature! 🥕"
  },
  {
    question: "The crust from your sandwich you didn't eat. Where? 🍞",
    options: ["The Green Bin", "The Grey Bin", "The Blue Bin"],
    correctIndex: 0,
    hint: "Bread scraps are organic waste! 🥖"
  },
  {
    question: "A leftover pizza crust. Which bin should it visit? 🍕",
    options: ["The Blue Bin", "The Black Bin", "The Green Bin"],
    correctIndex: 2,
    hint: "Even pizza crusts can be composted! 🍕"
  },
  {
    question: "Dry leaves you raked up from the garden. Where? 🍂",
    options: ["The Green Bin", "The Red Bin", "The Yellow Bin"],
    correctIndex: 0,
    hint: "Leaves are a Green Bin favorite! 🍁"
  },
  {
    question: "Freshly cut grass from the lawn. Which bin? 🍃",
    options: ["The Blue Bin", "The Black Bin", "The Green Bin"],
    correctIndex: 2,
    hint: "Grass clippings are pure organic magic! 🪴"
  },
  {
    question: "Beautiful but wilted flowers. Where do they go? 💐",
    options: ["The Grey Bin", "The Green Bin", "The Black Bin"],
    correctIndex: 1,
    hint: "Flowers go back to the soil! 🌸"
  },
  {
    question: "A clean paper napkin. Where can it go? 🧻",
    options: ["The Green Bin", "The Blue Bin", "The Yellow Bin"],
    correctIndex: 0,
    hint: "Paper napkins can often be composted! 🧻"
  },
  {
    question: "A corn cob after a BBQ. Which bin? 🌽",
    options: ["The Black Bin", "The Green Bin", "The Blue Bin"],
    correctIndex: 1,
    hint: "Corn cobs are tough but organic! 🌽"
  },
  {
    question: "Empty peanut shells. Where should they go? 🥜",
    options: ["The Green Bin", "The Grey Bin", "The Red Bin"],
    correctIndex: 0,
    hint: "Nut shells are nature's packaging! 🥜"
  },
  {
    question: "The pit from a peach or plum. Which bin? 🍑",
    options: ["The Black Bin", "The Blue Bin", "The Green Bin"],
    correctIndex: 2,
    hint: "Fruit pits are organic waste! 🍑"
  },
  {
    question: "Stale crackers that no one wants. Where? 🥨",
    options: ["The Green Bin", "The Yellow Bin", "The Grey Bin"],
    correctIndex: 0,
    hint: "Old snacks go in the organic bin! 🥨"
  },
  {
    question: "Leftover salad (without the dressing). Which bin? 🥗",
    options: ["The Blue Bin", "The Green Bin", "The Black Bin"],
    correctIndex: 1,
    hint: "Greens belong in the Green Bin! 🥗"
  },
  {
    question: "A wooden toothpick. Where does it go? 🥢",
    options: ["The Black Bin", "The Red Bin", "The Green Bin"],
    correctIndex: 2,
    hint: "Wood is a natural material! 🪵"
  },

  // --- BLACK BIN (Residual) ---
  {
    question: "A used tissue from a sneeze... where does it go? 🤧",
    options: ["The Blue Bin", "The Green Bin", "The Black Bin"],
    correctIndex: 2,
    hint: "Dirty tissues aren't for recycling or compost! 🗑️"
  },
  {
    question: "Can a super greasy pizza box be recycled? 🍕",
    options: ["Yes, always!", "No, the oil makes it tricky", "Only if it's pink"],
    correctIndex: 1,
    hint: "Oil and paper recycling aren't very good friends... 😿"
  },
  {
    question: "An empty bag of potato chips. Which bin? 🍟",
    options: ["The Blue Bin", "The Black Bin", "The Grey Bin"],
    correctIndex: 1,
    hint: "Chip bags are made of mixed materials that are hard to sort! 🎒"
  },
  {
    question: "A candy wrapper from your favorite treat. Where? 🍬",
    options: ["The Black Bin", "The Red Bin", "The Green Bin"],
    correctIndex: 0,
    hint: "Small plastic wrappers go in the residual bin! 🍭"
  },
  {
    question: "A used diaper. Where does it belong? 👶",
    options: ["The Green Bin", "The Blue Bin", "The Black Bin"],
    correctIndex: 2,
    hint: "Diapers are definitely residual waste! 🍼"
  },
  {
    question: "A broken styrofoam cup. Which bin? ☕",
    options: ["The Black Bin", "The Yellow Bin", "The Grey Bin"],
    correctIndex: 0,
    hint: "Styrofoam is very tricky and usually goes in Black! 🧊"
  },
  {
    question: "A broken ceramic plate. Where should it go? 🍽️",
    options: ["The Blue Bin", "The Green Bin", "The Black Bin"],
    correctIndex: 2,
    hint: "Ceramics aren't like glass bottles! 🏺"
  },
  {
    question: "The dust from your vacuum cleaner. Which bin? 🧹",
    options: ["The Black Bin", "The Blue Bin", "The Red Bin"],
    correctIndex: 0,
    hint: "Vacuum dust is a mix of everything! 🌪️"
  },
  {
    question: "Cigarette butts (if you found some). Where? 🚬",
    options: ["The Green Bin", "The Black Bin", "The Grey Bin"],
    correctIndex: 1,
    hint: "These are toxic residual waste! 🚫"
  },
  {
    question: "A thin plastic bag that can't be recycled easily. Where? 🛍️",
    options: ["The Blue Bin", "The Black Bin", "The Red Bin"],
    correctIndex: 1,
    hint: "If it's not soft plastic recycling, it's Black! 🛍️"
  },
  {
    question: "Sticky bubble wrap from a package. Which bin? 🫧",
    options: ["The Black Bin", "The Blue Bin", "The Yellow Bin"],
    correctIndex: 0,
    hint: "Bubble wrap is usually residual waste! 📦"
  },
  {
    question: "Used cling film or plastic wrap. Where? 🌯",
    options: ["The Grey Bin", "The Black Bin", "The Green Bin"],
    correctIndex: 1,
    hint: "Plastic wrap is too messy for recycling! 🕸️"
  },
  {
    question: "Waste from a pet. Which bin? 🐶",
    options: ["The Green Bin", "The Blue Bin", "The Black Bin"],
    correctIndex: 2,
    hint: "Keep the compost clean, use the Black Bin! 💩"
  },
  {
    question: "Used cat litter. Where should it go? 🐱",
    options: ["The Black Bin", "The Red Bin", "The Yellow Bin"],
    correctIndex: 0,
    hint: "Cat litter belongs in the residual bin! 🐈"
  },
  {
    question: "A used face mask. Which bin is the safest? 😷",
    options: ["The Blue Bin", "The Green Bin", "The Black Bin"],
    correctIndex: 2,
    hint: "Hygiene items always go in Black! 🛡️"
  },
  {
    question: "Disposable plastic gloves. Where? 🧤",
    options: ["The Black Bin", "The Grey Bin", "The Red Bin"],
    correctIndex: 0,
    hint: "Used gloves are residual waste! 🧤"
  },
  {
    question: "A disposable coffee cup (the kind with plastic lining). Where? ☕",
    options: ["The Blue Bin", "The Black Bin", "The Green Bin"],
    correctIndex: 1,
    hint: "Most takeaway cups are hard to recycle! ☕"
  },
  {
    question: "A plastic straw. Which bin? 🥤",
    options: ["The Black Bin", "The Blue Bin", "The Grey Bin"],
    correctIndex: 0,
    hint: "Small plastics like straws go in Black! 🥤"
  },
  {
    question: "An old, worn-out plastic toothbrush. Where? 🪥",
    options: ["The Blue Bin", "The Red Bin", "The Black Bin"],
    correctIndex: 2,
    hint: "Toothbrushes are mixed plastics! 🪥"
  },
  {
    question: "An empty toothpaste tube. Which bin? 🦷",
    options: ["The Black Bin", "The Grey Bin", "The Yellow Bin"],
    correctIndex: 0,
    hint: "Toothpaste tubes are hard to clean and recycle! 🦷"
  },
  {
    question: "Used wet wipes. Where do they go? 🧻",
    options: ["The Green Bin", "The Black Bin", "The Blue Bin"],
    correctIndex: 1,
    hint: "Wipes aren't paper and don't dissolve! 🌊"
  },
  {
    question: "Used dental floss. Which bin? 🦷",
    options: ["The Grey Bin", "The Red Bin", "The Black Bin"],
    correctIndex: 2,
    hint: "Floss is a residual item! 🧵"
  },
  {
    question: "Used cotton swabs or Q-tips. Where? 👂",
    options: ["The Black Bin", "The Green Bin", "The Blue Bin"],
    correctIndex: 0,
    hint: "These belong in the residual bin! ☁️"
  },
  {
    question: "Old rubber bands that snapped. Which bin? ➰",
    options: ["The Blue Bin", "The Black Bin", "The Grey Bin"],
    correctIndex: 1,
    hint: "Rubber bands go in the Black Bin! ➰"
  },
  {
    question: "Small broken plastic toys. Where? 🧸",
    options: ["The Red Bin", "The Blue Bin", "The Black Bin"],
    correctIndex: 2,
    hint: "If they can't be fixed, they're residual! 🚂"
  },
  {
    question: "Old, dirty sponges from the kitchen. Which bin? 🧽",
    options: ["The Black Bin", "The Green Bin", "The Grey Bin"],
    correctIndex: 0,
    hint: "Sponges aren't recyclable! 🧽"
  },
  {
    question: "Lint from the clothes dryer. Where? 👕",
    options: ["The Blue Bin", "The Black Bin", "The Red Bin"],
    correctIndex: 1,
    hint: "Lint is just residual waste! 🧶"
  },
  {
    question: "Used sheets from a lint roller. Which bin? 🧹",
    options: ["The Green Bin", "The Blue Bin", "The Black Bin"],
    correctIndex: 2,
    hint: "Sticky lint sheets go in Black! 📄"
  },
  {
    question: "The adhesive part of a sticky note. Where? 📝",
    options: ["The Blue Bin", "The Black Bin", "The Grey Bin"],
    correctIndex: 1,
    hint: "Glue makes it a bit tricky for recycling! 🗒️"
  },
  {
    question: "Old photo prints. Which bin? 📸",
    options: ["The Black Bin", "The Yellow Bin", "The Blue Bin"],
    correctIndex: 0,
    hint: "Photo paper has special chemicals! 🎞️"
  },

  // --- RED BIN (Hazardous) ---
  {
    question: "Where should an old AA battery go? 🔋",
    options: ["The Black Bin", "The Red Bin", "The Grey Bin"],
    correctIndex: 1,
    hint: "Batteries need special care! ⚡"
  },
  {
    question: "A lithium battery from a toy. Which bin? 🔋",
    options: ["The Red Bin", "The Blue Bin", "The Green Bin"],
    correctIndex: 0,
    hint: "Lithium batteries are extra hazardous! 🔥"
  },
  {
    question: "An old, broken smartphone. Where? 📱",
    options: ["The Grey Bin", "The Red Bin", "The Black Bin"],
    correctIndex: 1,
    hint: "Electronics are 'E-Waste' and go in Red! 💻"
  },
  {
    question: "A burnt-out LED light bulb. Which bin? 💡",
    options: ["The Black Bin", "The Yellow Bin", "The Red Bin"],
    correctIndex: 2,
    hint: "Light bulbs have special parts! 💡"
  },
  {
    question: "A long fluorescent tube from the ceiling. Where? 💡",
    options: ["The Red Bin", "The Grey Bin", "The Blue Bin"],
    correctIndex: 0,
    hint: "These have mercury and need a safe home! 🧪"
  },
  {
    question: "A paint can that still has some paint. Which bin? 🎨",
    options: ["The Red Bin", "The Black Bin", "The Blue Bin"],
    correctIndex: 0,
    hint: "Liquid paint is hazardous! 🖌️"
  },
  {
    question: "Strong cleaning chemicals. Where do they go? 🧼",
    options: ["The Blue Bin", "The Green Bin", "The Red Bin"],
    correctIndex: 2,
    hint: "Keep the planet safe from chemicals! 🧪"
  },
  {
    question: "An old bottle of pesticide. Which bin? 🐛",
    options: ["The Black Bin", "The Red Bin", "The Grey Bin"],
    correctIndex: 1,
    hint: "Bug spray is definitely hazardous! 🚫"
  },
  {
    question: "A container of used motor oil. Where? 🚗",
    options: ["The Red Bin", "The Blue Bin", "The Yellow Bin"],
    correctIndex: 0,
    hint: "Oil needs very special handling! 🛢️"
  },
  {
    question: "A broken mercury thermometer. Which bin? 🌡️",
    options: ["The Black Bin", "The Grey Bin", "The Red Bin"],
    correctIndex: 2,
    hint: "Mercury is very grumpy and dangerous! 🧪"
  },
  {
    question: "Expired medicine or old pills. Where? 💊",
    options: ["The Red Bin", "The Green Bin", "The Blue Bin"],
    correctIndex: 0,
    hint: "Medicine should never go in the trash! 🏥"
  },
  {
    question: "An empty fire extinguisher. Which bin? 🧯",
    options: ["The Grey Bin", "The Red Bin", "The Black Bin"],
    correctIndex: 1,
    hint: "Pressurized cans are for the Red Bin! 💨"
  },
  {
    question: "A half-full bottle of nail polish. Where? 💅",
    options: ["The Red Bin", "The Yellow Bin", "The Blue Bin"],
    correctIndex: 0,
    hint: "Nail polish is a hazardous chemical! 💅"
  },
  {
    question: "Leftover garden fertilizer. Which bin? 🪴",
    options: ["The Green Bin", "The Red Bin", "The Black Bin"],
    correctIndex: 1,
    hint: "Fertilizer chemicals need special care! 🧪"
  },
  {
    question: "Pool chemicals for the summer. Where? 🏊",
    options: ["The Grey Bin", "The Blue Bin", "The Red Bin"],
    correctIndex: 2,
    hint: "Strong pool cleaners go in Red! 🧪"
  },
  {
    question: "An old lighter that doesn't work. Which bin? ️🔥",
    options: ["The Red Bin", "The Black Bin", "The Grey Bin"],
    correctIndex: 0,
    hint: "Lighters can be dangerous! 🔥"
  },
  {
    question: "Used printer ink cartridges. Where? 🖨️",
    options: ["The Blue Bin", "The Red Bin", "The Black Bin"],
    correctIndex: 1,
    hint: "Ink is messy and hazardous! 🖋️"
  },
  {
    question: "A remote control with batteries inside. Where? 🎮",
    options: ["The Grey Bin", "The Red Bin", "The Blue Bin"],
    correctIndex: 1,
    hint: "Electronics go to the Red Bin! 🕹️"
  },
  {
    question: "A broken power bank. Which bin? 🔋",
    options: ["The Red Bin", "The Black Bin", "The Blue Bin"],
    correctIndex: 0,
    hint: "Batteries are inside, so it's Red! ⚡"
  },
  {
    question: "Old solar lights from the garden. Where? ☀️",
    options: ["The Green Bin", "The Grey Bin", "The Red Bin"],
    correctIndex: 2,
    hint: "Solar items have batteries and tech! 🔋"
  },

  // --- YELLOW BIN (Glass) ---
  {
    question: "An empty wine bottle from dinner. Where? 🍾",
    options: ["The Blue Bin", "The Yellow Bin", "The Black Bin"],
    correctIndex: 1,
    hint: "The Crystal Clear Genius loves glass! 💎"
  },
  {
    question: "An empty jam jar. Where does it go after a rinse? 🍓",
    options: ["The Yellow Bin", "The Grey Bin", "The Green Bin"],
    correctIndex: 0,
    hint: "Glass jars are perfect for the Yellow Bin! 🍯"
  },
  {
    question: "A glass beer bottle. Which bin? 🍺",
    options: ["The Black Bin", "The Blue Bin", "The Yellow Bin"],
    correctIndex: 2,
    hint: "Glass belongs with glass! 🥂"
  },
  {
    question: "A glass perfume bottle. Where does it go? 🧴",
    options: ["The Blue Bin", "The Yellow Bin", "The Red Bin"],
    correctIndex: 1,
    hint: "Fancy glass is still glass! 💎"
  },
  {
    question: "An empty olive oil bottle (glass). Which bin? 🫒",
    options: ["The Yellow Bin", "The Grey Bin", "The Black Bin"],
    correctIndex: 0,
    hint: "Rinse it and put it in Yellow! 🫙"
  },
  {
    question: "An empty pickle jar. Where? 🥒",
    options: ["The Blue Bin", "The Green Bin", "The Yellow Bin"],
    correctIndex: 2,
    hint: "Glass jars love the Yellow Bin! 🫙"
  },
  {
    question: "A glass sauce bottle. Which bin? 🥫",
    options: ["The Yellow Bin", "The Grey Bin", "The Red Bin"],
    correctIndex: 0,
    hint: "Glass bottles are recycling stars! 💎"
  },
  {
    question: "An empty baby food jar (glass). Where? 👶",
    options: ["The Black Bin", "The Yellow Bin", "The Blue Bin"],
    correctIndex: 1,
    hint: "Small glass jars go in Yellow! 🍼"
  },
  {
    question: "A glass juice bottle. Which bin? 🍎",
    options: ["The Yellow Bin", "The Green Bin", "The Grey Bin"],
    correctIndex: 0,
    hint: "Clear glass is easy to recycle! 💎"
  },
  {
    question: "A glass vitamin bottle. Where? 💊",
    options: ["The Blue Bin", "The Red Bin", "The Yellow Bin"],
    correctIndex: 2,
    hint: "Glass is glass, even for vitamins! 🫙"
  },

  // --- GREY BIN (Metal) ---
  {
    question: "Where should an old metal lid or some tin foil go? ⚙️",
    options: ["The Grey Bin", "The Yellow Bin", "The Blue Bin"],
    correctIndex: 0,
    hint: "The Mighty Metal Boss is ready for it! 🦾"
  },
  {
    question: "An empty soda can (aluminum). Which bin? 🥤",
    options: ["The Blue Bin", "The Grey Bin", "The Green Bin"],
    correctIndex: 1,
    hint: "Aluminum cans are metal stars! 🥤"
  },
  {
    question: "A clean tin of soup. Where does it go? 🥣",
    options: ["The Grey Bin", "The Black Bin", "The Red Bin"],
    correctIndex: 0,
    hint: "Steel cans go to the Grey Bin! 🥫"
  },
  {
    question: "Clean aluminum foil from your lunch. Which bin? 🥪",
    options: ["The Yellow Bin", "The Blue Bin", "The Grey Bin"],
    correctIndex: 2,
    hint: "Foil is a type of metal! ⚙️"
  },
  {
    question: "An aluminum pie tin. Where? 🥧",
    options: ["The Grey Bin", "The Black Bin", "The Green Bin"],
    correctIndex: 0,
    hint: "If it's metal and clean, it's Grey! 🥧"
  },
  {
    question: "An old metal key you don't use. Which bin? 🔑",
    options: ["The Blue Bin", "The Grey Bin", "The Red Bin"],
    correctIndex: 1,
    hint: "Keys are pure metal! 🔑"
  },
  {
    question: "A handful of metal paper clips. Where? 🖇️",
    options: ["The Grey Bin", "The Black Bin", "The Yellow Bin"],
    correctIndex: 0,
    hint: "Small metal items go in Grey! 🖇️"
  },
  {
    question: "A broken metal binder clip. Which bin? 📎",
    options: ["The Blue Bin", "The Grey Bin", "The Green Bin"],
    correctIndex: 1,
    hint: "Metal clips are for the Grey Bin! 📎"
  },
  {
    question: "An old metal coat hanger. Where? 👕",
    options: ["The Grey Bin", "The Black Bin", "The Red Bin"],
    correctIndex: 0,
    hint: "Wire hangers are metal! 🧥"
  },
  {
    question: "A scratched old metal pot or pan. Which bin? 🍳",
    options: ["The Yellow Bin", "The Blue Bin", "The Grey Bin"],
    correctIndex: 2,
    hint: "Large metal items can be recycled! 🍳"
  },
  {
    question: "An empty aerosol can (like hairspray). Where? 💨",
    options: ["The Grey Bin", "The Red Bin", "The Black Bin"],
    correctIndex: 0,
    hint: "If it's empty, the metal is recyclable! 💨"
  },
  {
    question: "An empty paint tin (dry and clean). Which bin? 🖌️",
    options: ["The Blue Bin", "The Grey Bin", "The Red Bin"],
    correctIndex: 1,
    hint: "Clean metal tins go in Grey! 🥫"
  },
  {
    question: "Old metal cutlery (spoons, forks). Where? 🍴",
    options: ["The Grey Bin", "The Black Bin", "The Yellow Bin"],
    correctIndex: 0,
    hint: "Stainless steel is a great metal! 🍴"
  },
  {
    question: "A jar of old screws and nails. Which bin? 🔩",
    options: ["The Blue Bin", "The Grey Bin", "The Red Bin"],
    correctIndex: 1,
    hint: "Hardware is usually metal! 🔩"
  },
  {
    question: "A piece of copper wire. Where? 🧵",
    options: ["The Grey Bin", "The Black Bin", "The Green Bin"],
    correctIndex: 0,
    hint: "Copper is a very valuable metal! ⚙️"
  },
  {
    question: "A metal bottle cap. Which bin? 🍾",
    options: ["The Yellow Bin", "The Grey Bin", "The Blue Bin"],
    correctIndex: 1,
    hint: "Bottle caps are small but metal! ⚙️"
  },
  {
    question: "A metal jar lid. Where? 🫙",
    options: ["The Grey Bin", "The Yellow Bin", "The Black Bin"],
    correctIndex: 0,
    hint: "Lids are often metal! ⚙️"
  },
  {
    question: "A broken metal stapler. Which bin? 🖇️",
    options: ["The Blue Bin", "The Grey Bin", "The Red Bin"],
    correctIndex: 1,
    hint: "If it's mostly metal, it's Grey! ⚙️"
  },
  {
    question: "An old metal chain. Where? ⛓️",
    options: ["The Grey Bin", "The Black Bin", "The Green Bin"],
    correctIndex: 0,
    hint: "Chains are made of strong metal! ⚙️"
  },
  {
    question: "An aluminum tray from a takeaway. Which bin? 🍱",
    options: ["The Blue Bin", "The Grey Bin", "The Yellow Bin"],
    correctIndex: 1,
    hint: "Aluminum trays love the Grey Bin! 🍱"
  }
];
