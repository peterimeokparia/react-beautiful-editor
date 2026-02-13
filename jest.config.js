// import { v4 as uuidv4 } from 'uuid';
 import { resolve } from 'path'; 

// const SECONDS = 0;

// export default {
//     preset:"ts-jest/presets/default-esm",
//     transform: {
//       "^.+\\.tsx?$": "ts-jest"
//     },
//     openHandlesTimeout: 2 * SECONDS,
//   }


// jest.config.js
// Plain JavaScript Jest config (no TypeScript types)

// jest.config.js
/** @type {import('ts-jest').JestConfigWithTsJest} */
const config = {
    preset: 'ts-jest',
    globals: {
        'ts-jest': {
            tsconfig: 'tsconfig.jest.json', // Point to your Jest-specific tsconfig
        },
    },
    testEnvironment: 'jsdom', // Use 'node' if not testing browser-specific code
    setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
    transform: {
        '^.+\\.tsx?$': 'ts-jest',
        // Handle other assets like SVG or CSS if needed
        // '^.+\\.svg$': 'jest-transformer-svg',
        // '\\.(css|less|sass|scss)$': 'identity-obj-proxy',
    },
    moduleNameMapper: {
        // Map module aliases if you use them in your Vite project
         '^@/(.*)$': '<rootDir>/src/$1',
        //  '^nanoid(/(.*)|$)': 'nanoid$1',
         
        // "uuid": resolve('node_modules/uuid')
        //  '^uuid$':resolve('<rootDir>/node_modules/uuid/dist-node'),
        //  '^uuid$': '<rootDir>/node_modules/uuid/dist-node',

        //   '^uuid$': '<rootDir>/node_modules/uuid/dist/index.js',
        //   'uuid': '<rootDir>/node_modules/uuid/dist/index.js',
        // '^uuid$': '<rootDir>/node_modules/uuid/wrapper.mjs',
        //   "uuid": uuidv4,
        //  "^uuid$": require.resolve('uuid')
    },
    // fakeTimers: {'enableGlobally': true},
    // testTimeout: 10000,
    setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'], // Optional: for global test setup,
    //  transformIgnorePatterns: [`/node_modules/(?!${esModules})`]
    transformIgnorePatterns: [
         'node_modules', // Exclude uuid from being ignored
        // 'node_modules/(?!(nanoid))', // Exclude uuid from being ignored
    ]
};

export default config;