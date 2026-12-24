//monsters.js

import { check_collision } from "./collision.js";

export class Goblin {
    constructor(dungeon, player) {

        this.player = player;

        let possible_positions = [];

        for (let row = 0; row < dungeon.length; row++) {
            for (let column = 0; column < dungeon[row].length; column++) {

                if (dungeon[row][column] === "." &&
                    (row !== player.player_row ||
                    column !== player.player_column)) {

                    possible_positions.push([row, column]);
                }
            }
        }

        let random_position = possible_positions[
            Math.floor(Math.random() * possible_positions.length)
        ];

        this.goblin_row = random_position[0];
        this.goblin_column = random_position[1];

        let possible_directions = [
            [-1,  0],  // North
            [-1,  1],  // Northeast
            [ 0,  1],  // East
            [ 1,  1],  // Southeast
            [ 1,  0],  // South
            [ 1, -1],  // Southwest
            [ 0, -1],  // West
            [-1, -1]   // Northwest
        ];

        let current_direction = possible_directions[
            Math.floor(Math.random() * possible_directions.length)
        ];

        let turns_remaining = Math.floor(Math.random() * 6) + 3;

        this.previous_row = this.goblin_row;
        this.previous_column = this.goblin_column;
        this.current_direction = current_direction;
        this.turns_remaining = turns_remaining;
        this.pause_remaining = 0;

    }

    take_turn(dungeon) {
        if (this.pause_remaining > 0) {
            this.pause_remaining--;
            return;
        }

        if (this.turns_remaining <= 0) {

            let direction_index = Math.floor(Math.random() * 8);
                this.current_direction = [
                    [-1,  0],
                    [-1,  1],
                    [ 0,  1],
                    [ 1,  1],
                    [ 1,  0],
                    [ 1, -1],
                    [ 0, -1],
                    [-1, -1]
                ][direction_index];

            this.turns_remaining = Math.floor(Math.random() * 6) + 3;

            this.pause_remaining = Math.floor(Math.random() * 3);
            
            if (this.pause_remaining > 0) {
                this.pause_remaining--;
                return;
            }

        }

        let proposed_row = this.goblin_row + this.current_direction[0];
        let proposed_column = this.goblin_column + this.current_direction[1];

        if (check_collision(dungeon, proposed_row, proposed_column) &&
        (proposed_row !== this.player.player_row ||
        proposed_column !== this.player.player_column)) {
            this.previous_row = this.goblin_row;
            this.previous_column = this.goblin_column;

            this.goblin_row = proposed_row;
            this.goblin_column = proposed_column;
            
            this.turns_remaining--;

        } else if (proposed_row >= 0 &&
            proposed_row < dungeon.length &&
            proposed_column >= 0 &&
            proposed_column < dungeon[proposed_row].length &&
            dungeon[proposed_row][proposed_column] === "+") {

            dungeon[proposed_row][proposed_column] = ",";
        }
        
        else {
            this.turns_remaining = 0;
            }
      
    }
}