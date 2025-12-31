export const CONTROL_RED = '#E32E2B';
export const CONTROL_BLACK = '#000000';
export const CONTROL_WHITE = '#FFFFFF';
export const CONTROL_GREY = '#2A2A2A';

export const PRESETS: { name: string; prompt: string }[] = [
  // Original Control / FBC Presets
  { name: 'FBC Warning', prompt: 'Generate a short, cryptic bureaucratic warning about an Altered World Event (AWE). Use uppercase. Max 10 words.' },
  { name: 'Object of Power', prompt: 'Generate a description of an Object of Power in the style of a government dossier. Clinical tone. Max 15 words.' },
  { name: 'Hiss Chant', prompt: 'Generate a repetitive, nonsensical, dream-logic phrase similar to the Hiss incantation. Max 12 words.' },
  { name: 'Board Message', prompt: 'Generate a message from The Board (Control). Use the format: < Concept/Word >. Cryptic. Max 8 words.' },
  
  // New Requested Styles
  { name: 'Umbrella Corp', prompt: 'Generate a status report from Umbrella Corporation (Resident Evil). Biohazard/Viral terminology. "T-Virus". Cold, medical typewriter style.' },
  { name: 'Alan Wake', prompt: 'Generate a fragment of a horror manuscript page. "The darkness...". Psychological thriller tone. Typewriter style. Max 12 words.' },
  { name: 'Arasaka Log', prompt: 'Generate a Cyberpunk 2077 corporate message or netrunner glitch log. "Connection Interrupted". High-tech slang. Dystopian.' },
  { name: '911 Dispatch', prompt: 'Generate a police dispatch radio code string. "10-4 Suspect fleeing". Urgent. Location codes.' },
  { name: 'Heisenberg', prompt: 'Generate a chemical warning or blue meth purity lab note (Breaking Bad). "Respect the chemistry". Dangerous. Scientific.' },
  { name: 'Valorant Protocol', prompt: 'Generate a tactical military protocol initiation line (Valorant/Kingdom Corp). Futuristic. "Spike planted".' },
  { name: 'System Level Up', prompt: 'Generate a Solo Leveling "System" blue window notification. "Quest Received" or "Player Level Up". RPG UI style.' },
  { name: 'Hades Boon', prompt: 'Generate a short boon title or message from a Greek God (Hades game). "In the name of Hades". Mythic, grandiose.' },
  { name: 'Vault-Tec', prompt: 'Generate a corporate propaganda line or Overseer log from Vault-Tec (Fallout). "Safety first". Dystopian 1950s optimism.' },
  { name: 'Aperture Science', prompt: 'Generate a cold, passive-aggressive testing directive from GLaDOS (Portal). "Cake is a lie". Scientific but unhinged.' },
  { name: 'Weyland-Yutani', prompt: 'Generate a corporate special order (Special Order 937) from Weyland-Yutani (Alien). "Crews are expendable". Industrial, cold.' }
];
