export const clips = {
  clearflow: ["ClearFlow demo", "The real SwiftUI recording bar with a sample editor, synthetic waveform and sample text. This illustrates the interaction without running speech recognition."],
  knowledge: ["Knowledge workspace", "Search for deployment rollback, inspect a source passage and navigate a workspace of fictional engineering notes."],
  arm: ["Live wrist camera", "The real arm lifts a foam ball. The right panel shows the mask the student model sees. The filter loses the ball as the camera changes color."],
  teacher: ["Simulated pickup", "The teacher policy in MuJoCo receives the ball’s position directly. The orange ball rises as the simulated fingers close."],
  golf: ["Synthetic swing replay", "Rendered golf shots with detector overlays, a practice swing and a missed reading. The side view helps inspect the track."],
  checkers: ["Checkers hardware", "The physical gripper moves over a checkers board. This course prototype predates the current software. It is separate from the chess detector experiment."],
  mei: ["Scripted phone order", "A sample call becomes a kitchen ticket on the staff dashboard. The demo uses fictional customers and no live phone connection."],
} as const;
export type Clip = keyof typeof clips;
