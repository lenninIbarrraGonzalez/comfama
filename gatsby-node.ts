import path from 'path';
// Create pages dynamically
exports.createPages = async ({ graphql, actions }: any) => {
    const { createPage } = actions;
    // Ejemplo de creación de páginas desde un objeto
    const dynamicPages = [{ slug: `/nosotros`, title: `Nosotros` }]; // Páginas desde una BD por ejemplo
    dynamicPages.forEach((page) => {
        createPage({
            path: page.slug,
            component: path.resolve('./src/templates/NosotrosTemplate.tsx'),
            context: { title: page.title },
        });
    });
    // Ejemplo de creación de páginas dinámicas a partir de CMS Contentful
    const resultFromContentful = await graphql(`
        query TodasLasPaginas {
            allContentfulPaginaInterna {
                nodes {
                    contentful_id
                    slug
                    contenido {
                        ... on ContentfulContenidoFaQs {
                            contentful_id
                            internal {
                                type
                            }
                        }
                        ... on ContentfulContenidoNoticia {
                            contentful_id
                            internal {
                                type
                            }
                        }
                    }
                }
            }
        }
    `);
    const contentfulPages =
        resultFromContentful.data.allContentfulPaginaInterna.nodes;
    const selectTemplate = (type: string) => {
        switch (type) {
            case 'ContentfulContenidoNoticia':
                return 'noticiasTemplate/NoticiasTemplate.tsx';
            case 'ContentfulContenidoFaQs':
                return 'faqsTemplate/FaqsTemplate.tsx';
            default:
                return 'NosotrosTemplate.tsx';
        }
    };
    contentfulPages.forEach((page: any) => {
        createPage({
            path: '/' + page.slug,
            component: path.resolve(
                `./src/templates/${selectTemplate(page.contenido.internal.type)}`
            ),
            context: {
                id: page.contentful_id,
                contentId: page.contenido.contentful_id,
            },
        });
    });
};
