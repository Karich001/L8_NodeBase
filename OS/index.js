require('dotenv').config();
const dotenv = require('dotenv');
const os= require('os');
const fs = require('fs');
const fsp = require('fs/promises');
const bc = require('bcrypt');
const result = dotenv.config({path:'.env'});
const data = 'lokokoko';
const filePath = 'TOD.txt';
const filePath2 = 'DOT.txt';

const filesNotToDelete = ['.env', '.env.development', '.env.domain', '.env.production', 'index.js'];

getInfo();
checkFreeMem();
checkMode();

writeFileSync(filePath, data);
readFileSync(filePath);
writeAddFileSync(filePath, data);
readFileSync(filePath);
deleteNoiseSync(filePath);
readFileSync(filePath);

writeFileSync(filePath2, data)
mergeFilesSync(filePath, filePath2);
readFileSync(filePath);

MyMkdirSync('lokokoF');
rmDirSync('lokokoF');

readDirPathSync('C:/');

clearFileSync(filePath);
readFileSync(filePath);

deleteAllSync('/OS');

asd(filePath, data);

async function asd(filePath, data)
{
await writeFileASync(filePath, 'kokid2');
await readFileASync(filePath);
await writeAddFileASync(filePath, data);
await readFileASync(filePath);
await deleteNoiseASync(filePath);
await readFileASync(filePath);

await writeAddFileASync(filePath2, data);
await mergeFilesASync(filePath, filePath2);
await readFileASync(filePath);

await MyMkdirASync('lokokoFA');
await rmDirASync('lokokoFA');

await readDirPathASync('C:/');

await clearFileASync(filePath);
await readFileASync(filePath);

await deleteAllASync('/OS'); 

for(let i = 0; i < 13; i++)
{
	await makePassword(data, i);
}

}

function getInfo()
{
	console.log(process.env.OS+' '+(os.freemem()/1024/1024/1024).toFixed(2)+' '+process.env.HOMEPATH+' '+process.env.USERNAME+' '+process.env.PROCESSOR_IDENTIFIER);
}

function checkFreeMem()
{
	const freemem = (os.freemem()/1024/1024/1024).toFixed(2);
	if(freemem > 4)
		console.log('memory free');
	else
	console.log('BAD');
}

function checkMode()
{
	if(process.env.MODE == 'admin')
	{
		console.log('ADMIN');
	}
}

function writeAddFileSync(filePath, data)
{
	fs.writeFileSync(filePath, data, {flag: 'a'});
	console.log(`${data} aded`);
}

function writeFileSync(filePath, data)
{
	fs.writeFileSync(filePath, data);
	console.log(`${data} not much`);
}

function readFileSync(filePath)
{
	const content = fs.readFileSync(filePath, 'utf8');
	console.log(`${content} read`);
	return content;
}

function clearFileSync(filePath)
{
	fs.writeFileSync(filePath, ' ', {flag: 'w'});
	console.log(`${filePath} cleaned`);
}

function deleteNoiseSync(filePath)
{
	let text = readFileSync(filePath);
	text = text.replace(/[0-9]/g, '');
	text = text.toLowerCase();
	writeFileSync(filePath,text);
	console.log(`${text}end`);
}

function mergeFilesSync(filePath, filePath2)
{
	let text = readFileSync(filePath);
	let text2 = readFileSync(filePath2);
	let result = text+text2;
	writeFileSync(filePath, result);
	console.log(`${result} end`);
}

function MyMkdirSync(dirPath)
{
	fs.mkdirSync(dirPath);
	console.log('created');
}

function rmDirSync(dirPath)
{
	fs.rmSync(dirPath, {recursive: true});
	console.log('deletedsync');
}

function readDirPathSync(dirPath)
{
	const files = fs.readdirSync(dirPath);
	console.log(files);
	return files;
}

function deleteAllSync(dirPath)
{
	const files = readDirPathSync(dirPath);
	files.forEach(file =>
	{
		if(!filesNotToDelete.includes(file))
		{
			const path = dirPath+'/'+file;
			fs.rmSync(path);
		}
	});
	console.log('deleted sync');
}
async function writeAddFileASync(filePath, data)
{
	await fs.writeFile(filePath, data, {flag: 'a'}, (err)=>{
		if(err) throw err;
		console.log(`${data}worked`);
	});
}

async function writeFileASync(filePath, data)
{
	await fs.writeFile(filePath, data, (err)=>{
		if(err) throw err;
		console.log(`${data}worked`);
	});
}

async function readFileASync(filePath)
{
	await fs.readFile(filePath, 'utf8', (err, data)=>{
		if(err) throw err;
		console.log(`${data}worked`);
	});
}

async function clearFileASync(filePath)
{
	await fs.writeFile(filePath, ' ', {flag: 'w'},(err)=>{
		if(err) throw err;
		console.log(`${filePath}worked`);
	});
}

async function writeFileASync(filePath, data) {
  await fsp.writeFile(filePath, data);
  console.log(`${data} worked`);
}

async function writeAddFileASync(filePath, data) {
  await fsp.writeFile(filePath, data, { flag: 'a' });
  console.log(`${data} worked`);
}

async function readFileASync(filePath) {
  const content = await fsp.readFile(filePath, 'utf8');
  console.log(`${content} worked`);
  return content;
}

async function clearFileASync(filePath) {
  await fsp.writeFile(filePath, ' ', { flag: 'w' });
  console.log(`${filePath} worked`);
}

async function deleteNoiseASync(filePath)
{
	let text = await readFileASync(filePath);
	text = text.replace(/[0-9]/g, '');
	text = text.toLowerCase();
	await writeFileASync(filePath,text);
	console.log(`${text} end`);
}

async function mergeFilesASync(filePath, filePath2)
{
	let text = await readFileASync(filePath);
	let text2 = await readFileASync(filePath2);
	let result = text+text2;
	await writeFileSync(filePath, result);
	console.log(`${result} end`);
}

async function MyMkdirASync(dirPath)
{
	await fsp.mkdir(dirPath);
	console.log('end async');
}

async function rmDirASync(dirPath)
{
	await fsp.rm(dirPath, {recursive: true});
	console.log('end Async');
}

async function readDirPathASync(dirPath)
{
	const files = await fsp.readdir(dirPath);
	console.log(files);
	return files;
}

async function deleteAllASync(dirPath)
{
	const files = await readDirPathASync(dirPath);
	files.forEach(file =>
	{
		if(!filesNotToDelete.includes(file))
		{
			const path = dirPath+'/'+file;
			fsp.rm(path);
		}
	});
	console.log('end Async');
}

async function makePassword(password, i)
{
	console.time(`asyncPass${i}`);
	const salt = await bc.genSalt(11);
	const hash = await bc.hash(password, salt);
	console.timeEnd(`asyncPass${i}`);
	console.log(`${hash} was make async`);
	return hash;
}