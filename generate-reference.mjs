import {execFileSync} from 'node:child_process';
import {existsSync,readFileSync,readdirSync,writeFileSync} from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';

const source=resolve(process.argv[2]??'');
if(!process.argv[2])throw new Error('Usage: node generate-reference.mjs <Wisp source directory>');
const wiki=dirname(fileURLToPath(import.meta.url));
const {apiMetadata}=await import(pathToFileURL(join(source,'dist/runtime/api-metadata.js')).href);
const {parse}=await import(pathToFileURL(join(source,'dist/compiler/parser.js')).href);
const {permissionNames,commandPermissions}=await import(pathToFileURL(join(source,'dist/discord/permissions.js')).href);
const {discordIntents}=await import(pathToFileURL(join(source,'dist/project/manifest.js')).href);
const routes=JSON.parse(readFileSync(join(source,'src/discord/reference-routes.json'),'utf8'));
const revision=execFileSync('git',['rev-parse','--short','HEAD'],{cwd:source,encoding:'utf8'}).trim();
const sourceLink=`https://github.com/Silverfox0338/Wisp/tree/${revision}`;
const wikiLink=name=>`https://github.com/Silverfox0338/Wisp/wiki/${name}`;
const escape=value=>String(value).replaceAll('|','\\|').replaceAll('\n',' ');
const code=value=>`\`${value}\``;
const intro=`Reference checked against [Wisp source ${revision}](${sourceLink}). These are Wisp calls, not JavaScript or discord.js methods. IDs passed to Discord helpers are strings.`;
const write=(file,text)=>writeFileSync(join(wiki,file),text.trimEnd()+'\n','utf8');
const table=(headers,rows)=>[
  `| ${headers.join(' | ')} |`,
  `| ${headers.map(()=> '---').join(' | ')} |`,
  ...rows.map(row=>`| ${row.map(escape).join(' | ')} |`)
].join('\n');
const members=(type,prefix,filter=()=>true)=>Object.entries(apiMetadata[type]??{}).filter(([name,item])=>filter(name,item)).map(([name,item])=>[
  code(item.signature?`${prefix}${item.signature}`:`${prefix}${name}`),
  item.description
]);

