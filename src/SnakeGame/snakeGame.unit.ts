import {
  boardSize,
  changeDirection,
  createGame,
  Direction,
  foodCount,
  FoodType,
  move,
  type SnakeGame,
} from '@/src/SnakeGame/snakeGame'

let game: SnakeGame

beforeEach(() => {
  // With this value no strawberry appears and the new food is a tomato.
  vi.spyOn(Math, 'random').mockReturnValue(0.5)
  game = {
    snake: [
      { x: 10, y: 10 },
      { x: 9, y: 10 },
      { x: 8, y: 10 },
    ],
    food: [
      { x: 0, y: 0, type: FoodType.Lemon },
      { x: 1, y: 0, type: FoodType.Lemon },
      { x: 2, y: 0, type: FoodType.Lemon },
      { x: 3, y: 0, type: FoodType.Lemon },
      { x: 4, y: 0, type: FoodType.Lemon },
    ],
    direction: Direction.Right,
    score: 0,
    maxScore: 0,
    combo: 0,
    collisionGrace: false,
    gameOver: false,
  }
})

afterEach(() => {
  vi.restoreAllMocks()
})

test('a new game places all the food in distinct cells outside the snake', () => {
  const { snake, food } = createGame()

  const cells = [
    ...snake,
    ...food,
  ].map((cell) => `${cell.x.toString()}-${cell.y.toString()}`)

  expect(food).toHaveLength(foodCount)
  expect(new Set(cells).size).toBe(snake.length + foodCount)
})

test('the snake turns to a perpendicular direction', () => {
  expect(changeDirection(game, Direction.Up).direction).toBe(Direction.Up)
})

test('the snake cannot turn to the opposite direction', () => {
  expect(changeDirection(game, Direction.Left).direction).toBe(Direction.Right)
})

function movementProvider(): Array<
  [
    Direction,
    { x: number; y: number },
  ]
> {
  return [
    [
      Direction.Up,
      { x: 10, y: 9 },
    ],
    [
      Direction.Right,
      { x: 11, y: 10 },
    ],
    [
      Direction.Down,
      { x: 10, y: 11 },
    ],
  ]
}

test.each(movementProvider())('moving %s advances the head and keeps the length', (direction, head) => {
  const moved = move({ ...game, direction })

  expect(moved.snake).toEqual([
    head,
    { x: 10, y: 10 },
    { x: 9, y: 10 },
  ])
})

test('eating makes the snake grow, scores and replaces the food', () => {
  game.food[0] = { x: 11, y: 10, type: FoodType.Apple }

  const moved = move(game)

  expect(moved.snake).toHaveLength(4)
  expect(moved.food).toHaveLength(foodCount)
  expect(moved.food).not.toContainEqual({ x: 11, y: 10, type: FoodType.Apple })
  expect(moved).toMatchObject({ score: 100, maxScore: 100, combo: 1, comboFood: FoodType.Apple })
})

test('eating the same food again increases the combo and the points', () => {
  game.food[0] = { x: 11, y: 10, type: FoodType.Apple }

  const moved = move({ ...game, combo: 1, comboFood: FoodType.Apple, score: 100, maxScore: 100 })

  expect(moved).toMatchObject({ combo: 2, score: 210 })
})

test('eating a different food restarts the combo', () => {
  game.food[0] = { x: 11, y: 10, type: FoodType.Apple }

  const moved = move({ ...game, combo: 4, comboFood: FoodType.Lemon })

  expect(moved).toMatchObject({ combo: 1, comboFood: FoodType.Apple, score: 100 })
})

test('eating a strawberry keeps the combo and turns the rest of the food into the combo food', () => {
  game.food[0] = { x: 11, y: 10, type: FoodType.Strawberry }

  const moved = move({ ...game, combo: 1, comboFood: FoodType.Apple })

  expect(moved).toMatchObject({ combo: 2, comboFood: FoodType.Apple })
  expect(moved.food.every((food) => food.type === FoodType.Apple)).toBe(true)
})

test('the maximum score is kept when the current score is lower', () => {
  expect(move({ ...game, score: 50, maxScore: 300 }).maxScore).toBe(300)
})

test('the first collision with a wall gives one move of grace without advancing', () => {
  game.snake = [
    { x: boardSize - 1, y: 10 },
    { x: boardSize - 2, y: 10 },
  ]

  const moved = move(game)

  expect(moved).toMatchObject({ collisionGrace: true, gameOver: false })
  expect(moved.snake).toEqual(game.snake)
})

test('a second consecutive collision ends the game', () => {
  game.snake = [
    { x: boardSize - 1, y: 10 },
    { x: boardSize - 2, y: 10 },
  ]

  expect(move(move(game)).gameOver).toBe(true)
})

test('turning away during the grace move saves the game', () => {
  game.snake = [
    { x: boardSize - 1, y: 10 },
    { x: boardSize - 2, y: 10 },
  ]

  const moved = move(changeDirection(move(game), Direction.Up))

  expect(moved).toMatchObject({ collisionGrace: false, gameOver: false })
  expect(moved.snake[0]).toEqual({ x: boardSize - 1, y: 9 })
})

test('the snake collides with its own body', () => {
  game.snake = [
    { x: 10, y: 10 },
    { x: 10, y: 11 },
    { x: 11, y: 11 },
    { x: 11, y: 10 },
    { x: 11, y: 9 },
  ]

  expect(move(game).collisionGrace).toBe(true)
})

test('the snake can move into the cell that its tail leaves', () => {
  game.snake = [
    { x: 10, y: 10 },
    { x: 10, y: 11 },
    { x: 11, y: 11 },
    { x: 11, y: 10 },
  ]

  expect(move(game).collisionGrace).toBe(false)
})

test('a finished game does not move', () => {
  const finished = { ...game, gameOver: true }

  expect(move(finished)).toBe(finished)
})
