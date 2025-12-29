const fs = require('fs');

const filesNotToDelete = ['.env', '.env.development', '.env.domain', '.env.production', 'index.js'];


function writeAddFileSync(filePath, data)
{
	fs.writeFileSync(filePath, data, {flag: 'a'});
	console.log(`${data} added`);
}

function writeFileSync(filePath, data)
{
	fs.writeFileSync(filePath, data);
	console.log(`${data} not much`);
}

function readFileSync(filePath)
{
	const content = fs.readFileSync(filePath, 'utf8');
	console.log(`${content} sync`);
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
	console.log(`${text} end`);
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
	console.log('create');
}

function rmDirSync(dirPath)
{
	fs.rmSync(dirPath, {recursive: true});
	console.log('delete sync');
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
	console.log('delete sync');
}

module.exports = { writeAddFileSync, writeFileSync, readFileSync,  clearFileSync, deleteNoiseSync, mergeFilesSync, MyMkdirSync, rmDirSync, readDirPathSync, deleteAllSync};