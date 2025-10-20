"use client";
import React from 'react';
import { SpriteAnimator } from 'react-sprite-animator';

const HeroSprite = ({ sprites = [], active = true, containerClass = 'flex' }) => {
  return (
    <div className={containerClass}>
      {sprites.map((sprite, index) => (
        <SpriteAnimator
          key={index}
          sprite={sprite.sprite}
          width={sprite.width}
          height={sprite.height}
          scale={sprite.scale || 1}
          shouldAnimate={active}
          direction={sprite.direction || 'horizontal'}
          frameCount={sprite.frameCount}
          fps={sprite.fps}
        />
      ))}
    </div>
  );
};

export default HeroSprite;
