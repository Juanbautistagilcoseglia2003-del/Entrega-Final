import { spawnSync } from 'node:child_process';
const result=spawnSync(process.execPath,['--test','tests/api.test.js'],{stdio:'inherit',env:{...process.env,NEXO_HTTP_TESTS:'1'}});
process.exit(result.status??1);
