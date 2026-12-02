
const p1 = "ryvgrvvyoovvoyygyrvogorovroogoyoryyyrgvovrvoyovgovovorygvggooogrryvygrvggrgroyvvgvoyororooyroorroygvvrrryyyvgvvooyvvyvgrgogoorrvvgvyvooyvgrvovoygrryroovoogvrgyyogrryyyoovvoyyyyyvyovvooyvvoyggyoooryyryoyoyryygrovoovrooyrgogorovvrovgrvyoorvoyyovyoyroorrrvgvogyyoovoovgryrgoogovrgvoyvvoorvoovvrgyroogrovoyooyvrvgryorgyoogyvgrryggrggrvovovvroygovgyvororvgrgyroorvgvyrgvoorryroyoygovovygoorryyoooggoooyoygvgvrgooovoyovoryvrorrorgygyrgogyrgggyyooovvygoyogvvoogrgoorrovvovovggvroyrvgvvvooyvovrooyroorvyyyyoygoyooogyogvvoygyrvrrroyrvoooooryovvyryovoyvgvrroooyvvvgyrgoooyooogrrorvroyyvroyvogvyvyorovooyroyrogoooryryyrrogogrgorrgrovyoyovvvvygovovovvrogggvvovrogoyvvorooyyryvoyvvrgooyvvvygrvrggvrorogvvovoorvyyvoogrgoroorvoorgvyryorvgggvyyogogyooovgrvvoovyyrrryryyroovyryvryovrgrorvrvvogoovoryoyoyrvvoorgyogvvvgogyrrvgrrvoogyrgggorvoorovrvyovyroroyoygyoyroyovyyvogoyygryvorgroyyygryvryrgrygvggvggryyyoovvyovyyygyorvvyyyorvgrrvrvyrvooooryooooogogvyrgvvggyrogovorryvvoyoorrvryyyrooroooogrogryvvvgggr";

const waypointMap: Record<string, number> = {
  "r-r": 6,
  "r-o": 1,
  "r-y": 2,
  "r-g": 3,
  "r-b": 4,
  "r-v": 5,
  "o-o": 6,
  "o-y": 1,
  "o-g": 2,
  "o-b": 3,
  "o-v": 4,
  "o-r": 5,
  "y-y": 6,
  "y-g": 1,
  "y-b": 2,
  "y-v": 3,
  "y-r": 4,
  "y-o": 5,
  "g-g": 6,
  "g-b": 1,
  "g-v": 2,
  "g-r": 3,
  "g-o": 4,
  "g-y": 5, "b-b": 6, "b-v": 1, "b-r": 2, "b-o": 3, "b-y": 4, "b-g": 5, "v-v": 6, "v-r": 1, "v-o": 2, "v-y": 3, "v-g": 4, "v-b": 5

}

function total_distance_part1(program: string): number {

  let current = "r";
  let total = 0;

  for (const next of program) {
    total += getDistance(current, next);
    current = next;
  }

  return total;
}

function getDistance(curr: string, next: string): number {
  const key = `${curr}-${next}`;
  const distance = waypointMap[key];
  if (distance === undefined) {
    throw new Error("invalid key")
  }
  return distance;
}


function total_distance_part2(program: string): number {
  const pieces = program.split("");
  pieces.sort((a, b) => { return getDistance("r", b) - getDistance("r", a) });
  const newProgram = pieces.join("");
  return total_distance_part1(newProgram);
}


console.log("Part 1:", total_distance_part1(p1));
console.log("Part 2:", total_distance_part2(p1));
