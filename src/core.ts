// Cooking Class Planner core: stations, rotations and class timing.
export interface ClassInput {
  students: number; stations: number; class_min: number; dishes: number;
  instructors: number; skill: string;
}
export interface ClassResult {
  skill: string; students: number; students_per_station: number; groups: number;
  demo_min: number; hands_on_min: number; tasting_min: number;
  rotation_min: number; portions_to_plate: number;
  students_per_instructor: number; warnings: string[];
}

export function demoInput(): ClassInput {
  return { students: 18, stations: 6, class_min: 150, dishes: 3,
           instructors: 2, skill: "beginner" };
}

const round1 = (v: number): number => Math.round(v * 10) / 10;

export function planClass(input: ClassInput): ClassResult {
  if (!["beginner", "intermediate", "advanced"].includes(input.skill))
    throw new Error("skill must be beginner|intermediate|advanced");
  const ints: [keyof ClassInput, number, number][] = [
    ["students", 1, 500], ["stations", 1, 100], ["dishes", 1, 12], ["instructors", 1, 50]];
  for (const [k, lo, hi] of ints) {
    const v = input[k] as number;
    if (!Number.isInteger(v) || v < lo || v > hi)
      throw new Error(k + " must be an integer in [" + lo + ", " + hi + "]");
  }
  if (!(input.class_min >= 30) || input.class_min > 720)
    throw new Error("class_min must be in [30, 720]");
  const perStation = round1(input.students / input.stations);
  const demo = Math.round(input.class_min * 0.15);
  const tasting = Math.round(input.class_min * 0.10);
  const handsOn = input.class_min - demo - tasting;
  const rotation = round1(handsOn / input.dishes);
  const perInstructor = round1(input.students / input.instructors);
  const warnings: string[] = [];
  if (perStation > 4) warnings.push("crowded_stations");
  if (rotation < 25) warnings.push("tight_rotation");
  if (perInstructor > 12) warnings.push("instructor_load");
  if (input.dishes > 4) warnings.push("many_dishes");
  if (input.skill === "beginner") warnings.push("beginner_pace");
  return {
    skill: input.skill, students: input.students,
    students_per_station: perStation,
    groups: Math.min(input.stations, input.students),
    demo_min: demo, hands_on_min: handsOn, tasting_min: tasting,
    rotation_min: rotation, portions_to_plate: input.students * input.dishes,
    students_per_instructor: perInstructor, warnings,
  };
}
