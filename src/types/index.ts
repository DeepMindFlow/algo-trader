export interface Signal {
    ticker: string
    direction: 'BUY' | 'SELL' | 'SKIP'
    confidence: number
    expectedReturn: number
}

export interface ModelResult {
    model: string
    accuracy: number
    f1: number
    auc: number
    totalReturn: number
    sharpe: number
    maxDrawdown: number
    winRate: number
}

export interface WalkForwardWindow {
    period: string
    lstmAttention: number
    vanillaLstm: number
    vanillaRnn: number
}

export interface GateStatus {
    label: string
    value: string
    passed: boolean
}

export interface EquityPoint {
    year: string
    lstmAttention: number
    vanillaLstm: number
    vanillaRnn: number
    buyAndHold: number
}