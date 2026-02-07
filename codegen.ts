import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
    schema: "src/schemas/**/*.graphql",
    generates: {
        "./src/types/resolver.ts": {
            plugins: ["typescript", "typescript-resolvers"],
            // config: {
            //     contextType: "./context#Context",
            // },
        },
    },
};

export default config;
