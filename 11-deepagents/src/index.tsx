import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {AgentSkillsPlayful} from './AgentSkillsPlayful';

const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="AgentSkillsPlayful"
      component={AgentSkillsPlayful}
      durationInFrames={200}
      fps={30}
      width={1080}
      height={1080}
    />
  );
};

registerRoot(RemotionRoot);
