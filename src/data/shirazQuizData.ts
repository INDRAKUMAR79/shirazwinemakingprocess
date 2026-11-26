export type MaturationChoice = 'stainless' | 'oak';

export interface QuizOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface WineTelemetry {
  climateAndGrape: string;
  alcoholPercent: string;
  tanninAndColour: string;
  maturationVessel: string;
}

export interface WinemakingStage {
  stepNumber: number;
  id: string;
  name: string;
  shortName: string;
  category: string;
  imageUrl: string;
  imageAlt: string;
  imageCaption: string;
  question: string;
  contextPrompt: string;
  options: QuizOption[];
  wsetTakeaway: string;
  telemetryAfter: WineTelemetry;
}

export const INITIAL_TELEMETRY: WineTelemetry = {
  climateAndGrape: 'Shiraz · Planning',
  alcoholPercent: '0.0% ABV',
  tanninAndColour: 'Pending',
  maturationVessel: 'Not Selected',
};

export const WINEMAKING_STAGES: WinemakingStage[] = [
  {
    stepNumber: 1,
    id: 'growing',
    name: 'Growing in a Moderate to Warm Climate',
    shortName: 'Growing',
    category: 'Vineyard Climate',
    imageUrl: '/src/assets/images/shiraz_vineyard_growing_1795660920433.jpg',
    imageAlt: 'Sun-drenched vineyard with ripe deep-purple Shiraz grape bunches hanging on the vine',
    imageCaption: 'Moderate to warm sunlight ripens Shiraz sugars, skins, and black fruit aromas.',
    question: 'What should you do first to make a Shiraz wine?',
    contextPrompt:
      'Before anything enters the winery, the wine begins in the vineyard. Select the right starting step and climate for the Shiraz grape.',
    options: [
      {
        id: 'grow-warm',
        label: 'Grow Shiraz grapes in a moderate to warm climate',
        isCorrect: true,
        feedback:
          'Correct. Shiraz is a black grape that requires a moderate to warm climate with plenty of sunlight and heat to ripen fully, developing rich black fruit and black pepper flavours.',
      },
      {
        id: 'grow-cool',
        label: 'Grow Shiraz grapes in a cold, high-altitude frost climate',
        isCorrect: false,
        feedback:
          'Not quite. In a cool climate, Shiraz struggles to ripen its thick dark skins and sugars, leading to underripe, overly acidic wine.',
      },
      {
        id: 'crush-first',
        label: 'Crush black grapes immediately before planting or flowering',
        isCorrect: false,
        feedback:
          'Crushing belongs in the winery after harvest. First, you must grow the Shiraz vines in the right climate so the grapes can develop sugar and flavour.',
      },
      {
        id: 'ferment-first',
        label: 'Add yeast to oak barrels as the very first winemaking step',
        isCorrect: false,
        feedback:
          'Yeast needs grape juice from ripe fruit, and oak barrels are used later for maturation. Start in the vineyard by growing Shiraz in a moderate to warm climate.',
      },
    ],
    wsetTakeaway:
      'In WSET Level 1, Shiraz thrives in moderate to warm climates (such as Northern Rhône, Barossa Valley, and parts of South Africa), producing full-bodied red wines with blackberry, black plum, and black pepper notes.',
    telemetryAfter: {
      climateAndGrape: 'Shiraz · Moderate–Warm',
      alcoholPercent: '0.0% ABV',
      tanninAndColour: 'Developing in Skins',
      maturationVessel: 'Pending',
    },
  },
  {
    stepNumber: 2,
    id: 'harvesting',
    name: 'Harvesting in September',
    shortName: 'Harvesting',
    category: 'Vineyard Harvest',
    imageUrl: '/src/assets/images/shiraz_vineyard_growing_1795660920433.jpg',
    imageAlt: 'Ripe purple Shiraz clusters ready for September harvest on the vine',
    imageCaption: 'Autumn harvest in September captures balanced sugar, acidity, and ripe skins.',
    question: 'Your Shiraz vines have flowered and ripened in a moderate to warm climate. What should you do next?',
    contextPrompt:
      'Timing the harvest in the Northern Hemisphere determines sugar levels, acidity, and skin ripeness.',
    options: [
      {
        id: 'harvest-september',
        label: 'Harvest the ripe Shiraz grapes in September',
        isCorrect: true,
        feedback:
          'Correct. In Northern Hemisphere regions, grapes ripen through summer and are harvested in autumn—typically September—when sugars, acidity, and skin tannins reach balance.',
      },
      {
        id: 'harvest-march',
        label: 'Harvest unripe green berries in March during spring budburst',
        isCorrect: false,
        feedback:
          'In spring, vines are only beginning to grow shoots and flower. Harvesting in March (Northern Hemisphere) would yield no ripe fruit.',
      },
      {
        id: 'press-vineyard',
        label: 'Drain and press the wine before picking any grapes',
        isCorrect: false,
        feedback:
          'Draining and pressing separate fermented wine from grape skins later in the winery. First, the ripe Shiraz bunches must be harvested in September.',
      },
      {
        id: 'bottle-bunches',
        label: 'Seal whole uncrushed grape bunches directly into bottles',
        isCorrect: false,
        feedback:
          'Bottling is the very last step after fermentation and maturation. You must harvest the grapes in September first.',
      },
    ],
    wsetTakeaway:
      'As grapes ripen toward September, water and sugar levels rise while acid levels fall, giving winemakers concentrated black fruit flavours for Shiraz.',
    telemetryAfter: {
      climateAndGrape: 'Shiraz · Sept Harvest',
      alcoholPercent: '0.0% ABV',
      tanninAndColour: 'Ripe Skins Harvested',
      maturationVessel: 'Pending',
    },
  },
  {
    stepNumber: 3,
    id: 'crushing',
    name: 'Crushing',
    shortName: 'Crushing',
    category: 'Winery Preparation',
    imageUrl: '/src/assets/images/shiraz_crushing_fermentation_1795660920823.jpg',
    imageAlt: 'Crushed dark red Shiraz grapes and skins inside a stainless steel winery vat',
    imageCaption: 'Gentle crushing splits the black grape skins to release juice while keeping skins in contact.',
    question: 'The ripe Shiraz grapes have arrived at the winery in September. What is the next step?',
    contextPrompt:
      'Prepare the harvested black grapes so yeast can access the sugary juice and extract colour from the skins.',
    options: [
      {
        id: 'crushing-step',
        label: 'Crushing: Gently break the grape skins to release the juice',
        isCorrect: true,
        feedback:
          'Correct. Crushing breaks the Shiraz skins and releases the sweet grape juice. Unlike white winemaking, the black skins stay together with the juice.',
      },
      {
        id: 'pressing-now',
        label: 'Pressing: Immediately squeeze and discard all skins before fermentation',
        isCorrect: false,
        feedback:
          'If you discard the skins before fermentation, you will not extract the deep ruby colour and tannins needed for red Shiraz wine.',
      },
      {
        id: 'maturation-now',
        label: 'Maturation: Age whole uncrushed berries in oak barrels for a year',
        isCorrect: false,
        feedback:
          'Oak maturation happens only after alcoholic fermentation is complete. The freshly picked grapes must be crushed first.',
      },
      {
        id: 'draining-now',
        label: 'Draining: Drain finished wine out of the vat',
        isCorrect: false,
        feedback:
          'There is no wine to drain yet! First you must crush the grapes to release the juice, and then ferment it.',
      },
    ],
    wsetTakeaway:
      'Grape juice inside black grapes is actually clear. Keeping the crushed Shiraz skins with the juice is essential for red wine colour and tannin.',
    telemetryAfter: {
      climateAndGrape: 'Shiraz · Crushed Must',
      alcoholPercent: '0.0% ABV',
      tanninAndColour: 'Juice & Skins Mixed',
      maturationVessel: 'Pending',
    },
  },
  {
    stepNumber: 4,
    id: 'fermentation',
    name: 'Fermentation',
    shortName: 'Fermentation',
    category: 'Alcoholic Conversion',
    imageUrl: '/src/assets/images/shiraz_crushing_fermentation_1795660920823.jpg',
    imageAlt: 'Winemaker managing the cap of dark Shiraz grape skins during fermentation',
    imageCaption: 'Yeast converts sugar into alcohol and CO2 while colour and tannins extract from the skins.',
    question: 'Now that the Shiraz grapes are crushed into juice and skins, what happens next?',
    contextPrompt:
      'Convert the grape sugars into alcohol while extracting deep colour, flavour, and tannin from the Shiraz skins.',
    options: [
      {
        id: 'fermentation-step',
        label: 'Fermentation: Add yeast to ferment juice and skins together',
        isCorrect: true,
        feedback:
          'Correct. Yeast eats the grape sugar, creating alcohol and carbon dioxide. Fermenting on the skins extracts Shiraz’s deep ruby colour and firm tannins.',
      },
      {
        id: 'bottling-now',
        label: 'Bottling: Pour the sweet crushed juice into glass bottles right away',
        isCorrect: false,
        feedback:
          'Right now the vat holds unfermented sweet grape juice and skins—not wine. Fermentation with yeast must happen before draining, maturing, or bottling.',
      },
      {
        id: 'draining-before-ferment',
        label: 'Draining: Separate the unfermented juice from the skins immediately',
        isCorrect: false,
        feedback:
          'If you drain the juice off the skins before fermentation, colour and tannin will not extract properly. Red wine ferments on its skins.',
      },
      {
        id: 'oak-before-ferment',
        label: 'Maturation: Store unfermented must in stainless steel to keep it sweet',
        isCorrect: false,
        feedback:
          'Maturation occurs after alcoholic fermentation. First, yeast must ferment the sugars into alcohol.',
      },
    ],
    wsetTakeaway:
      'Sugar + Yeast → Alcohol + Carbon Dioxide. During red fermentation, skins float to the top as a cap and are mixed back into the wine to extract colour and tannin.',
    telemetryAfter: {
      climateAndGrape: 'Shiraz · Fermented Dry',
      alcoholPercent: '14.0% ABV',
      tanninAndColour: 'Deep Ruby · Extracted',
      maturationVessel: 'Pending',
    },
  },
  {
    stepNumber: 5,
    id: 'draining',
    name: 'Draining',
    shortName: 'Draining',
    category: 'Free-Run Separation',
    imageUrl: '/src/assets/images/shiraz_crushing_fermentation_1795660920823.jpg',
    imageAlt: 'Newly fermented red Shiraz wine ready to be drained off the grape skins',
    imageCaption: 'Free-run Shiraz wine is drained cleanly away from the solid cap of grape skins.',
    question: 'Alcoholic fermentation is complete—your vat holds dry Shiraz wine and wet grape skins. What is the next step?',
    contextPrompt:
      'Begin separating the newly fermented red wine from the solid mass of spent Shiraz skins.',
    options: [
      {
        id: 'draining-step',
        label: 'Draining: Drain the free-run red wine off the skins',
        isCorrect: true,
        feedback:
          'Correct. Draining lets the clear, aromatic free-run Shiraz wine flow gently out of the fermentation tank, leaving the wet grape skins behind.',
      },
      {
        id: 'crushing-again',
        label: 'Crushing: Run the fermented wine back through the grape crusher',
        isCorrect: false,
        feedback:
          'Crushing happens before fermentation to break fresh grape skins. Now that fermentation is over, you need to separate the wine from the skins.',
      },
      {
        id: 'bottling-skins',
        label: 'Bottling: Bottle the unfiltered wine directly with the grape skins inside',
        isCorrect: false,
        feedback:
          'Spent grape skins must be separated before maturation and bottling. Start by draining off the free-run wine.',
      },
      {
        id: 'harvest-again',
        label: 'Harvesting: Pick a second September crop to mix into the fermented vat',
        isCorrect: false,
        feedback:
          'Harvest already happened before crushing. Your next step is draining the fermented free-run wine off the skins.',
      },
    ],
    wsetTakeaway:
      'In WSET Level 1 red winemaking, Draining always comes immediately after Fermentation and before Pressing, recovering the highest-quality free-run wine.',
    telemetryAfter: {
      climateAndGrape: 'Shiraz · Free-Run Wine',
      alcoholPercent: '14.0% ABV',
      tanninAndColour: 'Deep Ruby · Medium–High',
      maturationVessel: 'Pending',
    },
  },
  {
    stepNumber: 6,
    id: 'pressing',
    name: 'Pressing',
    shortName: 'Pressing',
    category: 'Press Wine Recovery',
    imageUrl: '/src/assets/images/shiraz_oak_maturation_1795660920886.jpg',
    imageAlt: 'Cellar equipment ready to press remaining wine from fermented skins before maturation',
    imageCaption: 'Pressing extracts remaining deeply coloured, tannic wine from the drained grape skins.',
    question: 'The free-run Shiraz has been drained off, leaving wine-soaked skins in the vat. What should you do next?',
    contextPrompt:
      'Recover the remaining wine trapped inside the fermented Shiraz skins before moving to storage.',
    options: [
      {
        id: 'pressing-step',
        label: 'Pressing: Press the wet grape skins to extract the remaining wine',
        isCorrect: true,
        feedback:
          'Correct. Pressing squeezes the remaining wine out of the fermented skins. This press wine is deeper in colour and higher in tannin, and can be blended back as desired.',
      },
      {
        id: 'bottling-immediately',
        label: 'Bottling: Bottle the free-run wine immediately and throw away the skins',
        isCorrect: false,
        feedback:
          'Skipping pressing wastes valuable deeply coloured, structured wine still held in the skins—and you still have Maturation before Bottling.',
      },
      {
        id: 'ferment-skins',
        label: 'Fermentation: Add more sugar and yeast to re-ferment the dry skins',
        isCorrect: false,
        feedback:
          'Fermentation is already finished. The next step after draining is pressing the wet skins to recover the press wine.',
      },
      {
        id: 'grow-skins',
        label: 'Growing: Spread the skins back in the vineyard before maturing',
        isCorrect: false,
        feedback:
          'In the winery sequence, Pressing follows Draining so all usable wine is collected before maturation.',
      },
    ],
    wsetTakeaway:
      'Notice the difference between white and red winemaking: white grapes are pressed BEFORE fermentation, whereas red grapes like Shiraz are drained and pressed AFTER fermentation.',
    telemetryAfter: {
      climateAndGrape: 'Shiraz · Blended Wine',
      alcoholPercent: '14.0% ABV',
      tanninAndColour: 'Deep Ruby · High Tannin',
      maturationVessel: 'Ready for Choice',
    },
  },
  {
    stepNumber: 7,
    id: 'maturation',
    name: 'Maturation (Stainless Steel or Oak Barrels)',
    shortName: 'Maturation',
    category: 'Cellar Style Choice',
    imageUrl: '/src/assets/images/shiraz_oak_maturation_1795660920886.jpg',
    imageAlt: 'French oak barrels alongside brushed stainless steel tanks in a quiet stone cellar',
    imageCaption: 'Choose between stainless steel for pure fruit and spice, or oak barrels for vanilla and softer tannins.',
    question: 'Your Shiraz wine has been drained and pressed. What is the next stage before bottling?',
    contextPrompt:
      'Identify the next step in the cellar, then choose whether to mature your Shiraz in stainless steel or oak barrels.',
    options: [
      {
        id: 'maturation-step',
        label: 'Maturation: Store and mature the wine in stainless steel or oak barrels',
        isCorrect: true,
        feedback:
          'Correct. Maturation lets the Shiraz settle and develop. Choose your preferred vessel below—Stainless Steel or Oak Barrels—to shape the final style.',
      },
      {
        id: 'crushing-step-7',
        label: 'Crushing: Re-crush the pressed wine to increase alcohol',
        isCorrect: false,
        feedback:
          'Crushing only applies to whole grapes at the start of winemaking. After pressing, the wine moves into Maturation.',
      },
      {
        id: 'harvest-step-7',
        label: 'Harvesting: Wait until next September before storing the wine',
        isCorrect: false,
        feedback:
          'The wine is already made and needs Maturation in stainless steel or oak barrels now.',
      },
      {
        id: 'drain-again-7',
        label: 'Draining: Drain the pressed wine a second time to add oak flavours',
        isCorrect: false,
        feedback:
          'Draining separates wine from skins and cannot add oak flavours. Maturation in oak barrels or stainless steel comes next.',
      },
    ],
    wsetTakeaway:
      'Inert vessels like stainless steel preserve pure grape flavours (blackberry, black pepper), while oak barrels add flavours of vanilla, toast, clove, and cedar while softening tannins.',
    telemetryAfter: {
      climateAndGrape: 'Shiraz · Cellar Matured',
      alcoholPercent: '14.0% ABV',
      tanninAndColour: 'Deep Ruby · Integrated',
      maturationVessel: 'Selected by Winemaker',
    },
  },
  {
    stepNumber: 8,
    id: 'bottling',
    name: 'Bottling',
    shortName: 'Bottling',
    category: 'Final Release',
    imageUrl: '/src/assets/images/shiraz_bottling_glass_1795660921644.jpg',
    imageAlt: 'Dark wine bottle and crystal tasting glass filled with deep ruby Shiraz wine',
    imageCaption: 'Bottling seals your finished Shiraz wine for enjoyment.',
    question: 'Your Shiraz has completed maturation and is balanced and ready. What is the final step?',
    contextPrompt:
      'Complete the winemaking journey by sealing your finished Shiraz for WSET Level 1 tasting evaluation.',
    options: [
      {
        id: 'bottling-step',
        label: 'Bottling: Clarify and bottle the finished Shiraz wine',
        isCorrect: true,
        feedback:
          'Correct. Bottling is the final step of winemaking—sealing in your Shiraz’s deep ruby colour, ripe black fruit flavours, and chosen maturation style.',
      },
      {
        id: 'pressing-end',
        label: 'Pressing: Squeeze the matured wine through a grape press again',
        isCorrect: false,
        feedback:
          'There are no grape skins left after maturation. The final step is Bottling.',
      },
      {
        id: 'ferment-end',
        label: 'Fermentation: Add fresh yeast to restart alcoholic fermentation',
        isCorrect: false,
        feedback:
          'Dry Shiraz is already fermented. Now that maturation is finished, the final step is Bottling.',
      },
      {
        id: 'crushing-end',
        label: 'Crushing: Crush the matured wine before pouring into barrels',
        isCorrect: false,
        feedback:
          'Crushing happens at the start of winemaking on whole grapes. Bottling is the final step.',
      },
    ],
    wsetTakeaway:
      'Once bottled, most commercial Shiraz is ready to drink, though high-tannin, oak-matured styles can also develop further complexity in the bottle.',
    telemetryAfter: {
      climateAndGrape: 'Shiraz · Finished Wine',
      alcoholPercent: '14.0% ABV',
      tanninAndColour: 'Deep Ruby · Bottled',
      maturationVessel: 'Bottled & Sealed',
    },
  },
];

