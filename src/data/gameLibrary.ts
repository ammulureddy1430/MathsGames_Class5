export interface GameRound {
  id: number;
  prompt: string;
  targetLabel: string;
  correctOption: string;
  options: string[];
  hint: string;
  visualParts: number;
  filledParts: number;
}

export interface PlayableGame {
  id: string;
  chapterNumber: number;
  title: string;
  chapter: string;
  concepts: string[];
  gameType: string;
  description: string;
  mission: string;
  area: string;
  tag: string;
  interactionVerb?: string;
  learningLoop?: string;
  rewardTheme?: string;
  rounds: GameRound[];
}

const round = (
  id: number,
  prompt: string,
  targetLabel: string,
  correctOption: string,
  options: string[],
  hint: string,
  visualParts: number,
  filledParts: number
): GameRound => ({ id, prompt, targetLabel, correctOption, options, hint, visualParts, filledParts });

export const gameLibrary: PlayableGame[] = [
  {
    id: "number-rocket-launch",
    chapterNumber: 1,
    title: "Number Rocket Launch",
    chapter: "Bigger numbers",
    concepts: ["Place Value", "Comparing Numbers", "Ordering"],
    gameType: "Practice",
    description: "Tap the correct answer.",
    mission: "Tap the correct answer.",
    area: "Rocket Pad",
    tag: "Rocket",
    rounds: [
      round(1, "Tap the biggest number.", "Biggest", "8,420", ["8,240", "8,420", "7,999", "8,204"], "Compare thousands first.", 4, 4),
      round(2, "Tap the smallest number.", "Smallest", "12,305", ["12,530", "13,205", "12,305", "12,350"], "Compare each place from left to right.", 4, 1),
      round(3, "Which number has 6 in hundreds place?", "Hundreds", "4,628", ["4,268", "4,628", "6,428", "4,286"], "Hundreds is third from the right.", 5, 3),
      round(4, "What comes after 9,999?", "Next", "10,000", ["9,998", "9,100", "10,000", "10,001"], "Count one more.", 5, 5),
      round(5, "Tap the first number: 3,450, 3,540, 4,305.", "First", "3,450", ["4,305", "3,540", "3,450", "5,340"], "First in order means smallest.", 4, 1)
    ]
  },
  {
    id: "multiplication-war",
    chapterNumber: 2,
    title: "Multiplication War",
    chapter: "Multiply and divide",
    concepts: ["Multiplication", "Division", "Equal Groups"],
    gameType: "Practice",
    description: "Tap the correct answer.",
    mission: "Tap the correct answer.",
    area: "War Table",
    tag: "War",
    rounds: [
      round(1, "3 x 4 = ?", "3 x 4", "12", ["7", "12", "14", "16"], "Count 4 three times.", 3, 3),
      round(2, "5 x 6 = ?", "5 x 6", "30", ["11", "25", "30", "35"], "Five sixes make thirty.", 5, 5),
      round(3, "20 divided by 4 = ?", "20 / 4", "5", ["4", "5", "6", "8"], "Share 20 equally into 4 groups.", 4, 4),
      round(4, "7 x 3 = ?", "7 x 3", "21", ["10", "18", "21", "24"], "Count by 3 seven times.", 7, 7),
      round(5, "36 divided by 6 = ?", "36 / 6", "6", ["5", "6", "7", "8"], "6 groups make 36.", 6, 6)
    ]
  },
  {
    id: "table-balloon-pop",
    chapterNumber: 3,
    title: "Table Balloon Pop",
    chapter: "Smart tables",
    concepts: ["Tables", "Patterns"],
    gameType: "Practice",
    description: "Tap the correct answer.",
    mission: "Tap the correct answer.",
    area: "Balloon Range",
    tag: "Balloon",
    rounds: [
      round(1, "Pop the next number: 4, 8, 12, __", "Next", "16", ["14", "15", "16", "18"], "Add 4 each time.", 4, 3),
      round(2, "Pop the next number: 6, 12, 18, __", "Next", "24", ["20", "22", "24", "30"], "Add 6 each time.", 4, 3),
      round(3, "Pop the next number: 9, 18, 27, __", "Next", "36", ["32", "34", "36", "39"], "Add 9 each time.", 4, 3),
      round(4, "Pop the 7 table number.", "7 table", "42", ["36", "40", "42", "45"], "7 x 6 = 42.", 6, 6),
      round(5, "Pop the next number: 5, 10, 15, 20, __", "Next", "25", ["22", "25", "30", "35"], "Add 5 each time.", 5, 4)
    ]
  },
  {
    id: "ruler-match",
    chapterNumber: 4,
    title: "Ruler Match",
    chapter: "Smaller lengths-bigger lengths",
    concepts: ["Length", "Distance", "Measure Match"],
    gameType: "Practice",
    description: "Tap the correct answer.",
    mission: "Tap the correct answer.",
    area: "Ruler Table",
    tag: "Ruler",
    rounds: [
      round(1, "1 m = ?", "1 m", "100 cm", ["10 cm", "100 cm", "1000 cm", "1 cm"], "1 metre equals 100 centimetres.", 5, 5),
      round(2, "2 m = ?", "2 m", "200 cm", ["20 cm", "102 cm", "200 cm", "2 cm"], "Two metres means 100 + 100.", 5, 5),
      round(3, "Half metre = ?", "Half metre", "50 cm", ["5 cm", "50 cm", "100 cm", "500 cm"], "Half of 100 cm is 50 cm.", 4, 2),
      round(4, "Which length is longest?", "Longest", "3 m", ["30 cm", "300 mm", "3 m", "3 cm"], "3 metres is 300 centimetres.", 5, 5),
      round(5, "2 m 50 cm = ?", "2 m 50 cm", "250 cm", ["205 cm", "250 cm", "25 cm", "2,500 cm"], "2 metres is 200 cm, plus 50 cm.", 5, 5)
    ]
  },
  {
    id: "paint-the-border",
    chapterNumber: 5,
    title: "Paint the Border",
    chapter: "Spaces and boundaries-1",
    concepts: ["Perimeter", "Boundary"],
    gameType: "Practice",
    description: "Tap the correct answer.",
    mission: "Tap the correct answer.",
    area: "Paint Yard",
    tag: "Border",
    interactionVerb: "Tap the correct answer.",
    learningLoop: "Tap one answer.",
    rewardTheme: "Stars for correct answers",
    rounds: [
      round(1, "Square side 4 m. Perimeter?", "Perimeter", "16 m", ["8 m", "12 m", "16 m", "20 m"], "Add 4 sides.", 4, 4),
      round(2, "Rectangle sides 6 m and 3 m. Perimeter?", "Perimeter", "18 m", ["9 m", "15 m", "18 m", "20 m"], "Use 6 + 3 + 6 + 3.", 4, 4),
      round(3, "Pentagon side 3 m. Perimeter?", "Perimeter", "15 m", ["9 m", "12 m", "15 m", "18 m"], "Add 3 five times.", 5, 5),
      round(4, "Hexagon side 4 m. Perimeter?", "Perimeter", "24 m", ["18 m", "20 m", "24 m", "28 m"], "Add 4 six times.", 6, 6),
      round(5, "Octagon side 5 m. Perimeter?", "Perimeter", "40 m", ["24 m", "32 m", "40 m", "45 m"], "Add 5 eight times.", 8, 8)
    ]
  },
  {
    id: "door-opening-match",
    chapterNumber: 6,
    title: "Door Opening Match",
    chapter: "Angles in our surroundings",
    concepts: ["Turns", "Openings", "Square Corners"],
    gameType: "Practice",
    description: "Tap the correct answer.",
    mission: "Tap the correct answer.",
    area: "Door Practice Hall",
    tag: "Turns",
    interactionVerb: "Tap the correct answer.",
    learningLoop: "Tap one answer.",
    rewardTheme: "Stars for correct answers",
    rounds: [
      round(1, "Tap the right angle.", "Angle", "Right angle", ["Small angle", "Right angle", "Wide angle", "Straight angle"], "A right angle is a square corner.", 4, 2),
      round(2, "Tap the small angle.", "Angle", "Small angle", ["Small angle", "Right angle", "Wide angle", "Straight angle"], "A small angle is less than a right angle.", 4, 1),
      round(3, "Tap the wide angle.", "Angle", "Wide angle", ["Small angle", "Right angle", "Wide angle", "Straight angle"], "A wide angle is more than a right angle.", 4, 3),
      round(4, "Tap the straight angle.", "Angle", "Straight angle", ["Small angle", "Right angle", "Wide angle", "Straight angle"], "A straight angle looks like a line.", 4, 4),
      round(5, "A book corner is a __.", "Angle", "Right angle", ["Straight angle", "Small angle", "Right angle", "Wide angle"], "A book corner is a right angle.", 4, 2)
    ]
  },
  {
    id: "shape-stamp-factory",
    chapterNumber: 7,
    title: "Shape Stamp Factory",
    chapter: "Playing with shapes",
    concepts: ["Shapes", "Sides", "Corners"],
    gameType: "Practice",
    description: "Tap the correct answer.",
    mission: "Tap the correct answer.",
    area: "Stamp Factory",
    tag: "Shapes",
    interactionVerb: "Tap the correct answer.",
    learningLoop: "Tap one answer.",
    rewardTheme: "Stars for correct answers",
    rounds: [
      round(1, "Which shape has 3 sides?", "3 sides", "Triangle", ["Circle", "Square", "Triangle", "Rectangle"], "A triangle has three sides.", 3, 3),
      round(2, "Which shape has 4 equal sides?", "4 sides", "Square", ["Rectangle", "Triangle", "Square", "Circle"], "A square has four equal sides.", 4, 4),
      round(3, "Which shape has no corners?", "No corners", "Circle", ["Circle", "Square", "Triangle", "Pentagon"], "A circle has no corners.", 4, 1),
      round(4, "Which shape has 5 sides?", "5 sides", "Pentagon", ["Triangle", "Square", "Pentagon", "Circle"], "A pentagon has five sides.", 5, 5),
      round(5, "Which shape has 2 long sides and 2 short sides?", "Shape", "Rectangle", ["Triangle", "Circle", "Rectangle", "Pentagon"], "A rectangle has opposite sides equal.", 4, 4)
    ]
  },
  {
    id: "border-bug-walk",
    chapterNumber: 8,
    title: "Border Bug Walk",
    chapter: "Spaces and boundaries-2",
    concepts: ["Outer Boundary", "Perimeter"],
    gameType: "Practice",
    description: "Tap the correct answer.",
    mission: "Tap the correct answer.",
    area: "Bug Path Board",
    tag: "Path",
    interactionVerb: "Tap the correct answer.",
    learningLoop: "Tap one answer.",
    rewardTheme: "Stars for correct answers",
    rounds: [
      round(1, "Add the boundary: 2 + 2 + 2 + 2.", "Boundary", "8 m", ["6 m", "8 m", "10 m", "12 m"], "Add all outside edges.", 4, 4),
      round(2, "Add the boundary: 3 + 4 + 3 + 4.", "Boundary", "14 m", ["7 m", "12 m", "14 m", "16 m"], "Use the full outside path.", 4, 4),
      round(3, "Add: 5 + 2 + 5 + 2 + 3.", "Boundary", "17 m", ["12 m", "15 m", "17 m", "20 m"], "Add each side once.", 5, 5),
      round(4, "Add: 6 + 4 + 6 + 4 + 3.", "Boundary", "23 m", ["20 m", "21 m", "23 m", "26 m"], "Add every side.", 5, 5),
      round(5, "Add: 8 + 3 + 2 + 3 + 8 + 6.", "Boundary", "30 m", ["24 m", "28 m", "30 m", "32 m"], "Trace once around the shape.", 6, 6)
    ]
  },
  {
    id: "compass-stepper",
    chapterNumber: 9,
    title: "Compass Stepper",
    chapter: "Maps and routes",
    concepts: ["Maps", "Directions"],
    gameType: "Practice",
    description: "Tap the correct answer.",
    mission: "Tap the correct answer.",
    area: "Compass Grid",
    tag: "Routes",
    interactionVerb: "Tap the correct answer.",
    learningLoop: "Tap one answer.",
    rewardTheme: "Stars for correct answers",
    rounds: [
      round(1, "Which way is East?", "East", "Right", ["Up", "Down", "Left", "Right"], "East means right on this map.", 3, 1),
      round(2, "Which way is North?", "North", "Up", ["Up", "Down", "Left", "Right"], "North means up.", 3, 2),
      round(3, "Which way is West?", "West", "Left", ["Up", "Down", "Left", "Right"], "West means left.", 3, 2),
      round(4, "Which way is South?", "South", "Down", ["Up", "Down", "Left", "Right"], "South means down.", 3, 1),
      round(5, "Go North, then East. Which moves?", "N then E", "Up then Right", ["Left then Up", "Up then Right", "Down then Right", "Right then Down"], "North is up. East is right.", 3, 1)
    ]
  },
  {
    id: "fruit-weight-sort",
    chapterNumber: 10,
    title: "Fruit Weight Sort",
    chapter: "How much does it weigh?",
    concepts: ["Weight", "Grams", "Kilograms"],
    gameType: "Practice",
    description: "Tap the correct answer.",
    mission: "Tap the correct answer.",
    area: "Fruit Stall",
    tag: "Weight",
    interactionVerb: "Tap the correct answer.",
    learningLoop: "Tap one answer.",
    rewardTheme: "Stars for correct answers",
    rounds: [
      round(1, "1 kg = ?", "1 kg", "1000 g", ["100 g", "500 g", "1000 g", "10 g"], "1 kg equals 1000 g.", 10, 10),
      round(2, "Half kg = ?", "Half kg", "500 g", ["50 g", "500 g", "1000 g", "5 g"], "Half of 1000 g is 500 g.", 10, 5),
      round(3, "Which is heavier?", "Heavier", "2 kg", ["200 g", "2 kg", "20 g", "500 g"], "2 kg is 2000 g.", 10, 10),
      round(4, "Quarter kg = ?", "Quarter kg", "250 g", ["25 g", "250 g", "500 g", "1000 g"], "Quarter of 1 kg is 250 g.", 4, 1),
      round(5, "Which packet is lightest?", "Lightest", "100 g", ["1 kg", "500 g", "100 g", "2 kg"], "100 g is the smallest.", 4, 1)
    ]
  },
  {
    id: "tap-the-tank",
    chapterNumber: 11,
    title: "Tap the Tank",
    chapter: "Many more litres",
    concepts: ["Capacity", "Litres", "Millilitres"],
    gameType: "Practice",
    description: "Tap the correct answer.",
    mission: "Tap the correct answer.",
    area: "Tank Station",
    tag: "Tank",
    interactionVerb: "Tap the correct answer.",
    learningLoop: "Tap one answer.",
    rewardTheme: "Stars for correct answers",
    rounds: [
      round(1, "2 litres needs how many 1 L cans?", "2 L", "2 cans", ["1 can", "2 cans", "3 cans", "4 cans"], "Two 1 litre cans make 2 litres.", 2, 2),
      round(2, "5 litres needs how many 1 L bottles?", "5 L", "5 bottles", ["3 bottles", "4 bottles", "5 bottles", "6 bottles"], "Five 1 litre bottles make 5 litres.", 5, 5),
      round(3, "500 ml + 500 ml = ?", "500 + 500", "1 litre", ["500 ml", "1 litre", "2 litres", "100 ml"], "1000 ml is 1 litre.", 2, 2),
      round(4, "Which holds the most?", "Most", "2 litres", ["250 ml", "500 ml", "1 litre", "2 litres"], "2 litres is the largest.", 4, 4),
      round(5, "3 litres needs how many 1 L bottles?", "3 L", "3 bottles", ["2 bottles", "3 bottles", "4 bottles", "5 bottles"], "Count three 1 litre bottles.", 3, 3)
    ]
  },
  {
    id: "clock-bell-race",
    chapterNumber: 12,
    title: "Clock Bell Race",
    chapter: "Time",
    concepts: ["Time", "Duration", "Earlier and Later"],
    gameType: "Practice",
    description: "Tap the correct answer.",
    mission: "Tap the correct answer.",
    area: "Clock Track",
    tag: "Time",
    interactionVerb: "Tap the correct answer.",
    learningLoop: "Tap one answer.",
    rewardTheme: "Stars for correct answers",
    rounds: [
      round(1, "2:00 + 30 minutes = ?", "Time", "2:30", ["2:15", "2:30", "3:00", "3:30"], "30 minutes is half an hour.", 4, 2),
      round(2, "3:15 + 45 minutes = ?", "Time", "4:00", ["3:45", "4:00", "4:15", "5:00"], "45 minutes after 3:15 is 4:00.", 4, 3),
      round(3, "6:30 + 30 minutes = ?", "Time", "7:00", ["6:45", "7:00", "7:15", "7:30"], "Half an hour after 6:30 is 7:00.", 4, 2),
      round(4, "Which time is earliest?", "Earliest", "8:15", ["8:15", "8:45", "9:00", "9:15"], "Earliest comes first.", 4, 1),
      round(5, "10:00 + 1 hour = ?", "Time", "11:00", ["10:30", "11:00", "11:30", "12:00"], "One hour after 10:00 is 11:00.", 4, 4)
    ]
  },
  {
    id: "fraction-lanterns",
    chapterNumber: 13,
    title: "Fraction Lanterns",
    chapter: "Fractions",
    concepts: ["Fractions", "Equal Parts"],
    gameType: "Practice",
    description: "Tap the correct answer.",
    mission: "Tap the correct answer.",
    area: "Lantern Street",
    tag: "Fractions",
    interactionVerb: "Tap the correct answer.",
    learningLoop: "Tap one answer.",
    rewardTheme: "Stars for correct answers",
    rounds: [
      round(1, "Which is equal to 1/2?", "1/2", "2/4", ["1/3", "2/4", "3/5", "2/3"], "2/4 is the same share as 1/2.", 4, 2),
      round(2, "One out of three parts is __.", "1/3", "1/3", ["1/2", "1/3", "2/3", "3/3"], "One of three equal parts is 1/3.", 3, 1),
      round(3, "Three out of four parts is __.", "3/4", "3/4", ["1/4", "2/4", "3/4", "4/4"], "Three of four parts is 3/4.", 4, 3),
      round(4, "Which fraction is one whole?", "Whole", "4/4", ["1/4", "2/4", "3/4", "4/4"], "All four parts make a whole.", 4, 4),
      round(5, "Which is bigger than 1/2?", "Bigger", "3/4", ["1/4", "2/4", "3/4", "1/3"], "3/4 is more than 1/2.", 4, 3)
    ]
  },
  {
    id: "multiple-hop",
    chapterNumber: 14,
    title: "Multiple Hop",
    chapter: "Factors and multiples",
    concepts: ["Factors", "Multiples", "Prime Numbers"],
    gameType: "Practice",
    description: "Tap the correct answer.",
    mission: "Tap the correct answer.",
    area: "Number River",
    tag: "Numbers",
    interactionVerb: "Tap the correct answer.",
    learningLoop: "Tap one answer.",
    rewardTheme: "Stars for correct answers",
    rounds: [
      round(1, "Tap a factor of 12.", "Factor", "3", ["5", "3", "7", "10"], "12 divided by 3 has no remainder.", 4, 3),
      round(2, "Tap a multiple of 5.", "Multiple", "25", ["12", "18", "25", "32"], "Multiples of 5 end in 0 or 5.", 5, 5),
      round(3, "Tap a factor of 24.", "Factor", "6", ["5", "6", "7", "10"], "24 divided by 6 is 4.", 6, 4),
      round(4, "Tap a prime number.", "Prime", "7", ["4", "6", "7", "9"], "7 has only 1 and 7 as factors.", 4, 1),
      round(5, "Tap a multiple of 3.", "Multiple", "18", ["14", "16", "18", "20"], "18 is 3 times 6.", 6, 6)
    ]
  },
  {
    id: "mirror-lamp-switch",
    chapterNumber: 15,
    title: "Mirror Lamp Switch",
    chapter: "Symmetry",
    concepts: ["Symmetry", "Mirror Images"],
    gameType: "Practice",
    description: "Tap the correct answer.",
    mission: "Tap the correct answer.",
    area: "Mirror Hall",
    tag: "Mirror",
    interactionVerb: "Tap the correct answer.",
    learningLoop: "Tap one answer.",
    rewardTheme: "Stars for correct answers",
    rounds: [
      round(1, "Can a square fold into equal halves?", "Symmetry", "Yes", ["Yes", "No", "Only one side", "Not sure"], "A square has lines of symmetry.", 4, 2),
      round(2, "Can a circle fold into equal halves?", "Symmetry", "Yes", ["No", "Yes", "Only corners", "Not sure"], "A circle can be folded through its centre.", 4, 2),
      round(3, "Which letter has symmetry?", "Letter", "H", ["F", "G", "H", "R"], "H can match on both sides.", 4, 2),
      round(4, "Does an uneven shape have symmetry?", "Symmetry", "No", ["Yes", "No", "Always", "Both"], "Uneven shapes may not fold equally.", 4, 1),
      round(5, "Which shape is symmetric?", "Symmetry", "Rectangle", ["Uneven blob", "Bent line", "Rectangle", "Broken shape"], "A rectangle can fold into equal halves.", 4, 2)
    ]
  },
  {
    id: "pattern-popcorn",
    chapterNumber: 16,
    title: "Pattern Popcorn",
    chapter: "Patterns",
    concepts: ["Shape Patterns", "Number Patterns"],
    gameType: "Practice",
    description: "Tap the correct answer.",
    mission: "Tap the correct answer.",
    area: "Pattern Cart",
    tag: "Pattern",
    interactionVerb: "Tap the correct answer.",
    learningLoop: "Tap one answer.",
    rewardTheme: "Stars for correct answers",
    rounds: [
      round(1, "Circle, square, circle, square, __", "Next shape", "Circle", ["Triangle", "Square", "Circle", "Star"], "The pattern repeats circle, square.", 5, 4),
      round(2, "2, 4, 6, 8, __", "Next number", "10", ["9", "10", "11", "12"], "Add 2 each time.", 5, 4),
      round(3, "Blue, yellow, blue, yellow, __", "Next colour", "Blue", ["Blue", "Yellow", "Green", "Orange"], "It repeats blue, yellow.", 5, 4),
      round(4, "5, 10, 15, __", "Next number", "20", ["18", "20", "25", "30"], "Add 5 each time.", 4, 3),
      round(5, "Triangle, triangle, circle, __", "Next shape", "Triangle", ["Square", "Circle", "Triangle", "Star"], "The pattern starts again.", 6, 5)
    ]
  },
  {
    id: "robot-safety-lab",
    chapterNumber: 17,
    title: "Robot Safety Lab",
    chapter: "Artificial Intelligence (AI) and Digital Literacy",
    concepts: ["AI", "Digital Safety", "Private Information"],
    gameType: "Practice",
    description: "Tap the correct answer.",
    mission: "Tap the correct answer.",
    area: "Robot Lab",
    tag: "Safety",
    interactionVerb: "Tap the correct answer.",
    learningLoop: "Tap one answer.",
    rewardTheme: "Stars for correct answers",
    rounds: [
      round(1, "What should you do before sharing data?", "Safe action", "Ask a teacher", ["Share password", "Click unknown link", "Ask a teacher", "Ignore warnings"], "Ask an adult before sharing information.", 4, 1),
      round(2, "AI can help to __.", "AI job", "Find patterns", ["Eat food", "Find patterns", "Sleep", "Grow taller"], "AI can help find patterns.", 4, 2),
      round(3, "Which item should stay private?", "Private item", "Password", ["Favourite colour", "Password", "Weather", "Math table"], "Passwords should not be shared.", 4, 1),
      round(4, "A smart speaker is a __.", "Smart speaker", "Smart device", ["Tree", "Smart device", "Book", "Pencil"], "Smart devices use computer instructions.", 4, 3),
      round(5, "Choose the safe command.", "Safe command", "Help the student", ["Delete work", "Help the student", "Share secrets", "Open unknown links"], "Technology should help safely.", 4, 4)
    ]
  },
  {
    id: "fort-ticket-rush",
    chapterNumber: 18,
    title: "Fort Ticket Rush",
    chapter: "Trip to the Golkonda Fort",
    concepts: ["Real World Maths", "Money", "Time", "Distance"],
    gameType: "Practice",
    description: "Tap the correct answer.",
    mission: "Tap the correct answer.",
    area: "Fort Gate",
    tag: "Trip",
    interactionVerb: "Tap the correct answer.",
    learningLoop: "Tap one answer.",
    rewardTheme: "Stars for correct answers",
    rounds: [
      round(1, "4 groups of 25 steps = ?", "Steps", "100 steps", ["75 steps", "90 steps", "100 steps", "125 steps"], "25 + 25 + 25 + 25 = 100.", 4, 4),
      round(2, "2 tickets, 20 rupees each. Total?", "Cost", "40 rupees", ["20 rupees", "30 rupees", "40 rupees", "60 rupees"], "20 + 20 = 40.", 2, 2),
      round(3, "3 km + 2 km = ?", "Distance", "5 km", ["3 km", "4 km", "5 km", "6 km"], "Add the two distances.", 5, 5),
      round(4, "6 rooms + 4 rooms = ?", "Rooms", "10 rooms", ["8 rooms", "9 rooms", "10 rooms", "12 rooms"], "6 + 4 = 10.", 5, 5),
      round(5, "10:00 + 1 hour = ?", "End time", "11:00", ["10:30", "11:00", "11:30", "12:00"], "One hour after 10:00 is 11:00.", 4, 4)
    ]
  }
];

export const getGameById = (id: string) => gameLibrary.find((game) => game.id === id) ?? gameLibrary[0];
