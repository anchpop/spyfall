const RANDOM_ADJECTIVES = ["Sneaky", "Quiet", "Cunning", "Brave", "Wily", "Sly", "Bold", "Clever", "Swift", "Stealth", "Sharp", "Quick", "Silent", "Bright", "Lucky", "Shadowy", "Crafty", "Nimble", "Mysterious", "Daring"];
const RANDOM_ANIMALS = ["Fox", "Mole", "Otter", "Hawk", "Wolf", "Lynx", "Cat", "Owl", "Bear", "Crow", "Falcon", "Badger", "Mink", "Stoat", "Heron", "Raven", "Panther", "Weasel", "Shrew", "Marten"];

export function randomName(): string {
  const a = RANDOM_ADJECTIVES[Math.floor(Math.random() * RANDOM_ADJECTIVES.length)];
  const n = RANDOM_ANIMALS[Math.floor(Math.random() * RANDOM_ANIMALS.length)];
  return `${a} ${n}`;
}

export function getOrCreateClientId(): string {
  let id = localStorage.getItem("spyfall:clientId");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("spyfall:clientId", id);
  }
  return id;
}

export function getStoredName(): string {
  return localStorage.getItem("spyfall:name") || "";
}

export function setStoredName(name: string) {
  localStorage.setItem("spyfall:name", name);
}

export function getOrCreateName(): string {
  let name = getStoredName();
  if (!name) {
    name = randomName();
    setStoredName(name);
  }
  return name;
}
