import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface WorldBalances {
    body: number;
    mind: number;
    identity: number;
    visibility: number;
    wealth: number;
}
export interface UserStatus {
    multiplier: number;
    deepWorkTierUnlocked: boolean;
    currentXp: number;
    totalXp: number;
    rank: Rank;
    contentShipped: bigint;
    bossCompleted: boolean;
    bossDeadline: Time;
    level: number;
    wealthTierUnlocked: boolean;
    mainQuestCompleted: boolean;
    weeklyBoss: string;
    workout: boolean;
    worldBalances: WorldBalances;
    deepWorkHours: bigint;
    streakCount: bigint;
    impulseResisted: bigint;
}
export enum Rank {
    operator = "operator",
    builder = "builder",
    drifter = "drifter",
    executor = "executor",
    commander = "commander"
}
export enum World {
    body = "body",
    mind = "mind",
    identity = "identity",
    visibility = "visibility",
    wealth = "wealth"
}
export interface backendInterface {
    addXp(xp: number, world: World): Promise<void>;
    completeQuest(action: string, world: World): Promise<void>;
    getAllUsers(): Promise<Array<[Principal, UserStatus]>>;
    getStatus(): Promise<UserStatus>;
    getUserWorldBalances(user: Principal): Promise<WorldBalances>;
    getUsersLevel(): Promise<number>;
    getUsersRank(): Promise<Rank>;
    reduceXp(xp: number): Promise<void>;
    registerUser(): Promise<void>;
    removeUser(user: Principal): Promise<void>;
}