const coreGroups=[
  ['global','Global functions',''],
  ['interaction','Interaction','interaction.'],
  ['guild','Guild','guild.'],
  ['storage','Storage','storage.'],
  ['math','Math','math.'],
  ['time','Time','time.'],
  ['json','JSON','json.'],
  ['log','Logging','log.'],
  ['scheduler','Scheduler','scheduler.'],
  ['task','Running task','task.'],
  ['http','HTTP','http.'],
  ['httpApi','Named APIs','apis.<name>.'],
  ['httpResponse','HTTP responses','response.'],
  ['sqlDatabase','SQL databases','db.<name>.'],
  ['sqlResult','SQL results','result.'],
  ['redisDatabase','Redis databases','db.<name>.'],
  ['ui','UI builders','ui.'],
  ['files','Files','files.'],
  ['bot','Bot and shards','bot.'],
  ['transcript','Transcripts','transcript.'],
  ['closeTicketResult','Closed tickets','result.'],
  ['mock','Test mocks','mock.'],
  ['assert','Test assertions','assert.']
];
const coreNotes={
  global:'Available in scripts without a namespace.',
  interaction:'Available while handling a slash command, context menu command, or component interaction. `subcommand` and `group` name the subcommand that ran, `target` is the right-clicked user or message in a context menu command, and `focused` names the option being typed in a `suggest:` block. Some fields apply only to component or modal interactions.',
  guild:'Available in a guild context. Roster and ranking calls require the necessary member intent and a complete current roster.',
  storage:'Keys are scoped to the current handler unless the method starts with `shared`. Values must be JSON-compatible. `increment` and `sharedIncrement` are atomic.',
  math:'Random functions use Node’s cryptographic random source.',
  time:'Numbers are Unix seconds. ISO text and formatted output use UTC.',
  json:'JSON input and output are limited to 64 KiB.',
  log:'`debug` output depends on the configured log level.',
  scheduler:'`after` and `every` create tasks; `scheduler.cancel` stops one by name and removes its saved copy. Pending tasks are saved to storage and survive a restart. Runs missed while the bot was offline are skipped.',
  task:'Available inside an `after` or `every` body. The body does not see the variables of the code that scheduled it, so pass what it needs with `with {...}`.',
  http:'Requests go only to hosts listed in `http.allow` in `wisp.json`. Private and local addresses are blocked, redirects are limited to 3, and response bodies to 1 MiB. Request options are `headers`, `query`, `json`, `body`, and `timeout_ms`.',
  httpApi:'Each API named under `http.apis` in `wisp.json` sets a `base_url` and can add `headers` and `query` values that reference environment variables, so scripts never see the key. `timeout_ms` and `cache_seconds` are optional. Paths are relative to the base URL.',
  httpResponse:'Returned by every `http` and `apis` call. Check `ok` before reading `json`.',
  sqlDatabase:'Each PostgreSQL or MySQL connection named under `databases` in `wisp.json` is available as `db.<name>`. Use `?` placeholders for values instead of building SQL text.',
  sqlResult:'Returned by `db.<name>.sql`.',
  redisDatabase:'Each Redis connection named under `databases` in `wisp.json` is available as `db.<name>`. Values must be JSON-compatible.',
  ui:'Use these builders inside interaction handlers. `ui.rows` registers persistent component IDs.',
  files:'Text files inside the project\'s `files/` folder (`files.directory` in `wisp.json`). Paths can\'t leave that folder, files are limited to 8 MiB, and scripts can\'t write `.wisp` files. See [Files and transcripts]('+wikiLink('Files-and-Transcripts')+').',
  bot:'Information about the running bot. Wisp shards by itself; see [Sharding]('+wikiLink('Sharding')+').',
  transcript:'Returned by `discord.transcript`. Pass the whole map in the files list of `discord.send` to post it without saving a file.',
  closeTicketResult:'Returned by `discord.closeTicket`.',
  mock:'Available only in `.test.wisp` files.',
  assert:'Available only in `.test.wisp` files.'
};
const coreExamples={
  storage:'```wisp\nlet visits = storage.increment("visits", 1)\nreply "Visit {visits}"\n```',
  math:'```wisp\nlet die = math.randomInt(1, 7)\n```',
  time:'```wisp\nlet stamp = time.discord(time.now(), "R")\n```',
  ui:'```wisp\nlet button = ui.button("confirm", "Confirm", {"owner": "user"})\n```',
  scheduler:'```wisp\nafter "remind-{interaction.user.id}" 600 seconds with {"channel": interaction.channelId}:\n    discord.send(task.data.channel, "Reminder!")\n```',
  http:'```wisp\nlet response = http.get("https://api.example.com/status")\nif response.ok:\n    reply "Status: {response.json.state}"\n```',
  sqlDatabase:'```wisp\nlet result = db.main.sql("SELECT points FROM scores WHERE user_id = ?", [user.id])\n```',
  files:'```wisp\nlet path = files.write("notes/{user.id}.txt", "Hello")\nlet text = files.read("notes/{user.id}.txt") ?? ""\n```',
  bot:'```wisp\nfor shard in bot.shards():\n    log.info("Shard {shard.id}: {shard.status}")\n```',
  mock:'```wisp\nmock.respond("POST", "/channels/42/messages", {"id": "99"})\nlet sent = discord.send("42", "Hello")\nassert.equal(sent.id, "99")\n```'
};
let core='# Core API\n\n'+intro+'\n';
for(const [type,title,prefix] of coreGroups){
  core+=`\n## ${title}\n\n${coreNotes[type]}\n\n${table(['Call or field','Description'],members(type,prefix))}\n`;
  if(coreExamples[type])core+=`\n${coreExamples[type]}\n`;
}
write('Core-API.md',core);

let values='# Value methods and returned records\n\n'+intro+'\n';
values+='\nMethods on strings, lists, and maps can be called directly on values. Mutating methods change the receiving list or mutable map. Host-provided records are read-only.\n';
values+='\n```wisp\nfunction upper(item):\n    return item.upper()\n\nlet names = ["fox", "owl"].map(upper)\nlet state = {"active": true}\nlet exists = state.contains("active")\n```\n';
for(const [type,title] of [['string','Strings'],['list','Lists'],['map','Maps']]){
  values+=`\n## ${title}\n\n${table(['Method or field','Description'],members(type,'value.'))}\n`;
}
for(const [type,title] of [['member','Member records'],['discordMessage','Discord message records'],['discordChannel','Discord channel records'],['event','Event data'],['eventMember','Member event data'],['eventMessage','Message event data'],['eventGateway','Gateway event data'],['page','Join-order pages']]){
  values+=`\n## ${title}\n\n${table(['Field','Description'],members(type,`${type}.`))}\n`;
}
write('Value-Methods-and-Records.md',values);

