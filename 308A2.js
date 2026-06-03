// Part 1: Humble Beginnings

// Let’s model a simple adventurer with basic properties such as health and an inventory. 
// We will call the adventurer “Robin.”

// Add a “companion” sub-object to “Leo” with the following properties:
// The companion’s name is “Frank.”
// The companion’s type is “Flea.”
// The companion has its own belongings, which includes a small hat and sunglasses.
//     companion: {
//         name: "Frank",
//         type: "Flea",
//         belongings: ["small hat", "sunglasses"],
//     }
// },

// Here is what the basic Character class looks like so far, including a constructor function 
// that allows us to create new characters with whatever name we would like:
class Character {
    static MAX_HEALTH = 100;
    constructor(name) {
        this.name = name;
        this.health = 100;
        this.inventory = [];
    }
    roll(mod = 0) {
        const result = Math.floor(Math.random() * 20) + 1 + mod;
        console.log(`${this.name} rolled a ${result}.`);
        return result;
    }
}
class Adventurer extends Character {
    static ROLES = ["Fighter", "Assassin", "Healer", "Archer", "Bard", "Wizard", "Paladin", "Crusader", "Necromancer", "Warrior", "Warlock"]
    constructor(name, role) {
        super(name);
        // Adventurers have specialized roles.
        if (!Adventurer.ROLES.includes(role)) {
            this.role = "Fighter"
        } else {
            this.role = role;
        }
        // Every adventurer starts with a bed and 50 gold coins.
        this.inventory.push("bedroll", "50 gold coins", "sword");
    }
    // Adventurers have the ability to scout ahead of them.
    scout() {
        console.log(`${this.name} is scouting ahead...`);
        super.roll();
    }
    duel(adventurer) {
        while (this.health > 50 && adventurer.health > 50) {
            let x = super.roll()
            let y = adventurer.roll()
            if (x < y) {
                this.health--;
                console.log(this.health);
            }
            else if (x > y) {
                adventurer.health--;
                console.log(adventurer.health);
            }
            else { console.log("Nothing happens") }
        }
        if (adventurer.health == 50) {
            console.log(adventurer.name + ` Loses`);
            return
        }
        console.log(this.name + " Loses");
        return
    }
}
// Next, create a Companion class with properties and methods specific to the companions.
// Finally, change the declaration of Robin and the companions to use the new Adventurer 
// and Companion classes.
class Companion extends Character {
    constructor(name, type) {
        super(name);
        this.type = type;
        this.belongings = [];
    }
}
//=================PART 4========================
// Add a static MAX_HEALTH property to the Character class, equal to 100.
// Add a static ROLES array to the Adventurer class, with the values “Fighter,” “Healer,” and “Wizard.”
//  Feel free to add other roles, if you desire!
// Add a check to the constructor of the Adventurer class that ensures the given role matches one of
// these values.[DONE]
const robin = new Character("Robin");
robin.inventory = ["sword", "potion", "artifact"];
robin.companion = new Companion("Leo", "Cat");
robin.companion.companion = new Companion("Frank", "Flea");
robin.companion.companion.belongings = ["small hat", "sunglasses"];
// adventurer.roll()
console.log(robin);
console.log(robin.companion.companion.belongings);
//=================PART 5========================
class AdventurerFactory {
    constructor(role) {
        this.role = role;
        this.adventurers = [];
    }
    generate(name) {
        const newAdventurer = new Adventurer(name, this.role);
        this.adventurers.push(newAdventurer);
    }
    findByIndex(index) {
        return this.adventurers[index];
    }
    findByName(name) {
        return this.adventurers.find((a) => a.name === name);
    }
}

const healers = new AdventurerFactory("Healer");
healers.generate("thadeus");
console.log(healers);
//=================PART 6========================
// Create an additional method, duel(), for the Adventurer class with the following functionality:

// Accept an Adventurer as a parameter.
// Use the roll() functionality to create opposing rolls for each adventurer.
// Subtract 1 from the adventurer with the lower roll.
// Log the results of this “round” of the duel, including the rolls and current health values.
// Repeat this process until one of the two adventurers reaches 50 health.
// Log the winner of the duel: the adventurer still above 50 health.
let thadeus = (healers.adventurers[0]);
console.log("===================================DUEL==================================")
console.log(thadeus.duel(robin));

//PART 7 [DONE]