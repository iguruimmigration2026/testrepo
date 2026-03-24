import { registerRoot } from 'remotion';
import { Composition } from 'remotion';
import { RajdeepAIDashboard } from './RajdeepAIDashboard';

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="RajdeepAIDashboard"
        component={RajdeepAIDashboard}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};

registerRoot(RemotionRoot);
