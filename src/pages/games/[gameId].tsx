import React from 'react';
import { useParams } from 'react-router-dom';
import { FlappyBird } from '@/games/FlappyBird';
import { Snake } from '@/games/Snake';
import { TypingTest } from '@/games/TypingTest';
import { SEO } from '@/components/SEO';

const GamePage: React.FC = () => {
  const { gameId } = useParams<{ gameId: string }>();

  const renderGame = () => {
    switch (gameId) {
      case 'flappy-bird':
        return <FlappyBird />;
      case 'snake':
        return <Snake />;
      case 'typing-test':
        return <TypingTest />;
      default:
        return (
          <div className="min-h-screen bg-background flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold mb-4">Game Not Found</h1>
              <p className="text-muted-foreground">The game you're looking for doesn't exist.</p>
            </div>
          </div>
        );
    }
  };

  const getGameTitle = () => {
    switch (gameId) {
      case 'flappy-bird':
        return 'Flappy Bird Clone';
      case 'snake':
        return 'Snake Game';
      case 'typing-test':
        return 'Typing Speed Test';
      default:
        return 'Game Not Found';
    }
  };

  return (
    <>
      <SEO 
        title={getGameTitle()}
        description={`Play ${getGameTitle()} - Interactive browser game built with HTML5 Canvas and modern web technologies.`}
        keywords={['browser game', 'HTML5 game', gameId?.replace('-', ' ') || '']}
      />
      {renderGame()}
    </>
  );
};

export default GamePage;