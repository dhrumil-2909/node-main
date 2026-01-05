const fs = require("fs");
const path = require("path");

const DATA_FILE = path.join(__dirname, "..", "data.json");

// Initialize data.json if it doesn't exist
const initializeDataFile = () => {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
  }
};

// Read all users
const getAllUsers = () => {
  initializeDataFile();
  const data = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(data);
};

// Save all users
const saveUsers = (users) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(users, null, 2));
};

// User class
class User {
  constructor(data) {
    this.id = data.id || Date.now().toString();
    this.name = data.name;
    this.email = data.email;
    this.phone = data.phone;
    this.image = data.image;
  }

  // Save user
  save() {
    return new Promise((resolve, reject) => {
      try {
        const users = getAllUsers();
        users.push(this);
        saveUsers(users);
        resolve(this);
      } catch (err) {
        reject(err);
      }
    });
  }

  // Static method to find all users
  static find() {
    return Promise.resolve(getAllUsers());
  }

  // Static method to find user by ID
  static findById(id) {
    return new Promise((resolve) => {
      const users = getAllUsers();
      const user = users.find((u) => u.id === id);
      resolve(user || null);
    });
  }

  // Static method to update user
  static findByIdAndUpdate(id, updateData) {
    return new Promise((resolve, reject) => {
      try {
        const users = getAllUsers();
        const index = users.findIndex((u) => u.id === id);
        if (index === -1) {
          resolve(null);
          return;
        }
        users[index] = { ...users[index], ...updateData, id };
        saveUsers(users);
        resolve(users[index]);
      } catch (err) {
        reject(err);
      }
    });
  }

  // Static method to delete user
  static findOneAndDelete(query) {
    return new Promise((resolve, reject) => {
      try {
        const users = getAllUsers();
        const index = users.findIndex((u) => u.id === query._id || u.id === query.id);
        if (index === -1) {
          resolve(null);
          return;
        }
        const deletedUser = users[index];
        users.splice(index, 1);
        saveUsers(users);
        resolve(deletedUser);
      } catch (err) {
        reject(err);
      }
    });
  }
}

module.exports = User;
