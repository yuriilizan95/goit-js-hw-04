const profile = {

  username: "Jacob",
  
  playTime: 300,

  getInfo() {
    const Username = this.username;
    const amount = this.playTime;
    return `${Username} has ${amount} active hours!`
  },

  changeUsername(newName) {
    this.username = newName;
  },

  updatePlayTime(hours) {
    this.playTime += hours;
  }
  
};

console.log(profile.getInfo()); 

profile.changeUsername("Marco");
console.log(profile.getInfo());

profile.updatePlayTime(20);
console.log(profile.getInfo()); 