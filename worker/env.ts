import { config } from "dotenv";

// Imported first by every worker entry point. Existing environment variables win.
config({ path: [".env.local", ".env"], quiet: true });
