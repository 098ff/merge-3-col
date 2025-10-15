import * as readline from 'readline/promises';
import { stdin as input, stdout as output } from 'process';
import merge from './merge';

const rl = readline.createInterface({ input, output });

function parseInputToArray(inputString: string): number[] {
  if (!inputString.trim()) {
    return [];
  }
  return inputString.split(' ').map(Number);
}

async function main() {
  console.log('Enter non-negative integer for each collection with space between\n( Ex. 1 2 3 )');

  const input1 = await rl.question('Input for collection_1 (min to max): ');
  const collection_1 = parseInputToArray(input1);

  const input2 = await rl.question('Input for collection_2 (min to max): ');
  const collection_2 = parseInputToArray(input2);

  const input3 = await rl.question('Input for collection_3 (max to min): ');
  const collection_3 = parseInputToArray(input3);

  console.log('\nMerged Result:');
  const result = merge(collection_1, collection_2, collection_3);
  
  console.log(result);

  rl.close();
}

main();