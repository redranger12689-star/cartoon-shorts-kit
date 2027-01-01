import React from "react";
import {Composition} from "remotion";
import {SteamEngineSet} from "./SteamEngine";
import {FPS,FRAMES,WIDTH,HEIGHT} from "./layout";
export const Root:React.FC=()=> <Composition id="SteamEngineSet" component={SteamEngineSet} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT}/>;
