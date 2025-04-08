export const mockData = {
  sports: [
    { id: 'nba', name: 'NBA', icon: '🏀', active: true },
    { id: 'nfl', name: 'NFL', icon: '🏈', active: true },
    { id: 'mlb', name: 'MLB', icon: '⚾', active: true },
    { id: 'nhl', name: 'NHL', icon: '🏒', active: true },
    { id: 'ufc', name: 'UFC', icon: '🥊', active: true },
    { id: 'soccer', name: 'Soccer', icon: '⚽', active: true }
  ],
  games: {
    nba: [
      {
        id: 'nba-1',
        homeTeam: { name: 'Knicks', logo: 'K', record: '50-28' },
        awayTeam: { name: 'Celtics', logo: 'C', record: '58-20' },
        startTime: '2025-04-08T19:30:00-04:00',
        channel: 'MAX',
        markets: {
          moneyline: {
            home: '+125',
            away: '-145',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { home: 'down', away: 'up' }
          },
          spread: {
            home: '+3 (-110)',
            away: '-3 (-110)',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { home: 'none', away: 'none' }
          },
          total: {
            over: 'O 219.5 (-110)',
            under: 'U 219.5 (-110)',
            value: '219.5',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { over: 'up', under: 'down' }
          }
        }
      },
      {
        id: 'nba-2',
        homeTeam: { name: 'Thunder', logo: 'T', record: '64-15' },
        awayTeam: { name: 'Lakers', logo: 'L', record: '45-30' },
        startTime: '2025-04-08T20:00:00-04:00',
        channel: 'FDOK',
        markets: {
          moneyline: {
            home: '-320',
            away: '+260',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { home: 'up', away: 'down' }
          },
          spread: {
            home: '-8.5 (-110)',
            away: '+8.5 (-110)',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { home: 'up', away: 'down' }
          },
          total: {
            over: 'O 228.5 (-110)',
            under: 'U 228.5 (-110)',
            value: '228.5',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { over: 'none', under: 'none' }
          }
        }
      },
      {
        id: 'nba-3',
        homeTeam: { name: 'Suns', logo: 'S', record: '35-42' },
        awayTeam: { name: 'Warriors', logo: 'W', record: '46-31' },
        startTime: '2025-04-08T22:00:00-04:00',
        channel: 'MAX',
        markets: {
          moneyline: {
            home: '+160',
            away: '-180',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { home: 'none', away: 'none' }
          },
          spread: {
            home: '+6 (-110)',
            away: '-6 (-110)',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { home: 'down', away: 'up' }
          },
          total: {
            over: 'O 232.5 (-110)',
            under: 'U 232.5 (-110)',
            value: '232.5',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { over: 'up', under: 'down' }
          }
        }
      }
    ],
    nfl: [
      {
        id: 'nfl-1',
        homeTeam: { name: 'Chiefs', logo: 'K', record: '14-3' },
        awayTeam: { name: 'Ravens', logo: 'R', record: '13-4' },
        startTime: '2025-04-10T20:15:00-04:00',
        channel: 'ESPN',
        markets: {
          moneyline: {
            home: '-150',
            away: '+130',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { home: 'up', away: 'down' }
          },
          spread: {
            home: '-3 (-110)',
            away: '+3 (-110)',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { home: 'none', away: 'none' }
          },
          total: {
            over: 'O 48.5 (-110)',
            under: 'U 48.5 (-110)',
            value: '48.5',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { over: 'down', under: 'up' }
          }
        }
      },
      {
        id: 'nfl-2',
        homeTeam: { name: 'Bills', logo: 'B', record: '11-6' },
        awayTeam: { name: 'Bengals', logo: 'B', record: '12-5' },
        startTime: '2025-04-11T13:00:00-04:00',
        channel: 'CBS',
        markets: {
          moneyline: {
            home: '-110',
            away: '-110',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { home: 'none', away: 'none' }
          },
          spread: {
            home: '-1 (-110)',
            away: '+1 (-110)',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { home: 'down', away: 'up' }
          },
          total: {
            over: 'O 47.5 (-110)',
            under: 'U 47.5 (-110)',
            value: '47.5',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { over: 'none', under: 'none' }
          }
        }
      }
    ],
    mlb: [
      {
        id: 'mlb-1',
        homeTeam: { name: 'Yankees', logo: 'Y', record: '8-2' },
        awayTeam: { name: 'Red Sox', logo: 'R', record: '6-4' },
        startTime: '2025-04-08T19:05:00-04:00',
        channel: 'ESPN',
        markets: {
          moneyline: {
            home: '-150',
            away: '+130',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { home: 'up', away: 'down' }
          },
          spread: {
            home: '-1.5 (+135)',
            away: '+1.5 (-155)',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { home: 'none', away: 'none' }
          },
          total: {
            over: 'O 8.5 (-110)',
            under: 'U 8.5 (-110)',
            value: '8.5',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { over: 'up', under: 'down' }
          }
        }
      },
      {
        id: 'mlb-2',
        homeTeam: { name: 'Dodgers', logo: 'D', record: '9-1' },
        awayTeam: { name: 'Giants', logo: 'G', record: '5-5' },
        startTime: '2025-04-08T22:10:00-04:00',
        channel: 'MLB',
        markets: {
          moneyline: {
            home: '-200',
            away: '+170',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { home: 'up', away: 'down' }
          },
          spread: {
            home: '-1.5 (-120)',
            away: '+1.5 (+100)',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { home: 'up', away: 'down' }
          },
          total: {
            over: 'O 7.5 (-115)',
            under: 'U 7.5 (-105)',
            value: '7.5',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { over: 'none', under: 'none' }
          }
        }
      }
    ],
    nhl: [
      {
        id: 'nhl-1',
        homeTeam: { name: 'Rangers', logo: 'R', record: '52-21-4' },
        awayTeam: { name: 'Islanders', logo: 'I', record: '36-27-15' },
        startTime: '2025-04-08T19:00:00-04:00',
        channel: 'MSG',
        markets: {
          moneyline: {
            home: '-175',
            away: '+145',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { home: 'none', away: 'none' }
          },
          spread: {
            home: '-1.5 (+145)',
            away: '+1.5 (-165)',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { home: 'down', away: 'up' }
          },
          total: {
            over: 'O 5.5 (+100)',
            under: 'U 5.5 (-120)',
            value: '5.5',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { over: 'up', under: 'down' }
          }
        }
      }
    ],
    ufc: [
      {
        id: 'ufc-1',
        homeTeam: { name: 'Jones', logo: 'J', record: '27-1' },
        awayTeam: { name: 'Miocic', logo: 'M', record: '20-4' },
        startTime: '2025-04-15T22:00:00-04:00',
        channel: 'PPV',
        markets: {
          moneyline: {
            home: '-200',
            away: '+170',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { home: 'up', away: 'down' }
          },
          spread: {
            home: 'N/A',
            away: 'N/A',
            lastUpdate: 'N/A',
            movement: { home: 'none', away: 'none' }
          },
          total: {
            over: 'O 2.5 Rounds (-110)',
            under: 'U 2.5 Rounds (-110)',
            value: '2.5 Rounds',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { over: 'none', under: 'none' }
          }
        }
      }
    ],
    soccer: [
      {
        id: 'soccer-1',
        homeTeam: { name: 'Man City', logo: 'M', record: '22-5-3' },
        awayTeam: { name: 'Arsenal', logo: 'A', record: '21-4-5' },
        startTime: '2025-04-09T15:00:00-04:00',
        channel: 'USA',
        markets: {
          moneyline: {
            home: '-120',
            away: '+300',
            draw: '+250',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { home: 'none', away: 'up', draw: 'down' }
          },
          spread: {
            home: '-0.5 (-120)',
            away: '+0.5 (+100)',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { home: 'none', away: 'none' }
          },
          total: {
            over: 'O 2.5 (-130)',
            under: 'U 2.5 (+110)',
            value: '2.5',
            lastUpdate: '2025-04-08T14:30:00-04:00',
            movement: { over: 'up', under: 'down' }
          }
        }
      }
    ]
  }
};