export interface MaturationOptionDetail {
  id: MaturationChoice;
  title: string;
  subtitle: string;
  vesselSummary: string;
  tastingImpact: string[];
  wsetProfile: {
    styleName: string;
    appearance: string;
    sweetness: string;
    acidity: string;
    tannin: string;
    body: string;
    primaryFlavours: string;
    oakFlavours: string;
    summaryNote: string;
    foodPairing: string;
  };
}

export const MATURATION_OPTIONS: Record<MaturationChoice, MaturationOptionDetail> = {
  stainless: {
    id: 'stainless',
    title: 'Stainless Steel Tanks',
    subtitle: 'Inert · Unoaked · Fruit-Forward',
    vesselSummary:
      'Airtight stainless steel prevents oxygen contact and imparts zero wood flavours, keeping primary fruit aromas crisp and vibrant.',
    tastingImpact: [
      'Pure blackberry, black plum, and black cherry fruit',
      'Distinctive cracked black pepper spice',
      'No vanilla, toast, or cedar oak notes',
      'Firmer, fresher tannin profile',
    ],
    wsetProfile: {
      styleName: 'Unoaked Shiraz (Stainless Steel Matured)',
      appearance: 'Deep ruby / purple',
      sweetness: 'Dry',
      acidity: 'Medium',
      tannin: 'High (fresh & grippy)',
      body: 'Full-bodied',
      primaryFlavours: 'Blackberry, black plum, black cherry, black pepper',
      oakFlavours: 'None (pure varietal expression)',
      summaryNote:
        'Because this Shiraz matured in inert stainless steel, it showcases vibrant, lifted black fruit and classic black pepper spice without any oak masking the grape character.',
      foodPairing: 'Chargrilled lamb chops, black pepper beef stir-fry, or roasted aubergine with herbs.',
    },
  },
  oak: {
    id: 'oak',
    title: 'Oak Barrels',
    subtitle: 'Oxygen-Permeable · Complex · Structured',
    vesselSummary:
      'Small oak barrels allow gentle oxygen ingress to soften tannins while extracting aromatic compounds from toasted wood staves.',
    tastingImpact: [
      'Ripe blackberry and black plum fruit core',
      'Adds vanilla, toast, clove, and cedar notes',
      'Softens and rounds firm Shiraz tannins',
      'Extra spice and velvety mouthfeel',
    ],
    wsetProfile: {
      styleName: 'Oak-Matured Shiraz',
      appearance: 'Deep ruby',
      sweetness: 'Dry',
      acidity: 'Medium',
      tannin: 'High (softened & rounded by oak)',
      body: 'Full-bodied',
      primaryFlavours: 'Blackberry, black plum, black pepper',
      oakFlavours: 'Vanilla, toast, clove, cedar, smoke',
      summaryNote:
        'Maturing in oak barrels softened this Shiraz’s naturally high tannins and layered warm vanilla, toast, and clove aromas over its ripe black fruit core.',
      foodPairing: 'Slow-braised beef short ribs, smoky BBQ brisket, or aged hard cheeses.',
    },
  },
};
