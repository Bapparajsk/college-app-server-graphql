import {readdirSync, readFileSync} from "fs";
import path from "path";

import {gql} from "graphql-tag";

const schemaDir = path.resolve(__dirname, "../schemas");
const typeDefs = gql(`
    ${readdirSync(schemaDir)
    .filter(file => file.endsWith(".graphql"))
    .map(file => readFileSync(path.join(schemaDir, file), "utf-8"))
    .join("\n")}
`);

export default typeDefs;
