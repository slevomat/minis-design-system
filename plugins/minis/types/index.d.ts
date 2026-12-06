// State contract of the minis plugin's hooks module (the design coach, plan 035).

/** `<file path or figma:<fileKey>>#<rule id>`: what the coach already said this session. */
export type MinisCoachSaid = string[];

declare module 'claude-code' {
  interface PluginState {
    minis: {
      coachSaid: Shaped<MinisCoachSaid>;
    };
  }
}
