import type { Signal, ModelResult, WalkForwardWindow, EquityPoint } from '../types'

export const signals: Signal[] = [
    { ticker: 'NVDA', direction: 'BUY', confidence: 0.91, expectedReturn: 1.12 },
    { ticker: 'AAPL', direction: 'BUY', confidence: 0.87, expectedReturn: 0.82 },
    { ticker: 'MSFT', direction: 'BUY', confidence: 0.71, expectedReturn: 0.61 },
    { ticker: 'JPM',  direction: 'SELL', confidence: 0.78, expectedReturn: -0.74 },
    { ticker: 'TSLA', direction: 'SKIP', confidence: 0.54, expectedReturn: 0.21 },
    { ticker: 'META', direction: 'BUY', confidence: 0.68, expectedReturn: 0.55 },
    { ticker: 'GS',   direction: 'SELL', confidence: 0.84, expectedReturn: -0.91 },
    { ticker: 'AMZN', direction: 'BUY', confidence: 0.76, expectedReturn: 0.68 },
]

export interface TickerDetail {
    price: string
    change: string
    open: string
    high: string
    volume: string
    stopLoss: string
    takeProfit: string
}

export const tickerDetails: Record<string, TickerDetail> = {
    NVDA: { price: '$467.29', change: '+1.64%', open: '461.10', high: '469.80', volume: '28.4M', stopLoss: '$457.80', takeProfit: '$486.60' },
    AAPL: { price: '$192.39', change: '+0.57%', open: '191.20', high: '193.40', volume: '44.1M', stopLoss: '$188.50', takeProfit: '$198.00' },
    MSFT: { price: '$378.85', change: '+0.43%', open: '376.10', high: '380.20', volume: '18.7M', stopLoss: '$371.00', takeProfit: '$389.00' },
    JPM:  { price: '$155.63', change: '-1.81%', open: '158.20', high: '158.50', volume: '12.3M', stopLoss: '$160.00', takeProfit: '$150.00' },
    TSLA: { price: '$171.28', change: '+0.20%', open: '170.50', high: '172.80', volume: '34.9M', stopLoss: '$167.00', takeProfit: '$176.00' },
    META: { price: '$219.48', change: '-1.57%', open: '222.10', high: '222.40', volume: '11.4M', stopLoss: '$215.00', takeProfit: '$226.00' },
    GS:   { price: '$389.12', change: '-0.92%', open: '392.30', high: '393.10', volume: '8.2M',  stopLoss: '$395.00', takeProfit: '$381.00' },
    AMZN: { price: '$127.45', change: '+0.68%', open: '126.20', high: '128.30', volume: '22.6M', stopLoss: '$124.00', takeProfit: '$132.00' },
}

export const modelResults: ModelResult[] = [
    { model: 'LSTM + Attention', accuracy: 63.4, f1: 0.67, auc: 0.71, totalReturn: 24.3, sharpe: 1.74, maxDrawdown: -8.1, winRate: 63.4 },
    { model: 'Vanilla LSTM',     accuracy: 59.3, f1: 0.61, auc: 0.64, totalReturn: 16.7, sharpe: 1.31, maxDrawdown: -10.5, winRate: 59.3 },
    { model: 'Vanilla RNN',      accuracy: 54.1, f1: 0.53, auc: 0.57, totalReturn: 8.4,  sharpe: 0.81, maxDrawdown: -14.2, winRate: 54.1 },
    { model: 'Buy & Hold',       accuracy: 0,    f1: 0,    auc: 0,    totalReturn: 11.2, sharpe: 0.74, maxDrawdown: -19.8, winRate: 0 },
]

export const walkForwardData: WalkForwardWindow[] = [
    { period: '2016-17', lstmAttention: 1.82, vanillaLstm: 1.41, vanillaRnn: 0.81 },
    { period: '2017-18', lstmAttention: 1.71, vanillaLstm: 1.31, vanillaRnn: 0.74 },
    { period: '2018-19', lstmAttention: 1.58, vanillaLstm: 1.19, vanillaRnn: 0.68 },
    { period: '2020',    lstmAttention: 0.34, vanillaLstm: 0.21, vanillaRnn: 0.08 },
    { period: '2021-22', lstmAttention: 1.75, vanillaLstm: 1.38, vanillaRnn: 0.79 },
    { period: '2022-23', lstmAttention: 1.64, vanillaLstm: 1.28, vanillaRnn: 0.71 },
    { period: '2023-24', lstmAttention: 1.70, vanillaLstm: 1.33, vanillaRnn: 0.76 },
]

export const equityData: EquityPoint[] = [
    { year: '2016', lstmAttention: 100000, vanillaLstm: 100000, vanillaRnn: 100000, buyAndHold: 100000 },
    { year: '2017', lstmAttention: 108000, vanillaLstm: 105000, vanillaRnn: 103000, buyAndHold: 104000 },
    { year: '2018', lstmAttention: 113000, vanillaLstm: 109000, vanillaRnn: 105000, buyAndHold: 107000 },
    { year: '2019', lstmAttention: 121000, vanillaLstm: 114000, vanillaRnn: 108000, buyAndHold: 111000 },
    { year: '2020', lstmAttention: 109000, vanillaLstm: 104000, vanillaRnn: 99000,  buyAndHold: 96000  },
    { year: '2021', lstmAttention: 128000, vanillaLstm: 118000, vanillaRnn: 109000, buyAndHold: 114000 },
    { year: '2022', lstmAttention: 134000, vanillaLstm: 122000, vanillaRnn: 112000, buyAndHold: 117000 },
    { year: '2023', lstmAttention: 141000, vanillaLstm: 128000, vanillaRnn: 116000, buyAndHold: 119000 },
    { year: '2024', lstmAttention: 124300, vanillaLstm: 116700, vanillaRnn: 108400, buyAndHold: 111200 },
]