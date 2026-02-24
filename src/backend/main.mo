import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Float "mo:core/Float";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";

actor {
  type Rank = {
    #drifter;
    #executor;
    #operator;
    #builder;
    #commander;
  };

  type World = {
    #wealth;
    #body;
    #mind;
    #identity;
    #visibility;
  };

  type WorldBalances = {
    wealth : Float;
    body : Float;
    mind : Float;
    identity : Float;
    visibility : Float;
  };

  type UserStatus = {
    totalXp : Float;
    currentXp : Float;
    level : Float;
    multiplier : Float;
    streakCount : Nat;
    rank : Rank;
    worldBalances : WorldBalances;
    mainQuestCompleted : Bool;
    deepWorkHours : Nat;
    workout : Bool;
    impulseResisted : Nat;
    contentShipped : Nat;
    weeklyBoss : Text;
    bossDeadline : Time.Time;
    bossCompleted : Bool;
    wealthTierUnlocked : Bool;
    deepWorkTierUnlocked : Bool;
  };

  let users = Map.empty<Principal, UserStatus>();

  func calculateLevel(totalXp : Float) : Float {
    Float.sqrt(totalXp / 100.0);
  };

  func calculateRank(level : Float) : Rank {
    if (level < 10.0) { #drifter }
    else if (level < 20.0) { #executor }
    else if (level < 30.0) { #operator }
    else if (level < 40.0) { #builder } else { #commander };
  };

  func getWorldMultiplier(world : World) : Float {
    switch (world) {
      case (#wealth) { 1.5 };
      case (#body) { 1.0 };
      case (#mind) { 1.2 };
      case (#identity) { 1.3 };
      case (#visibility) { 1.1 };
    };
  };

  func getStreakMultiplier(streak : Nat) : Float {
    if (streak < 7) { 1.0 }
    else if (streak < 21) { 1.2 }
    else if (streak < 60) { 1.5 } else { 2.0 };
  };

  func getXpForAction(action : Text) : Float {
    switch (action) {
      case ("main quest") { 150.0 };
      case ("deep work") { 40.0 };
      case ("workout") { 50.0 };
      case ("impulse") { 30.0 };
      case ("content") { 60.0 };
      case (_) { 0.0 };
    };
  };

  public shared ({ caller }) func registerUser() : async () {
    if (caller.isAnonymous()) { Runtime.trap("Anonymous users cannot register") };
    if (users.containsKey(caller)) { Runtime.trap("This user is already registered") };
    let initialBalances : WorldBalances = {
      wealth = 0.0;
      body = 0.0;
      mind = 0.0;
      identity = 0.0;
      visibility = 0.0;
    };
    let newUserStatus : UserStatus = {
      totalXp = 0.0;
      currentXp = 0.0;
      level = 0.0;
      multiplier = 1.0;
      streakCount = 0;
      rank = #drifter;
      worldBalances = initialBalances;
      mainQuestCompleted = false;
      deepWorkHours = 0;
      workout = false;
      impulseResisted = 0;
      contentShipped = 0;
      weeklyBoss = "";
      bossDeadline = 0;
      bossCompleted = false;
      wealthTierUnlocked = false;
      deepWorkTierUnlocked = false;
    };
    users.add(caller, newUserStatus);
  };

  public query ({ caller }) func getStatus() : async UserStatus {
    switch (users.get(caller)) {
      case (null) { Runtime.trap("User does not exist") };
      case (?status) { status };
    };
  };

  func updateStatus(caller : Principal, xpChange : Float, world : World) {
    switch (users.get(caller)) {
      case (null) { Runtime.trap("User does not exist") };
      case (?status) {
        let newTotalXp = status.totalXp + xpChange;
        let newLevel = calculateLevel(newTotalXp);
        let newRank = calculateRank(newLevel);

        var updatedBalances = status.worldBalances;
        switch (world) {
          case (#wealth) {
            updatedBalances := {
              wealth = status.worldBalances.wealth + xpChange;
              body = status.worldBalances.body;
              mind = status.worldBalances.mind;
              identity = status.worldBalances.identity;
              visibility = status.worldBalances.visibility;
            };
          };
          case (#body) {
            updatedBalances := {
              wealth = status.worldBalances.wealth;
              body = status.worldBalances.body + xpChange;
              mind = status.worldBalances.mind;
              identity = status.worldBalances.identity;
              visibility = status.worldBalances.visibility;
            };
          };
          case (#mind) {
            updatedBalances := {
              wealth = status.worldBalances.wealth;
              body = status.worldBalances.body;
              mind = status.worldBalances.mind + xpChange;
              identity = status.worldBalances.identity;
              visibility = status.worldBalances.visibility;
            };
          };
          case (#identity) {
            updatedBalances := {
              wealth = status.worldBalances.wealth;
              body = status.worldBalances.body;
              mind = status.worldBalances.mind;
              identity = status.worldBalances.identity + xpChange;
              visibility = status.worldBalances.visibility;
            };
          };
          case (#visibility) {
            updatedBalances := {
              wealth = status.worldBalances.wealth;
              body = status.worldBalances.body;
              mind = status.worldBalances.mind;
              identity = status.worldBalances.identity;
              visibility = status.worldBalances.visibility + xpChange;
            };
          };
        };

        let newUserStatus : UserStatus = {
          totalXp = newTotalXp;
          currentXp = status.currentXp + xpChange;
          level = newLevel;
          multiplier = getStreakMultiplier(status.streakCount);
          streakCount = status.streakCount;
          rank = newRank;
          worldBalances = updatedBalances;
          mainQuestCompleted = status.mainQuestCompleted;
          deepWorkHours = status.deepWorkHours;
          workout = status.workout;
          impulseResisted = status.impulseResisted;
          contentShipped = status.contentShipped;
          weeklyBoss = status.weeklyBoss;
          bossDeadline = status.bossDeadline;
          bossCompleted = status.bossCompleted;
          wealthTierUnlocked = status.wealthTierUnlocked;
          deepWorkTierUnlocked = status.deepWorkTierUnlocked;
        };
        users.add(caller, newUserStatus);
      };
    };
  };

  func calculateXp(action : Text, streak : Nat, world : World) : Float {
    let baseXp = getXpForAction(action);
    let streakMultiplier = getStreakMultiplier(streak);
    let worldMultiplier = getWorldMultiplier(world);
    baseXp * streak.toFloat() * streakMultiplier * worldMultiplier;
  };

  public shared ({ caller }) func completeQuest(action : Text, world : World) : async () {
    let xp = calculateXp(action, 1, world);
    updateStatus(caller, xp, world);
  };

  public shared ({ caller }) func addXp(xp : Float, world : World) : async () {
    updateStatus(caller, xp, world);
  };

  public shared ({ caller }) func reduceXp(xp : Float) : async () {
    updateStatus(caller, -xp, #wealth);
  };

  public query (_) func getAllUsers() : async [(Principal, UserStatus)] {
    users.toArray();
  };

  public query (_) func getUserWorldBalances(user : Principal) : async WorldBalances {
    switch (users.get(user)) {
      case (null) { Runtime.trap("User does not exist") };
      case (?status) { status.worldBalances };
    };
  };

  public query ({ caller }) func getUsersRank() : async Rank {
    switch (users.get(caller)) {
      case (null) { Runtime.trap("User does not exist") };
      case (?status) { status.rank };
    };
  };

  public query ({ caller }) func getUsersLevel() : async Float {
    switch (users.get(caller)) {
      case (null) { Runtime.trap("User does not exist") };
      case (?status) { status.level };
    };
  };

  public shared (_) func removeUser(user : Principal) : async () {
    if (users.containsKey(user)) {
      users.remove(user);
    } else {
      Runtime.trap("User does not exist");
    };
  };
};
