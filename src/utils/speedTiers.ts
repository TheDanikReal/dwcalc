import type { TwistedDefinition } from "./twisteds";

export type SpeedTier = "purple" | "blue" | "orange" | "pink" | "red" | "white";

export const TierColors: Record<
    SpeedTier,
    { border: string; text: string }
> = {
    purple: { border: "#a855f7", text: "Outwalk (Panic)" },
    blue: { border: "#3b82f6", text: "Outwalk" },
    orange: { border: "#f97316", text: "Tap Run" },
    pink: { border: "#ec4899", text: "Outrun Only" },
    red: { border: "#ef4444", text: "Can't Run" },
    white: { border: "#ffffff", text: "Static" }
};

export function getSpeedTier(
    player: { walkSpeed: number; runSpeed: number; tapRunSpeed: number },
    twisted: TwistedDefinition,
): SpeedTier {
    const panicSpeed =
        twisted.panicSpeed ?? Number((twisted.runSpeed * 1.2).toFixed(1));
    const chaseSpeed = twisted.runSpeed;

    if (player.walkSpeed >= panicSpeed) return "purple";

    if (player.walkSpeed >= chaseSpeed) return "blue";

    if (player.tapRunSpeed >= chaseSpeed) return "orange";

    if (player.runSpeed >= chaseSpeed) return "pink";

    return "red";
}