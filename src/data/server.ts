export interface ServerConfig {
  name: string;
  nameIsPlaceholder: boolean;
  logo: string;
  address: string;
  edition: string;
  version: string;
  modpack: string;
  gameMode: string;
  gameplay: string;
  maxPlayers: number | null;
  statusMode: 'demo' | 'unavailable';
  rules: { title: string; text: string }[];
  joining: { title: string; text: string; hint: string }[];
}

export const server: ServerConfig = {
  name: 'Heartwood SMP',
  nameIsPlaceholder: true,
  logo: '/images/logo.webp',
  address: 'mc.ashrafsyhmie.my',
  edition: 'To be confirmed',
  version: 'To be announced',
  modpack: 'To be announced',
  gameMode: 'Survival',
  gameplay: 'Vanilla with lightweight mods',
  maxPlayers: null,
  statusMode: 'demo',
  joining: [
    {
      title: 'Launch Minecraft',
      text: 'Confirm the edition, version, and required mods with Ashraf before launching.',
      hint: 'Check your version',
    },
    {
      title: 'Multiplayer',
      text: 'For Java Edition, choose “Multiplayer” from the main menu.',
      hint: 'Main menu',
    },
    {
      title: 'Add Server',
      text: 'Choose “Add Server” and give this little world a name.',
      hint: 'Server entry',
    },
    {
      title: 'Enter Address',
      text: 'Paste the server address shown below into the address field.',
      hint: 'Copy & paste',
    },
    {
      title: 'Join & Say Hi!',
      text: 'Save your entry, select the server, and join once access is confirmed.',
      hint: 'Welcome home',
    },
  ],
  rules: [
    {
      title: 'Respect & Kindness',
      text: 'Treat every friend with respect. No harassment or intentionally ruining someone’s peaceful session.',
    },
    {
      title: 'Strict No Griefing',
      text: 'Do not change or destroy another player’s builds, farms, or landscaping without permission.',
    },
    {
      title: 'No Stealing or Looting',
      text: 'Ask before borrowing. If it is inside someone’s home, it belongs to them.',
    },
    {
      title: 'Collaborative Building',
      text: 'Talk to your neighbors before expanding. Make room for shared paths and projects.',
    },
    {
      title: 'Fair Play & Survival Integrity',
      text: 'No hacked clients, X-ray packs, or disruptive exploits. Keep survival fair for everyone.',
    },
  ],
};

export const faq = [
  {
    question: 'What version of Minecraft do I need?',
    answer: `Edition: ${server.edition}. Version: ${server.version}. Check with Ashraf before setting up your client.`,
  },
  {
    question: 'Do I have to install any mods to play?',
    answer: `Modpack: ${server.modpack}. We’re planning mostly vanilla gameplay with a few lightweight mods. Required downloads will be shared once finalized.`,
  },
  {
    question: 'How do I get access?',
    answer:
      'This is a little world for friends. Ask Ashraf directly about joining and whether your Minecraft username needs to be added.',
  },
  {
    question: 'Can Bedrock players (Console/Mobile) join?',
    answer:
      'Edition and cross-play support are not finalized. Please confirm compatibility before trying to connect.',
  },
  {
    question: 'What happens if my base gets damaged?',
    answer:
      'Let Ashraf know what happened and where. Backup and recovery arrangements are still being finalized; restoration is not guaranteed.',
  },
];
