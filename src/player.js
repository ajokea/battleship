import Gameboard from "./gameboard";

export default class Player {
    constructor(type = "human") {
        this.type = type;
        this.board = new Gameboard();
    }
}