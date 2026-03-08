export const MOCK_DATA = {
  tank: {
    width: 10,
    height: 6,
    depth: 4,
    waterColor: '#3EC6B6',
    scumColor: '#4CD3A1',
  },
  fish: [
    {
      id: 'orangefish',
      type: 'clownfish',
      colors: ['#FF8A65', '#FFFFFF'],
      count: 3,
      behavior: 'swims in random directions, mostly bottom right',
    },
    {
      id: 'bluefish',
      type: 'dory',
      colors: ['#5DA9FF', '#FFEB3B'],
      count: 1,
      behavior: 'swims slowly, wriggles on click',
    }
  ],
  decorations: {
    shipwreck: {
      name: 'seabench',
      position: [-3, -2, 0],
    },
    pebbles: {
      color: '#D2B48C',
      count: 50,
    },
    plant: {
      color: '#4CD3A1',
      count: 2,
    }
  }
};
