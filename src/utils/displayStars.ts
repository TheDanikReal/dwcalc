import { ExtractionSpeed, SkillSpeed, type Stars } from "./GameData"

export function displayStars(stars: Stars) {
    return "★".repeat(stars) + "☆".repeat(5 - stars)
}

export function getMachineUnits(
    /** is tech savvy card equipped */
    techSavvy: boolean,
    applyMachineUnits?: (base: number) => number
) {
    const base = 45 - 5 * Number(techSavvy)
    return applyMachineUnits?.(base) ?? base
}

export function calculateMachineCompletionTime(
    /** extraction stars of a character */
    extractionStars: Stars,
    /** skill check stars of a character */
    skillCheckStars: Stars,
    /** 60% chance of success in skill check */
    skillCheckSuccessChance: number = 0.6,
    /** skill check appear chance, by default 25% */
    skillCheckAppearChance: number = 0.25,
    /** machine units, by default 45 without extraction cards and other stuff */
    machineUnits: number = 45,
    /** cooldown before chances start executing every second */
    machineCooldown: number = 3,
) {
    const passiveCompletionRate = ExtractionSpeed[extractionStars]
    const skillCompletionRate = SkillSpeed[skillCheckStars]

    /** for machine cooldown 3 seconds and skill check appear chance 25% it
     *  results on 7 seconds
     */
    const averageTimeForSkillCheckToAppear = machineCooldown + 1 / skillCheckAppearChance

    /** average boost it gives, for 60% success chance and 2 completion rate
     *  it gives 1.2 units */
    const averageBoostInSkillCheck = skillCheckSuccessChance * skillCompletionRate

    /** for 1.2 / 7 it gives 0.17
     *  which is units per second, that the boost will give */
    const averageSkillCheckSpeed = averageBoostInSkillCheck / averageTimeForSkillCheckToAppear

    /** total skill check speed, for 1 passive speed and 0.17 boost per second
     *  it gives 1.17 units per second */
    const totalSkillCheckSpeed = passiveCompletionRate + averageSkillCheckSpeed

    const machineCompletionTime = machineUnits / totalSkillCheckSpeed
    return machineCompletionTime
}

/** calculate minimal distance between two strings, used in search */
export function calculateLevenshtein(a: string, b: string) {
    const matrix: number[][] = []
    for (let i = 0; i <= a.length; i++) matrix[i] = [i]
    for (let i = 0; i <= b.length; i++) matrix[0][i] = i

    /** go on all words and check them, i checks first word, j checks second word */
    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            /** check if symbol is the same, if it's same, return 0, otherwise return 1 */
            const cost = a[i - 1] === b[j - 1] ? 0 : 1
            matrix[i][j] = Math.min(
                matrix[i - 1][j] + 1, // symbol needs to be removed
                matrix[i][j - 1] + 1, // symbol needs to be placed
                matrix[i - 1][j - 1] + cost, // symbol needs to be replaced
            )

            /** some mathematician magic */
            if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
                matrix[i][j] = Math.min(matrix[i][j], matrix[i - 2][j - 2] + 1)
            }
        }
    }
    // actual distance is matrix[a.length][b.length], but i want to get minimal distance to prefix
    // so that eg peb would also result on getting pebble, so i use that
    return Math.min(...matrix[a.length]);
}

/** calculating tap run speed, which is speed when you click sprint
 *  then untap it, and it's basically to run always on this speed
*/
export function calculateTapRunSpeed(walkSpeed: number, runSpeed: number, isAstro: boolean) {
    const sprintUsage = 100 / 12
    const sprintRegen = isAstro ? 3.6 : 2.4
    // basically 0.2236 (not with astro), which is 22.36%
    const tapRunPercents = sprintRegen / (sprintRegen + sprintUsage)
    return walkSpeed + tapRunPercents * (runSpeed - walkSpeed)
}