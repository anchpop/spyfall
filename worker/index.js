import { Server, routePartykitRequest } from "partyserver";
import { WORDS } from "./words.js";

const CLASSIC_LOCATIONS = [
  { name: "Beach", roles: ["Lifeguard", "Surfer", "Tourist", "Beach Vendor", "Sunbather", "Photographer", "Kid", "Beach Patrol"] },
  { name: "Casino", roles: ["Bartender", "Dealer", "Bouncer", "Hustler", "Gambler", "Waitress", "Manager", "Security Guard"] },
  { name: "Hospital", roles: ["Doctor", "Nurse", "Patient", "Surgeon", "Therapist", "Anesthesiologist", "Intern", "Receptionist"] },
  { name: "Hotel", roles: ["Doorman", "Bellhop", "Receptionist", "Manager", "Housekeeper", "Concierge", "Guest", "Bartender"] },
  { name: "Military Base", roles: ["Soldier", "Officer", "Sniper", "Pilot", "Sergeant", "Medic", "Engineer", "Tank Driver"] },
  { name: "Movie Studio", roles: ["Director", "Actor", "Stunt Performer", "Cameraman", "Producer", "Make-up Artist", "Extra", "Sound Engineer"] },
  { name: "Pirate Ship", roles: ["Captain", "First Mate", "Cabin Boy", "Cannoneer", "Cook", "Navigator", "Bosun", "Sailor"] },
  { name: "Polar Station", roles: ["Geologist", "Biologist", "Researcher", "Cook", "Doctor", "Radio Operator", "Mechanic", "Expedition Leader"] },
  { name: "Police Station", roles: ["Detective", "Officer", "Suspect", "Lawyer", "Witness", "Forensic Expert", "Captain", "Janitor"] },
  { name: "Restaurant", roles: ["Chef", "Waiter", "Customer", "Bartender", "Sommelier", "Hostess", "Busboy", "Food Critic"] },
  { name: "School", roles: ["Teacher", "Principal", "Student", "Janitor", "Coach", "Cafeteria Worker", "Nurse", "Bus Driver"] },
  { name: "Space Station", roles: ["Astronaut", "Commander", "Engineer", "Scientist", "Doctor", "Mission Control", "Tourist", "Alien"] },
  { name: "Submarine", roles: ["Captain", "Sonar Operator", "Engineer", "Cook", "Sailor", "Navigator", "Torpedo Officer", "Mechanic"] },
  { name: "Supermarket", roles: ["Cashier", "Customer", "Manager", "Stock Clerk", "Butcher", "Baker", "Security Guard", "Janitor"] },
  { name: "Theater", roles: ["Actor", "Director", "Audience Member", "Stagehand", "Ticket Seller", "Usher", "Lighting Tech", "Critic"] },
  { name: "University", roles: ["Professor", "Student", "Dean", "Janitor", "TA", "Librarian", "Coach", "Cafeteria Worker"] },
  { name: "Bank", roles: ["Teller", "Manager", "Customer", "Security Guard", "Loan Officer", "Robber", "Janitor", "Consultant"] },
  { name: "Airplane", roles: ["Pilot", "Flight Attendant", "Passenger", "Air Marshal", "Co-pilot", "Engineer", "Tourist", "Businessman"] },
  { name: "Train", roles: ["Conductor", "Passenger", "Engineer", "Ticket Inspector", "Server", "Tourist", "Stowaway", "Mechanic"] },
  { name: "Cruise Ship", roles: ["Captain", "Bartender", "Passenger", "Waiter", "Entertainer", "Cook", "Engineer", "Maid"] },
  { name: "Embassy", roles: ["Ambassador", "Diplomat", "Security", "Refugee", "Tourist", "Janitor", "Secretary", "Government Official"] },
  { name: "Circus", roles: ["Acrobat", "Clown", "Lion Tamer", "Magician", "Ringmaster", "Audience Member", "Juggler", "Strongman"] },
  { name: "Day Spa", roles: ["Masseuse", "Customer", "Manicurist", "Receptionist", "Aesthetician", "Manager", "Janitor", "Yoga Instructor"] },
  { name: "Service Station", roles: ["Mechanic", "Customer", "Cashier", "Tow Truck Driver", "Manager", "Tire Specialist", "Janitor", "Trucker"] },
  { name: "Crusader Army", roles: ["Knight", "Archer", "Servant", "Priest", "Squire", "Prisoner", "Cook", "Monk"] },
];

