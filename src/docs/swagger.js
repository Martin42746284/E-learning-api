import swaggerUi from 'swagger-ui-express';
import { readFileSync } from 'fs';
import { load } from 'js-yaml';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const swaggerDocument = load(
  readFileSync(join(__dirname, '../../openapi.yaml'), 'utf8')
);

export { swaggerUi, swaggerDocument };