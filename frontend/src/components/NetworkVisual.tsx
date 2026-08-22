import React, { useEffect, useRef } from 'react';
import { View, Animated, Easing } from 'react-native';
import Svg, { Line, Circle } from 'react-native-svg';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface NetworkVisualProps {
  size?: 'sm' | 'md' | 'lg';
}

const CENTER = { x: 100, y: 100 };
const CENTER_R = 14;
const SATELLITES = [
  { x: 100, y: 30,  r: 10 },
  { x: 40,  y: 65,  r: 9 },
  { x: 160, y: 65,  r: 9 },
  { x: 45,  y: 150, r: 10 },
  { x: 155, y: 150, r: 10 },
  { x: 100, y: 175, r: 9 },
];

function edgePoint(cx: number, cy: number, r: number, tx: number, ty: number) {
  const dx = tx - cx;
  const dy = ty - cy;
  const dist = Math.sqrt(dx * dx + dy * dy);
  return { x: cx + (dx / dist) * r, y: cy + (dy / dist) * r };
}

const Dot: React.FC<{ fromX: number; fromY: number; toX: number; toY: number; delay: number }> = ({
  fromX, fromY, toX, toY, delay,
}) => {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(anim, { toValue: 1, duration: 1800, easing: Easing.linear, useNativeDriver: false }),
        Animated.timing(anim, { toValue: 0, duration: 0, useNativeDriver: false }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, []);

  return (
    <AnimatedCircle
      r="2"
      fill="#ffffff"
      cx={anim.interpolate({ inputRange: [0, 1], outputRange: [fromX, toX] })}
      cy={anim.interpolate({ inputRange: [0, 1], outputRange: [fromY, toY] })}
      opacity={anim.interpolate({ inputRange: [0, 0.05, 0.5, 0.95, 1], outputRange: [0, 1, 1, 1, 0] })}
    />
  );
};

export const NetworkVisual: React.FC<NetworkVisualProps> = ({ size = 'md' }) => {
  const dim = { sm: { w: 220, h: 220 }, md: { w: 280, h: 280 }, lg: { w: 320, h: 320 } }[size];

  return (
    <View className="items-center justify-center my-4">
      <Svg width={dim.w} height={dim.h} viewBox="0 0 200 200">

        {/* Lignes */}
        {SATELLITES.map((s, i) => (
          <Line key={i} x1={CENTER.x} y1={CENTER.y} x2={s.x} y2={s.y} stroke="#3f3f46" strokeWidth="1.5" />
        ))}
        <Line x1="100" y1="30"  x2="40"  y2="65"  stroke="#27272a" strokeWidth="1" />
        <Line x1="100" y1="30"  x2="160" y2="65"  stroke="#27272a" strokeWidth="1" />
        <Line x1="45"  y1="150" x2="100" y2="175" stroke="#27272a" strokeWidth="1" />
        <Line x1="155" y1="150" x2="100" y2="175" stroke="#27272a" strokeWidth="1" />

        {/* Satellites */}
        {SATELLITES.map((s, i) => (
          <Circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#d946ef" />
        ))}

        {/* Centre – flat, pas de gradient */}
        <Circle cx={CENTER.x} cy={CENTER.y} r={CENTER_R} fill="#d946ef" stroke="#a1a1aa" strokeWidth="1.5" />

        {/* Points blancs : bord du centre → bord du satellite */}
        {SATELLITES.map((s, i) => {
          const from = edgePoint(CENTER.x, CENTER.y, CENTER_R, s.x, s.y);
          const to = edgePoint(s.x, s.y, s.r, CENTER.x, CENTER.y);
          return <Dot key={i} fromX={from.x} fromY={from.y} toX={to.x} toY={to.y} delay={i * 350} />;
        })}
      </Svg>
    </View>
  );
};