let shortcuts='# Discord shortcuts\n\n'+intro+'\n';
shortcuts+='\nStart here for common Discord work. These helpers use the bot’s shared REST client and rate limiter. Settings maps use Discord API field names. Optional `reason` values become audit log reasons where the endpoint supports them.\n\n';
shortcuts+='```wisp\nlet message = discord.send(interaction.channelId, "Hello")\ndiscord.react(interaction.channelId, message.id, "👍")\nlet poll = discord.poll(interaction.channelId, "Lunch?", ["Pizza", "Tacos"])\n```\n\n';
shortcuts+=table(['Call','Description'],members('discord','discord.',(_,item)=>Boolean(item.signature)));
shortcuts+='\n\nFor complete message payloads, use `discord.messages.send(channelId, options)`. For less common endpoints, use the [grouped helpers]('+wikiLink('Discord-Grouped-Helpers')+') or the [named HTTP routes]('+wikiLink('Discord-HTTP-Routes')+'). `discord.request` is the lower-level fallback.\n';
write('Discord-Shortcuts.md',shortcuts);

const explicitGroups=[
  ['discordChannels','discord.channels','Channels'],['discordRoles','discord.roles','Roles'],
  ['discordMembers','discord.members','Members'],['discordBans','discord.bans','Bans'],
  ['discordMessages','discord.messages','Messages'],['discordReactions','discord.reactions','Reactions'],
  ['discordThreads','discord.threads','Threads'],['discordEvents','discord.events','Scheduled events'],
  ['discordAutomod','discord.automod','Auto Moderation'],['discordPermissions','discord.permissions','Permissions']
];
const explicitMethods={
  discordChannels:['list','get','create','edit','delete','setPermissions','deletePermissions'],
  discordRoles:['list','get','create','edit','delete'],
  discordMembers:['get','edit','addRole','removeRole','kick'],
  discordBans:['list','get','create','delete'],
  discordMessages:['list','get','send','edit','delete'],
  discordReactions:['add','removeOwn','list','clear'],
  discordThreads:['create','createFromMessage','join','leave','addMember','removeMember'],
  discordEvents:['list','get','create','edit','delete','users'],
  discordAutomod:['list','get','create','edit','delete'],
  discordPermissions:['of','has','above','canManageRole']
};
let grouped='# Discord grouped helpers\n\n'+intro+'\n';
grouped+='\nThese groups provide typed, task-oriented wrappers for common bot REST operations. They take string IDs, then an options map, optional query, or audit reason as shown. Discord still enforces the bot’s permissions. The permission-check helpers are advisory snapshots.\n';
grouped+='\n```wisp\nlet message = discord.messages.send(interaction.channelId, {"content": "Hello"})\nlet roles = discord.roles.list(interaction.guildId)\nlet canEdit = discord.permissions.has(interaction.user, "manage_messages")\n```\n';
for(const [type,prefix,title] of explicitGroups){
  const names=explicitMethods[type];
  for(const name of names)if(!apiMetadata[type]?.[name])throw new Error(`Missing grouped helper ${prefix}.${name}`);
  grouped+=`\n## ${title}: ${code(prefix)}\n\n${table(['Call','Description'],members(type,`${prefix}.`,name=>names.includes(name)))}\n`;
}
write('Discord-Grouped-Helpers.md',grouped);

