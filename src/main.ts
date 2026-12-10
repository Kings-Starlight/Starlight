// import StartClient from "./infra/discord";
// import { UEXClient } from "./integrations/uex/client";
import { WikiClient } from "./integrations/wiki/client";

// StartClient();

// const uex = new UEXClient(process.env.UEX);
const wiki = new WikiClient();

console.log((await wiki.commodities.getCommodity("agricium")).data);
