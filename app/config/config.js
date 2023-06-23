const env = 'prod';
const dev = {
  bucket: 'keval',
  region: 'sfo3',
  accessKey: 'HK27KQHF3OTEHARW4KSN',
  secretKey: '5XoE2N+XZ+MPe5m+IbkeDYNh2U6/Z43Bz1WJuSW1EDI',
  awsUrl: 'sfo3.digitaloceanspaces.com',
};
const production = {
  bucket: 'captureapp',
  region: 'fra1',
  accessKey: '5OWQTEDH7POT5N2HF3DI',
  secretKey: '97tl5cz4y8yX1mmgpBWZAEdeB6lH7jeMChwcIXnAlek',
  awsUrl: 'fra1.digitaloceanspaces.com',
};

const config = env === 'dev' ? dev : production;

export default config;
