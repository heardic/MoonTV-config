// 将仓库内的 JSON 配置转换为 Base58 订阅文本（纯 Node，无第三方依赖）
const fs = require('fs');
const path = require('path');

const ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';

function base58Encode(buf) {
  let n = BigInt('0x' + buf.toString('hex'));
  let out = '';
  while (n > 0n) {
    const r = Number(n % 58n);
    n /= 58n;
    out = ALPHABET[r] + out;
  }
  let zeros = 0;
  while (zeros < buf.length && buf[zeros] === 0) zeros++;
  return ALPHABET[0].repeat(zeros) + out;
}

const files = [
  { input: 'MoonTV-config.json', output: 'MoonTV-config.txt' },
  { input: 'jingjian.json', output: 'jingjian.txt' },
  { input: 'jin18.json', output: 'jin18.txt' },
];

for (const f of files) {
  const input = path.join(__dirname, f.input);
  if (!fs.existsSync(input)) {
    console.warn(`跳过 ${f.input}：文件不存在`);
    continue;
  }
  const encoded = base58Encode(fs.readFileSync(input));
  fs.writeFileSync(path.join(__dirname, f.output), encoded);
  console.log(`${f.input} -> ${f.output} (${encoded.length} chars)`);
}
