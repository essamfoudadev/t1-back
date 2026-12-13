# People manager CLI

ملخص بالعربي: أداة تيرمنال بـNode لإدارة قائمة أشخاص في ملف JSON: إضافة، عرض، حذف.

A command-line tool that keeps a list of people in `people.json`: add a person, list everyone, read one by id, print each full name with their city, delete one, or delete all. The data layer in `data.js` reads and rewrites the JSON file on every command.

## Stack

- Node.js, CommonJS
- `yargs` 17 for the commands and their options
- `fs` for the store, `people.json`

## Run it locally

```bash
git clone https://github.com/essamfoudadev/t1-back.git
cd t1-back
npm install

node app.js add --id=1 --fname=Ahmed --lname=Ali --age=22 --city=Cairo
node app.js list
node app.js names
node app.js read --id=1
node app.js delete --id=1
node app.js deleteall
```

`node app.js --help` lists the six commands.

## What is deliberately out of scope

- No update command: to change a person you delete and add again.
- Age is stored as a string, the way yargs passes it.
- The only validation is the duplicate id check.
- `people.json` is committed and rewritten in place, so using the tool changes a tracked file.

## Next

Add an `update` command, parse age as a number, and move the store to SQLite so a write does not rewrite the whole file.