const routeSets=[
  ['Discord-Routes-Applications-and-Automation','Applications and automation',['identities','roleMetadata','applications','audits','automod','entitlements','events','templates']],
  ['Discord-Routes-Channels-and-Messages','Channels and messages',['channels','emojis','messages','polls','soundboard','stages','stickers','webhooks']],
  ['Discord-Routes-Guilds-and-Users','Guilds and users',['guilds','invites','users','voice']],
  ['Discord-Routes-Lobbies-and-Commerce','Lobbies and commerce',['lobbies','skus','subscriptions']]
];
let routeCount=0;
let routeIndex='# Discord HTTP routes\n\n'+intro+'\n';
routeIndex+='\nThe bundled route catalog exposes every listed endpoint as `discord.<group>.<method>`. Prefer [shortcuts]('+wikiLink('Discord-Shortcuts')+') and [grouped helpers]('+wikiLink('Discord-Grouped-Helpers')+') for routine work. The route pages show each named call, its full Wisp signature, HTTP method and path, authentication type, and purpose.\n\n';
routeIndex+='Pass path IDs first as strings. Read routes take an optional query map. Write routes take an optional body map, then query, audit reason, and project-relative upload files. Some explicit grouped helpers override names in the route catalog; the signatures below reflect the actual Wisp API.\n\n';
routeIndex+='Routes marked **Bearer required** are named in the catalog but fail before a request when called through Wisp’s bot REST client. They need user OAuth or another authorization flow that Wisp does not provide.\n\n';
for(const [file,title,groups] of routeSets){
  let page=`# Discord routes: ${title}\n\n${intro}\n`;
  page+='\n[Route index]('+wikiLink('Discord-HTTP-Routes')+') · [Shortcuts]('+wikiLink('Discord-Shortcuts')+') · [Grouped helpers]('+wikiLink('Discord-Grouped-Helpers')+')\n';
  let setCount=0;
  for(const group of groups){
    const entries=Object.entries(routes[group]??{});
    if(!entries.length)throw new Error(`Missing route group ${group}`);
    routeCount+=entries.length;
    setCount+=entries.length;
    const type=`discord${group[0].toUpperCase()}${group.slice(1)}`;
    const rows=entries.map(([name,route])=>{
      const signature=apiMetadata[type]?.[name]?.signature;
      if(!signature)throw new Error(`Missing signature for discord.${group}.${name}`);
      return [code(`discord.${group}.${signature}`),code(`${route.method} ${route.route}`),route.auth==='bearer'?'Bearer required':'Bot',route.description];
    });
    page+=`\n## ${group} (${entries.length})\n\n${table(['Wisp call','HTTP route','Auth','Purpose'],rows)}\n`;
  }
  routeIndex+=`- [${title}](${wikiLink(file)}): ${groups.map(g=>code(`discord.${g}`)).join(', ')} (${setCount} routes).\n`;
  write(`${file}.md`,page);
}
const actual=Object.values(routes).reduce((sum,group)=>sum+Object.keys(group).length,0);
if(routeCount!==actual||actual!==213)throw new Error(`Route coverage mismatch: wrote ${routeCount} of ${actual}, expected 213`);
const bearerCount=Object.values(routes).flatMap(Object.values).filter(route=>route.auth==='bearer').length;
routeIndex+=`\nTotal: **${routeCount} named routes**, including **${bearerCount} bearer-only routes** that cannot be called through the bot client. The catalog comes from the checked-in Discord reference snapshot. Discord endpoint availability and permissions can change; the bot API returns Discord’s response or a Wisp error.\n`;
write('Discord-HTTP-Routes.md',routeIndex);

