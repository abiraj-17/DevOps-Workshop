// guessing-game.js - Interactive Number Guessing Game

class GuessingGame {
    constructor(max = 100) {
        this.max = max;
        this.secretNumber = Math.floor(Math.random() * max) + 1;
        this.attempts = 0;
        this.guesses = [];
        console.log(`🎮 Number Guessing Game Started!`);
        console.log(`I'm thinking of a number between 1 and ${max}`);
    }

    guess(number) {
        this.attempts++;
        this.guesses.push(number);

        if (number === this.secretNumber) {
            console.log(`🎉 Correct! You guessed it in ${this.attempts} attempts!`);
            console.log(`Your guesses: ${this.guesses.join(', ')}`);
            return true;
        } else if (number < this.secretNumber) {
            console.log(`📈 Too low! Try a higher number.`);
            return false;
        } else {
            console.log(`📉 Too high! Try a lower number.`);
            return false;
        }
    }

    showStats() {
        console.log(`\n📊 Game Statistics:`);
        console.log(`Attempts: ${this.attempts}`);
        console.log(`Guesses: ${this.guesses.join(', ')}`);
    }

    reset() {
        this.secretNumber = Math.floor(Math.random() * this.max) + 1;
        this.attempts = 0;
        this.guesses = [];
        console.log(`🔄 Game reset! New number generated.`);
    }
}

// Example usage
const game = new GuessingGame();
game.guess(50);
game.guess(75);
game.guess(60);