const { sortStrings } = require("./sortStrings");
const { loadData } = require("./loadData");
const { MyMkdirSync, writeFileSync } = require("./fileWork");
const path = require("path");

main();

async function main() {
  const result = await loadData("https://jsonplaceholder.typicode.com/users");
  if (result.error) {
    console.error("Load Error:", result.error);
    return;
  }
  const sortedUsers = result.data.map(user=>sortStrings(user.name));
  const usersDir = path.join(__dirname, "users");
  MyMkdirSync(usersDir);

  const namesFile = path.join(usersDir, "names.txt");
  const emailsFile = path.join(usersDir, "emails.txt");
  writeFileSync(namesFile, sortedUsers.join("\n"));
  writeFileSync(emailsFile, result.data.map(user => user.email).join("\n"));
}