let apiIndex='# API reference\n\n'+intro+'\n';
const coreCount=coreGroups.reduce((sum,[type])=>sum+Object.keys(apiMetadata[type]).length,0);
const valueCount=['string','list','map','member','discordMessage','discordChannel','event','eventMember','eventMessage','eventGateway','page'].reduce((sum,type)=>sum+Object.keys(apiMetadata[type]).length,0);
const groupedCount=Object.values(explicitMethods).reduce((sum,names)=>sum+names.length,0);
const shortcutCount=Object.values(apiMetadata.discord).filter(item=>item.signature).length;
apiIndex+=`\nThis reference covers ${coreCount} core calls and fields, ${valueCount} value methods and returned fields, ${shortcutCount} Discord shortcuts, ${groupedCount} task-oriented grouped helpers, and ${routeCount} named HTTP routes. Some grouped helper names also appear in the route catalog because they call the same endpoint.\n`;
apiIndex+='\nUse these pages when you need an exact call name or argument order:\n\n';
for(const [title,file,description] of [
  ['Core API','Core-API','Global functions, interaction, guild, storage, math, time, JSON, logging, scheduler, UI, and test APIs'],
  ['Value methods and records','Value-Methods-and-Records','String, list, and map methods, plus member, event, message, and page fields'],
  ['Discord shortcuts','Discord-Shortcuts','Common bot actions, including messages, roles, polls, and moderation'],
  ['Discord grouped helpers','Discord-Grouped-Helpers','Channels, roles, members, bans, messages, reactions, threads, events, Auto Moderation, and permissions'],
  ['Discord intents and permissions','Discord-Intents-and-Permissions','All 21 intent names, five command permissions, and 53 named permission flags'],
  ['Discord HTTP routes','Discord-HTTP-Routes','All 213 named endpoints with signatures, paths, auth, and descriptions']
])apiIndex+=`- [${title}](${wikiLink(file)}): ${description}.\n`;
apiIndex+='\nThe [language guide]('+wikiLink('Language')+') covers syntax and statements such as `reply`, `after`, and `every`. The [projects and CLI guide]('+wikiLink('Projects-and-CLI')+') covers commands and configuration.\n';
write('API-Reference.md',apiIndex);
const intentDescriptions={
  guilds:'Guild creation, updates, deletion, and channel changes.',
  guild_members:'Member join, leave, and updates; member roster access.',
  guild_moderation:'Guild moderation actions and audit log events.',
  guild_expressions:'Emoji, sticker, and soundboard changes.',
  guild_integrations:'Guild integration changes.',
  guild_webhooks:'Webhook changes.',
  guild_invites:'Invite creation and deletion.',
  guild_voice_states:'Voice state changes.',
  guild_presences:'Presence changes.',
  guild_messages:'Guild message events.',
  guild_message_reactions:'Reactions on guild messages.',
  guild_message_typing:'Typing events in guild channels.',
  direct_messages:'Direct message events.',
  direct_message_reactions:'Reactions on direct messages.',
  direct_message_typing:'Typing events in direct messages.',
  message_content:'Access to message content where Discord permits it.',
  guild_scheduled_events:'Guild scheduled event changes.',
  auto_moderation_configuration:'Auto Moderation rule changes.',
  auto_moderation_execution:'Auto Moderation execution events.',
  guild_message_polls:'Poll votes in guild messages.',
  direct_message_polls:'Poll votes in direct messages.'
};
if(discordIntents.some(name=>!intentDescriptions[name]))throw new Error('Missing intent description');
let access='# Discord intents and permissions\n\n'+intro+'\n';
access+='\n## Gateway intents\n\nSet `discord.intents` in `wisp.json` to the names your bot needs. Wisp accepts these 21 names. The `guild_members`, `guild_presences`, and `message_content` intents are privileged and may need enabling or approval in the Discord Developer Portal.\n\n';
access+=table(['Intent','Events or data'],discordIntents.map(name=>[code(name),intentDescriptions[name]]));
access+='\n\n`guilds` is always included by the Discord client. Member handlers need `guild_members`; message handlers need `guild_messages`, and reading message text may require `message_content`. `on gateway "DISPATCH_NAME"` still needs the relevant intent for that dispatch.\n';
access+='\n## Command permissions\n\nA command may declare `permission: name` using one of these five names: '+Object.keys(commandPermissions).map(code).join(', ')+'. Alternatively, `default_member_permissions` accepts a decimal bitfield string.\n';
access+='\n## Named permission flags\n\n`discord.permissions.of(...names)` combines any of these 53 snake_case names into a decimal bitfield string. `discord.permissions.has(member, ...names)` checks a current member permission snapshot. Discord makes the final permission decision when the bot acts.\n\n';
access+=table(['Permission name','Permission name','Permission name'],Array.from({length:Math.ceil(permissionNames.length/3)},(_,index)=>[0,1,2].map(offset=>permissionNames[index*3+offset]?code(permissionNames[index*3+offset]):'')));
access+='\n\n## Gateway send\n\n`discord.gateway(opcode, data, shardId = 0)` sends a bot Gateway event on a connected shard. Wisp allows opcode 3 (presence update), 4 (voice state update), 8 (member request), 31 (soundboard request), and 43 (channel info request). `discord.js` manages identify, resume, and heartbeats.\n';
write('Discord-Intents-and-Permissions.md',access);
const coveredTypes=new Set([
  'discord',
  ...coreGroups.map(([type])=>type),
  ...['string','list','map','member','discordMessage','discordChannel','event','eventMember','eventMessage','eventGateway','page'],
  ...explicitGroups.map(([type])=>type),
  ...Object.keys(routes).map(group=>`discord${group[0].toUpperCase()}${group.slice(1)}`)
]);
const missingTypes=Object.keys(apiMetadata).filter(type=>!coveredTypes.has(type));
if(missingTypes.length)throw new Error(`Undocumented metadata groups: ${missingTypes.join(', ')}`);
for(const file of readdirSync(wiki).filter(name=>name.endsWith('.md'))){
  const markdown=readFileSync(join(wiki,file),'utf8');
  for(const match of markdown.matchAll(/https:\/\/github\.com\/Silverfox0338\/Wisp\/wiki\/([A-Za-z0-9-]+)/g)){
    if(!existsSync(join(wiki,`${match[1]}.md`)))throw new Error(`Broken wiki link in ${file}: ${match[1]}`);
  }
  for(const match of markdown.matchAll(/```wisp\r?\n([\s\S]*?)\r?\n```/g)){
    try{parse(match[1],`${file} snippet`);}catch(error){throw new Error(`Invalid Wisp example in ${file}: ${error.message}`);}
  }
}
console.log(`Wrote API reference for ${Object.keys(apiMetadata).length} metadata groups and ${routeCount} named routes from ${revision}`);
