import type { Config } from 'jest'
import { config as baseConfig } from './base.js'

// SWC compiles each file on its own and does not type-check. Run `tsc --noEmit` for types.
// Legacy decorators with metadata keep NestJS and TypeORM dependency injection working.
export const nestSwcTransform: [string, unknown] = [
	'@swc/jest',
	{
		jsc: {
			parser: { syntax: 'typescript', decorators: true },
			transform: { legacyDecorator: true, decoratorMetadata: true },
			target: 'es2022',
			keepClassNames: true,
		},
		sourceMaps: 'inline',
	},
]

export const nestConfig = {
	...baseConfig,
	rootDir: 'src',
	testRegex: '.*\\.spec\\.ts$',
	transform: {
		'^.+\\.(t|j)s$': nestSwcTransform,
	},
	collectCoverageFrom: ['**/*.(t|j)s'],
	coverageDirectory: '../coverage',
	testEnvironment: 'node',
} as const satisfies Config
