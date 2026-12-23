import { type Meta, type StoryObj } from '@storybook/vue3-vite'
import SnakeGame from '@/components/SnakeGame/SnakeGame.vue'
import { Direction, FoodType, Phase } from '@/src/SnakeGame/snakeGame'
import { ThemeId } from '@/src/Appearance/Theme'
import { Viewport } from '@/config/Viewport'

const game = {
  active: true,
  snake: [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
    { x: 7, y: 10 },
    { x: 6, y: 10 },
  ],
  food: [
    { x: 14, y: 10, type: FoodType.Tomato },
    { x: 3, y: 3, type: FoodType.Apple },
    { x: 16, y: 4, type: FoodType.Lemon },
    { x: 4, y: 16, type: FoodType.Tomato },
    { x: 17, y: 17, type: FoodType.Apple },
  ],
  highScore: 151120,
}

const meta = {
  title: 'SnakeGame',
  component: SnakeGame,
} satisfies Meta<typeof SnakeGame>

export default meta

type Story = StoryObj<typeof SnakeGame>

export const title: Story = {
  args: {
    direction: Direction.Right,
    phase: Phase.Title,
    ...game,
    score: 0,
  },
}

export const playing: Story = {
  args: {
    direction: Direction.Right,
    phase: Phase.Playing,
    ...game,
    comboFood: FoodType.Tomato,
    score: 3,
  },
}

export const playing_with_strawberry: Story = {
  args: {
    direction: Direction.Right,
    phase: Phase.Playing,
    ...game,
    food: [
      { x: 14, y: 10, type: FoodType.Tomato },
      { x: 3, y: 3, type: FoodType.Apple },
      { x: 16, y: 4, type: FoodType.Lemon },
      { x: 4, y: 16, type: FoodType.Tomato },
      { x: 10, y: 4, type: FoodType.Strawberry },
    ],
    score: 3,
  },
}

export const paused: Story = {
  args: {
    direction: Direction.Right,
    phase: Phase.Paused,
    ...game,
    score: 3,
  },
}

export const game_over: Story = {
  args: {
    direction: Direction.Right,
    phase: Phase.GameOver,
    ...game,
    score: 3,
  },
}

export const game_over_high_score: Story = {
  args: {
    direction: Direction.Right,
    phase: Phase.GameOver,
    ...game,
    score: 151120,
    highScore: 151120,
  },
}

export const playing_xs: Story = {
  ...playing,
  globals: {
    viewport: { value: Viewport.xs.name },
  },
}

export const playing_sm: Story = {
  ...playing,
  globals: {
    viewport: { value: Viewport.sm.name },
  },
}

export const playing_md: Story = {
  ...playing,
  globals: {
    viewport: { value: Viewport.md.name },
  },
}

export const playing_p1_phosphor: Story = {
  ...playing,
  globals: {
    theme: ThemeId.P1Phosphor,
  },
}

export const playing_with_strawberry_p1_phosphor: Story = {
  ...playing_with_strawberry,
  globals: {
    theme: ThemeId.P1Phosphor,
  },
}
