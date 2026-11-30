import React from "react";
import { Composition } from "remotion";
import { SmithWessonVideo } from "./videos/smith-wesson/Video";
import CH from "./videos/smith-wesson/chapters.json";
const DUR = (CH as unknown as { duration: number }).duration;
export const Root: React.FC = () => (
  <Composition id="SmithWesson" component={SmithWessonVideo} width={1080} height={1920}
    fps={30} durationInFrames={Math.ceil(DUR * 30)} />
);
