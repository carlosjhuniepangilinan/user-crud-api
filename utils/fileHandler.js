const fs = require('fs').promises;
const path = require('path');

const DATA_FILE = path.join(__dirname, '../data/users.json');

// Read users from JSON file
const readUsers = async () => {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      // If file doesn't exist, create it with empty array
      await writeUsers([]);
      return [];
    }
    throw error;
  }
};

// Write users to JSON file
const writeUsers = async (users) => {
  try {
    await fs.writeFile(DATA_FILE, JSON.stringify(users, null, 2), 'utf8');
  } catch (error) {
    throw error;
  }
};

module.exports = {
  readUsers,
  writeUsers
};
