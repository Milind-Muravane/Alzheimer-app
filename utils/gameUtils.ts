import { CardData, CardState, GameMetrics, PlayerProfile } from '../types';
import { SYMBOLS } from '../constants';

export const generatePlayerId = (): string => {
  return `player_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 7)}`;
};

export const createShuffledGrid = (rows: number, cols: number): CardData[] => {
  const numPairs = (rows * cols) / 2;
  if (SYMBOLS.length < numPairs) {
    throw new Error("Not enough symbols for the grid size");
  }

  const symbolsForLevel = SYMBOLS.slice(0, numPairs);
  const cardSymbols = [...symbolsForLevel, ...symbolsForLevel];

  // Fisher-Yates shuffle
  for (let i = cardSymbols.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cardSymbols[i], cardSymbols[j]] = [cardSymbols[j], cardSymbols[i]];
  }

  return cardSymbols.map((symbol, index) => ({
    id: index,
    symbol,
    state: CardState.HIDDEN,
  }));
};

export const downloadFile = (
    gameData: GameMetrics[], 
    playerProfile: PlayerProfile | null, 
    format: 'json' | 'csv', 
    filename: string
) => {
    if (!playerProfile) {
        console.error("Player profile is missing, cannot download data.");
        return;
    }

    let fileContent: string;
    let mimeType: string;
    let fileExtension: string;

    if (format === 'json') {
        const jsonData = {
            playerProfile,
            gameHistory: gameData,
        };
        fileContent = JSON.stringify(jsonData, null, 2);
        mimeType = 'application/json';
        fileExtension = 'json';
    } else { // csv
        const dataToExport = gameData.length > 0 
            ? gameData.map(gameRecord => ({ ...playerProfile, ...gameRecord }))
            : [{ ...playerProfile, level: '', timeTaken: '', wrongAttempts: '', accuracy: '' }];

        const headers = Object.keys(dataToExport[0]);
        const headerString = headers.join(',');

        const rows = dataToExport.map(row => 
            headers.map(header => {
                const value = row[header as keyof typeof row];
                const stringValue = typeof value === 'string' ? value : String(value);
                // Quote values to handle commas within strings, and escape existing quotes
                return `"${stringValue.replace(/"/g, '""')}"`;
            }).join(',')
        ).join('\n');

        fileContent = `${headerString}\n${rows}`;
        mimeType = 'text/csv';
        fileExtension = 'csv';
    }

    const blob = new Blob([fileContent], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.${fileExtension}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};
