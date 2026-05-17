import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useVideoPlayer } from '@/lib/video';
import { Scene1 } from './video_scenes/Scene1';
import { Scene2 } from './video_scenes/Scene2';
import { Scene3 } from './video_scenes/Scene3';
import { Scene4 } from './video_scenes/Scene4';
import { Scene5 } from './video_scenes/Scene5';

export const SCENE_DURATIONS: Record<string, number> = { open: 3000, join: 3500, collab: 4000, complete: 3500, close: 3500 };

const SCENE_COMPONENTS: Record<string, React.ComponentType> = {
  open: Scene1,
  join: Scene2,
  collab: Scene3,
  complete: Scene4,
  close: Scene5,
};

const avatarPos = [
  [
    { x: '50vw', y: '110vh', scale: 0, opacity: 0 },
    { x: '50vw', y: '110vh', scale: 0, opacity: 0 },
    { x: '50vw', y: '110vh', scale: 0, opacity: 0 },
  ],
  [
    { x: '35vw', y: '40vh', scale: 1, opacity: 1 },
    { x: '65vw', y: '30vh', scale: 1, opacity: 1 },
    { x: '55vw', y: '60vh', scale: 1, opacity: 1 },
  ],
  [
    { x: '30vw', y: '50vh', scale: 1.2, opacity: 1 },
    { x: '60vw', y: '25vh', scale: 0.9, opacity: 1 },
    { x: '70vw', y: '65vh', scale: 1.1, opacity: 1 },
  ],
  [
    { x: '40vw', y: '45vh', scale: 1, opacity: 1 },
    { x: '60vw', y: '45vh', scale: 1, opacity: 1 },
    { x: '50vw', y: '65vh', scale: 1, opacity: 1 },
  ],
  [
    { x: '10vw', y: '20vh', scale: 0, opacity: 0 },
    { x: '90vw', y: '20vh', scale: 0, opacity: 0 },
    { x: '50vw', y: '90vh', scale: 0, opacity: 0 },
  ],
];

const avatarColors = ['bg-primary', 'bg-secondary', 'bg-accent'];

export default function VideoTemplate({
  durations = SCENE_DURATIONS,
  loop = true,
  onSceneChange,
}: {
  durations?: Record<string, number>;
  loop?: boolean;
  onSceneChange?: (sceneKey: string) => void;
} = {}) {
  const { currentScene, currentSceneKey } = useVideoPlayer({ durations, loop });

  useEffect(() => {
    onSceneChange?.(currentSceneKey);
  }, [currentSceneKey, onSceneChange]);

  const baseSceneKey = currentSceneKey.replace(/_r[12]$/, '') as keyof typeof SCENE_DURATIONS;
  const sceneIndex = Object.keys(SCENE_DURATIONS).indexOf(baseSceneKey);
  const SceneComponent = SCENE_COMPONENTS[baseSceneKey];

  return (
    <div className="relative w-full h-screen overflow-hidden bg-bg-light">
      {/* Persistent background layers */}
      <div className="absolute inset-0 z-0">
        <motion.div className="absolute w-[60vw] h-[60vw] rounded-full opacity-20 blur-[100px]"
          style={{ background: 'radial-gradient(circle, var(--color-primary), transparent)' }}
          animate={{ x: ['-20%', '40%', '0%'], y: ['0%', '30%', '-10%'], scale: [1, 1.2, 0.9] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.div className="absolute w-[50vw] h-[50vw] rounded-full opacity-15 blur-[80px] right-0 bottom-0"
          style={{ background: 'radial-gradient(circle, var(--color-accent), transparent)' }}
          animate={{ x: ['10%', '-30%', '5%'], y: ['-10%', '-40%', '-15%'] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }} />
      </div>

      {/* Persistent Avatars Layer */}
      {avatarPos[sceneIndex] && avatarPos[sceneIndex].map((pos, i) => (
        <motion.div
          key={`avatar-${i}`}
          className={`absolute w-[4vw] h-[4vw] rounded-full border-4 border-white shadow-xl z-20 flex items-center justify-center text-white font-display font-bold text-[1.5vw] ${avatarColors[i]}`}
          initial={false}
          animate={{
            x: pos.x,
            y: pos.y,
            scale: pos.scale,
            opacity: pos.opacity,
          }}
          transition={{ duration: 1.2, type: 'spring', bounce: 0.3 }}
        >
          {['JD', 'AL', 'SM'][i]}
        </motion.div>
      ))}

      {/* Foreground Scenes */}
      <div className="absolute inset-0 z-10">
        <AnimatePresence mode="popLayout">
          {SceneComponent && <SceneComponent key={currentSceneKey} />}
        </AnimatePresence>
      </div>
    </div>
  );
}
