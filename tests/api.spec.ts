import { test, expect } from '@playwright/test';
import { getNvidiaStockData } from '../utils/apiClient';

test('NVDA API - data exists', async () => {
    const data = await getNvidiaStockData();

    // Assertion 1: data exists
    expect(data).toBeDefined();

    // Assertion 2: optionChain exists
    expect(data.optionChain).toBeDefined();

    // Assertion 3: symbol is NVDA
    const symbol: string = data.optionChain.result[0].underlyingSymbol;
    expect(symbol).toBe('NVDA');

    // Assertion 4: calls exist
    const calls: any[] = data.optionChain.result[0].options[0].calls;
    expect(calls.length).toBeGreaterThan(0);

    // Assertion 5: puts exist
    const puts: any[] = data.optionChain.result[0].options[0].puts;
    expect(puts.length).toBeGreaterThan(0);

    console.log('NVDA Symbol:', symbol);
    console.log('Total Calls:', calls.length);
    console.log('Total Puts:', puts.length);
});