export enum GamePathState {
    Finding = 0, Found = 1, NotFound = 2
}
export class GamePath {
    public path: string;
    public state: GamePathState;
    constructor(path: string, state: GamePathState) {
        this.path = path;
        this.state = state;
    }
}