const CHICAGO_LOCATIONS = [
  { name: "Kat's Parents' Restaurant", roles: ["Kat's Mom", "Kat's Dad", "Kat", "Regular Customer", "Waiter", "Cook", "Health Inspector", "First-Time Diner"] },
  { name: "Chinatown", roles: ["Tourist", "Dim Sum Server", "Shop Owner", "Tour Guide", "Local Resident", "Bubble Tea Cashier", "Bakery Worker", "Photographer"] },
  { name: "The Red Line", roles: ["Conductor", "Commuter", "Tourist", "CTA Worker", "Busker", "Sleeping Passenger", "Pickpocket", "Transit Cop"] },
  { name: "Sushi's Storefront", roles: ["Sushi", "Customer", "Visiting Friend", "Delivery Person", "Neighbor", "Landlord", "Roommate", "Postman"] },
  { name: "Berlin", roles: ["Bartender", "Drag Performer", "DJ", "Dancer", "Bouncer", "Bathroom Attendant", "First-Timer", "Regular"] },
  { name: "Swag Haus", roles: ["Roommate", "House Guest", "Party-Goer", "DJ", "Noise-Complaining Neighbor", "Subletter", "Landlord", "Delivery Driver"] },
  { name: "Danny Aavik's Apt", roles: ["Danny", "Roommate", "Visitor", "Neighbor", "Delivery Person", "Landlord", "Plumber", "Subletter"] },
  { name: "Manchamenteles", roles: ["Customer", "Server", "Cook", "Bartender", "Owner", "Regular", "Mariachi", "Health Inspector"] },
  { name: "North Ave Beach", roles: ["Lifeguard", "Volleyball Player", "Sunbather", "Tourist", "Hot Dog Vendor", "Jogger", "Swimmer", "Cyclist"] },
  { name: "The Blue Line", roles: ["Conductor", "Commuter", "Airport Traveler", "CTA Worker", "Tourist", "Drunk Passenger", "Busker", "Transit Cop"] },
  { name: "The Bean", roles: ["Tourist", "Photographer", "Street Performer", "Tour Guide", "Selfie-Taker", "Vendor", "Security Guard", "Local"] },
  { name: "Podlasie", roles: ["Babcia", "Dziadek", "Pierogi Maker", "Priest", "Farmer", "Tourist", "Local", "Wedding Guest"] },
  { name: "The Art Institute", roles: ["Tour Guide", "Art Student", "Curator", "Tourist", "Security Guard", "Docent", "Field Trip Kid", "Photographer"] },
  { name: "Quincy and Jimmy's Apartment", roles: ["Quincy", "Jimmy", "Roommate", "Visitor", "Neighbor", "Landlord", "Delivery Person", "Houseguest"] },
  { name: "Bowie", roles: ["House Manager", "Resident", "Visiting Friend", "Cook Crew Member", "Subletter", "Prospective Member", "Alum", "Crashing Houseguest"] },
  { name: "DePaul", roles: ["Student", "Professor", "Dean", "Campus Tour Guide", "RA", "Cafeteria Worker", "Janitor", "Coach"] },
  { name: "Palmer Park", roles: ["Jogger", "Picnicker", "Dog Walker", "Cyclist", "Park Worker", "Birthday Party Host", "Frisbee Player", "Sunbather"] },
  { name: "Humboldt Park", roles: ["Jogger", "Tourist", "Local", "Boater", "Festival-Goer", "Park Ranger", "Fisherman", "Picnicker"] },
  { name: "The Logan Square Farmer's Market", roles: ["Vendor", "Shopper", "Baker", "Farmer", "Tourist", "Musician", "Volunteer", "Dog Walker"] },
  { name: "O'Hare", roles: ["Pilot", "Flight Attendant", "Passenger", "TSA Agent", "Baggage Handler", "Gate Agent", "Tourist", "Janitor"] },
  { name: "Andre and Emma's Ohio Street Apartment", roles: ["Andre", "Emma", "Roommate", "Houseguest", "Neighbor", "Landlord", "Delivery Person", "Visiting Friend"] },
  { name: "Pitchfork Music Festival", roles: ["Headliner", "Festival-Goer", "Vendor", "Security", "Stagehand", "Photographer", "Influencer", "Sound Engineer"] },
  { name: "Al Capone's Grave", roles: ["Tourist", "Mafia Historian", "Cemetery Worker", "Mourner", "Photographer", "Local", "Tour Guide", "Ghost Hunter"] },
  { name: "Cameron's Diner", roles: ["Cameron", "Cook", "Waiter", "Customer", "Regular", "Health Inspector", "Busboy", "Delivery Driver"] },
  { name: "Willis Tower Skydeck", roles: ["Tourist", "Tour Guide", "Security Guard", "Photographer", "Acrophobic Visitor", "Ticket Seller", "Cleaning Crew", "Architect"] },
  { name: "Riverwalk", roles: ["Tourist", "Architecture Tour Guide", "Boat Captain", "Vendor", "Jogger", "Cyclist", "Restaurant Server", "River Cruise Passenger"] },
  { name: "The Gay Beach (Hollywood)", roles: ["Lifeguard", "Sunbather", "Volleyball Player", "Jogger", "Tourist", "Local", "Vendor", "Drag Queen"] },
  { name: "Pizza Lobo", roles: ["Pizzaiolo", "Server", "Customer", "Delivery Driver", "Bartender", "Manager", "Regular", "Health Inspector"] },
  { name: "Harold Washington Library", roles: ["Librarian", "Student", "Reader", "Janitor", "Security Guard", "Researcher", "Author Reading Attendee", "Lost Tourist"] },
  { name: "Shel Silverstein", roles: ["Shel Silverstein", "Illustrator", "Editor", "Child Reader", "Parent Reading Alone", "The Giving Tree", "Sidewalk Wanderer", "Bookshop Owner"] },
];

