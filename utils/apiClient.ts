import * as https from 'https';

async function getNvidiaStockData(): Promise<any> {
  return new Promise((resolve, reject) => {
    const options = {
      method: 'GET',
      hostname: 'yahoo-finance-real-time1.p.rapidapi.com',
      path: '/stock/get-options?symbol=NVDA&lang=en-US&region=US',
      headers: {
        'x-rapidapi-key': '8c104d1a77msh3bc1c91aee19faep19220bjsn1334153d563e',
        'x-rapidapi-host': 'yahoo-finance-real-time1.p.rapidapi.com'
      }
    };

    const req = https.request(options, (res: any) => {
      let data: string = '';
      res.on('data', (chunk: any) => { data += chunk; });
      res.on('end', () => { resolve(JSON.parse(data)); });
    });

    req.on('error', reject);
    req.end();
  });
}

export { getNvidiaStockData };
