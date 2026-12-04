import WrapYear from "./_year-data";

const year: number = 2026;

const flavourText = {
  intro: [`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis vel massa commodo, hendrerit magna et, gravida nunc. Fusce nec dui sapien. Ut iaculis pretium tempus. Morbi ac pulvinar orci, in sollicitudin lacus. Aenean lacus orci, aliquam vitae vestibulum sed, semper feugiat erat. Donec eu felis eu sem euismod auctor vel eget mi. Interdum et malesuada fames ac ante ipsum primis in faucibus. Suspendisse egestas efficitur dolor sit amet gravida.
`],
  top10sys: [`Pellentesque luctus eros nec ex varius, nec ornare turpis consequat. In mattis commodo tortor, ut pretium nulla pellentesque eu. Morbi a efficitur eros. Phasellus eget odio ac nunc egestas auctor et quis libero. Cras et ante tristique, pulvinar magna vel, mollis ante. Sed rhoncus egestas ultricies. Vivamus pulvinar eu ante sit amet interdum. Pellentesque ornare maximus mi nec egestas. Donec sollicitudin facilisis lorem, id laoreet metus viverra sed. Sed tortor metus, dictum eu elit sit amet, faucibus dapibus nisl.
`],
  top10hof: [`Aliquam imperdiet felis elit, sed posuere odio vehicula iaculis. Quisque vel augue viverra urna lobortis posuere. Nam suscipit tortor turpis, accumsan posuere tortor porta non. Sed eget egestas sapien. Fusce consectetur odio rhoncus dui vestibulum fermentum. Donec a posuere massa. Aliquam pulvinar, lacus vitae commodo bibendum, justo odio vestibulum massa, a tempus nisl lorem non dui. Donec leo lectus, egestas id dolor vitae, sodales feugiat orci. Nunc pellentesque lectus eget erat condimentum consectetur vel convallis risus. Duis dignissim viverra lacus sed ultrices.
`],
  busysys: [`Praesent eget sem non mi cursus consequat. Suspendisse malesuada elit quis ullamcorper aliquet. Integer elit orci, viverra eget mollis eget, venenatis ut massa. Nullam non metus dolor. Integer lorem libero, vestibulum in lacus at, lacinia suscipit erat. Aenean ac mi arcu. Suspendisse nec augue ligula. Etiam a aliquam nisl.
`],
  busyhof: [`Morbi malesuada dolor nec arcu faucibus, ut rutrum justo pharetra. Nunc sodales eros id neque volutpat tristique id a ipsum. Praesent at odio dictum nulla molestie malesuada. Aliquam scelerisque est et mauris elementum, vel scelerisque lorem facilisis. Maecenas lobortis molestie mi, eget aliquam nisi eleifend eu. Aenean quis mi eu neque commodo malesuada non eu est. Etiam a turpis nisi. Nullam ipsum tellus, lacinia vitae elit in, sodales finibus orci. Sed in rutrum nisl, ac vulputate quam.
`],
}

const guessTheVPData = [['142170955630772225', 37],
  ['576442964163690527', 16],
  ['80738520422944768', 77],
  ['770718209913389096', 11],
  ['609843077233901599', 32],
  ['764427456856981544', 15],
  ['349272662901522444', 15],
  ['173567676772384768', 1],
  ['727947925535195137', 2],
  ['128245457141891072', 2],
  ['66196453084626944', 1],
  ['415478928833118260', 1],
  ['188691759470084097', 1],
  ['489832819040845824', 21],
  ['1056582870958870619', 9],
  ['267828878934802453', 1],
  ['163919378285461504', 4],
  ['660089475678076998', 1],
  ['446743605529280522', 3],
  ['287893831976747009', 9]
];

const Home = () => {
  return WrapYear(year, flavourText, guessTheVPData);
};

export default Home;