const PACKS = {
  classic: { name: "Classic", locations: CLASSIC_LOCATIONS },
  chicago: { name: "Chicago", locations: CHICAGO_LOCATIONS },
};

const ROUND_DURATION_MS = 8 * 60 * 1000;

export class SpyfallServer extends Server {
  static options = { hibernate: true };

  async onStart() {
    this.state = (await this.ctx.storage.get("state")) || this.initialState();
  }

  initialState() {
    return {
      phase: "lobby",
      players: [],
      location: null,
      spyId: null,
      startTime: null,
      duration: ROUND_DURATION_MS,
      votes: {},
      firstQuestionerId: null,
      pack: "classic",
    };
  }

  async saveState() {
    await this.ctx.storage.put("state", this.state);
  }

  publicState(forPlayerId) {
    const player = this.state.players.find(p => p.id === forPlayerId);
    const inGame = this.state.phase === "playing" || this.state.phase === "ended";
    const activePack = PACKS[this.state.pack] || PACKS.classic;
    return {
      phase: this.state.phase,
      players: this.state.players.map(p => ({ id: p.id, name: p.name, connected: p.connected })),
      you: player ? {
        id: player.id,
        name: player.name,
        isSpy: inGame ? player.isSpy : false,
        location: inGame && !player.isSpy ? this.state.location : null,
        role: inGame && !player.isSpy ? player.role : null,
      } : null,
      revealed: this.state.phase === "ended" ? {
        spyId: this.state.spyId,
        location: this.state.location,
        votes: this.state.votes,
      } : null,
      startTime: this.state.startTime,
      duration: this.state.duration,
      firstQuestionerId: this.state.firstQuestionerId,
      pack: this.state.pack,
      packs: Object.fromEntries(Object.entries(PACKS).map(([k, v]) => [k, { name: v.name, count: v.locations.length }])),
      allLocations: activePack.locations.map(l => l.name),
      myVote: player ? this.state.votes[player.id] || null : null,
    };
  }

  broadcastState() {
    for (const conn of this.getConnections()) {
      conn.send(JSON.stringify({ type: "state", data: this.publicState(conn.id) }));
    }
  }

