import WrapYear from "./_year-data";

const year: number = 2026;

const flavourText = {
  intro: [`Another year done, and another batch of incredible screenshots captured by our talented community members acting as a true snapshot of what was hot in 2026. As always we hope that members and passing visitors alike will enjoy our yearly roundup of what our fantastic community were up to this year, and for the statistics obsessives, there’s a hearty chunk of numbers to paw through as we take a trip back through the highs and lows of 2026.
`],
  top10sys: [`If you’ve seen a year in FRAMED before, it should come as no surprise that everyone’s favorite dystopian photo booth Cyberpunk 2077 once again claims the top spot in our Share Your Shot category, marking the 4th year in a row to pull ahead from the rest. Shockingly though, Cyberpunk 2077’s chokehold on the top spot appears to have slipped this year, with only half of the shots compared with previous years, leaving plenty of room for new entries to etch out a spot of their own. Resident Evil’s latest entry Requiem, along with fan favorite Forza Horizon 6 and Dress-Em-Up Infinity Nikki all clawing they way up the ladder to dethrone the big dog this year.
`],
  top10hof: [`If Share Your Shot is the proving grounds, then the Hall Of FRAMED is where screenshots go to bask in the glory of praise from our discerning members, and in a shocking twist the juggernaut that is Cyberpunk 2077 has been dethroned after claiming 3 consecutive years in the top spot, beaten back by none of than Hideo Kojima’s baby delivery service Death Stranding 2. We also see some newer games popping up in the top 10 this year including the psychedelic Control Resonant and 007 First Light.
`],
  busysys: [`While everyone was mourning the delay of GTA6, slated for release on this same day, they clearly channeled their grief into the creative arts as we saw a wide spread of titles pop up all on the same day including creature comforts like Kingdom Come 2, Forza Horizons 6 and HITMAN as well as some more niche games like Directive 8020 and perhaps most surprisingly of all The Matrix Awakens.
`],
  busyhof: [`Our community entered 2026 with a fervor marking January as the day the most shots broke into the Hall of FRAMED. We’ve got the mind-melting Control leading the charge on the day, with Naughty Dog's grief-simulator The Last of Us 2 coming runner up in the race. January 5th wasn’t a particularly eventful day in the gaming sphere but it’s clear that our creative community was hard at work letting their creative juices flow.
`],
}

const guessTheVPData = [['287893831976747009', 416],
  ['576442964163690527', 22],
  ['80738520422944768', 215],
  ['142170955630772225', 45],
  ['609843077233901599', 49],
  ['489832819040845824', 362],
  ['446743605529280522', 20],
  ['349272662901522444', 2],
  ['1056582870958870619', 8],
  ['188691759470084097', 31],
  ['192300712049246208', 4],
  ['220206083136946176', 35],
  ['305036516269359104', 34],
  ['381155529814179840', 1],
  ['128245457141891072', 3],
  ['433917542906724352', 6],
  ['379860789340798976', 6],
  ['484375157687844884', 9],
  ['365583928003788800', 2],
  ['242345941317713920', 4],
  ['1112320150801223770', 4],
  ['415478928833118260', 1],
  ['960401306479128636', 3],
  ['360516634051346445', 15]
];

const Home = () => {
  return WrapYear(year, flavourText, guessTheVPData);
};

export default Home;
