import type { Dispatch } from "react";
import type { TourAction, TourState } from "../story";

export interface SceneProps {
  state: TourState;
  dispatch: Dispatch<TourAction>;
  /** True while this screen is the one in view. */
  active: boolean;
  /** Scrolls the page on to the next step. */
  onNext: () => void;
}