  async onConnect(connection, ctx) {
    const url = new URL(ctx.request.url);
    const name = (url.searchParams.get("name") || "Anonymous").slice(0, 30);
    const playerId = connection.id;

    let player = this.state.players.find(p => p.id === playerId);
    if (player) {
      player.connected = true;
    } else if (this.state.phase === "lobby") {
      this.state.players.push({
        id: playerId,
        name,
        connected: true,
        isSpy: false,
        role: null,
      });
    } else {
      connection.send(JSON.stringify({
        type: "error",
        message: "A round is in progress. Please wait for it to end before joining.",
      }));
      connection.close(1000, "Round in progress");
      return;
    }

    await this.saveState();
    this.broadcastState();
  }

  async onClose(connection) {
    if (this.state.phase === "lobby") {
      this.state.players = this.state.players.filter(p => p.id !== connection.id);
    } else {
      const player = this.state.players.find(p => p.id === connection.id);
      if (player) player.connected = false;
    }
    await this.saveState();
    this.broadcastState();
  }

  async onAlarm() {
    if (this.state.phase === "playing") {
      this.state.phase = "ended";
      await this.saveState();
      this.broadcastState();
    }
  }

  async onMessage(connection, message) {
    let msg;
    try { msg = JSON.parse(message); } catch { return; }

    const player = this.state.players.find(p => p.id === connection.id);
    if (!player) return;

    if (msg.type === "rename" && this.state.phase === "lobby") {
      const name = String(msg.name || "").trim().slice(0, 30);
      if (name) {
        player.name = name;
        await this.saveState();
        this.broadcastState();
      }
      return;
    }

    if (msg.type === "setPack" && this.state.phase === "lobby") {
      if (PACKS[msg.pack]) {
        this.state.pack = msg.pack;
        await this.saveState();
        this.broadcastState();
      }
      return;
    }

    if (msg.type === "start" && this.state.phase === "lobby") {
      if (this.state.players.length < 3) return;
      const pack = PACKS[this.state.pack] || PACKS.classic;
      const location = pack.locations[Math.floor(Math.random() * pack.locations.length)];
      const spyIdx = Math.floor(Math.random() * this.state.players.length);
      const shuffledRoles = [...location.roles].sort(() => Math.random() - 0.5);
      this.state.players.forEach((p, i) => {
        p.isSpy = i === spyIdx;
        p.role = shuffledRoles[i % shuffledRoles.length];
      });
      this.state.location = location.name;
      this.state.spyId = this.state.players[spyIdx].id;
      this.state.firstQuestionerId = this.state.players[Math.floor(Math.random() * this.state.players.length)].id;
      this.state.phase = "playing";
      this.state.startTime = Date.now();
      this.state.votes = {};
      await this.saveState();
      await this.ctx.storage.setAlarm(this.state.startTime + this.state.duration);
      this.broadcastState();
    } else if (msg.type === "vote" && this.state.phase === "playing") {
      if (msg.targetId === player.id) return;
      if (!this.state.players.find(p => p.id === msg.targetId)) return;
      this.state.votes[player.id] = msg.targetId;
      const connectedPlayers = this.state.players.filter(p => p.connected);
      const allVoted = connectedPlayers.length > 0 && connectedPlayers.every(p => this.state.votes[p.id]);
      if (allVoted) {
        this.state.phase = "ended";
        await this.ctx.storage.deleteAlarm();
      }
      await this.saveState();
      this.broadcastState();
    } else if (msg.type === "endRound" && this.state.phase === "playing") {
      this.state.phase = "ended";
      await this.saveState();
      await this.ctx.storage.deleteAlarm();
      this.broadcastState();
    } else if (msg.type === "newRound" && this.state.phase === "ended") {
      this.state.players = this.state.players.filter(p => p.connected);
      this.state.players.forEach(p => { p.isSpy = false; p.role = null; });
      this.state.phase = "lobby";
      this.state.location = null;
      this.state.spyId = null;
      this.state.startTime = null;
      this.state.votes = {};
      this.state.firstQuestionerId = null;
      await this.saveState();
      this.broadcastState();
    }
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/random-room") {
      const word = WORDS[Math.floor(Math.random() * WORDS.length)].toUpperCase();
      return Response.json({ room: word });
    }
    return (
      (await routePartykitRequest(request, env)) ||
      env.ASSETS.fetch(request)
    );
  },
};
