import dotenv from 'dotenv';
import type { GatsbyConfig } from 'gatsby';

// Configuración de variables de entorno
const envPaths: any = {
    pdn: './env/.env.pdn',
    qa: './env/.env.qa',
    dev: './env/.env.dev',
    local: './env/.env.local',
};

const activeEnv = process.env.GATSBY_ACTIVE_ENV ?? 'local'; // La variable de entorno GATSBY_ACTIVE_ENV se configura desde el package.json y/o Pipeline

dotenv.config({ path: envPaths[activeEnv] });

// Configuración de Gatsby
const config: GatsbyConfig = {
    siteMetadata: {
        title: `Baseline Front Comfama`,
        siteUrl: `https://www.comfama.com`,
    },
    
    pathPrefix: 'salud/consultavacunas/', // Esta configuración se usa cuando tu proyecto correrá en un subdirectorio
    // pathPrefix: '/mi-proyecto', // Esta configuración se usa cuando tu proyecto correrá en un subdirectorio
    // Procura eliminar el parámetro pathPrefix si no necesitas correr tu aplicación en un subdirectorio, y además, verifica los comandos de build en el package.json

    // More easily incorporate content into your pages through automatic TypeScript type generation and better GraphQL IntelliSense.
    // If you use VSCode you can also use the GraphQL plugin
    // Learn more at: https://gatsby.dev/graphql-typegen
    graphqlTypegen: true,
    plugins: [
        'gatsby-plugin-sass',
        'gatsby-plugin-sitemap',
        {
            resolve: 'gatsby-plugin-manifest',
            options: {
                icon: 'src/images/favicon.png',
            },
        },
        {
            resolve: `gatsby-plugin-alias-imports`,
            options: {
                alias: { '@': 'src' },
                extensions: ['js', 'jsx'],
            },
        },
        // Si no requieres de Contentful, puedes eliminar estos plugins y sus configuraciones "gatsby-source-contentful" y "gatsby-plugin-image"
        {
            resolve: `gatsby-source-contentful`,
            options: {
                spaceId: `ycq283eom1ax`,
                accessToken: '7APa_11ugtnvd6zdgy75B59dvQtCtX30DrwrR5H9xTQ',
            },
        },
        `gatsby-plugin-image`,
    ],
};

export default config;
